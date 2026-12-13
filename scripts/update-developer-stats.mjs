import { readFile, writeFile } from 'node:fs/promises';

const snapshotPath = new URL('../public/developer-stats.json', import.meta.url);
const githubLogin = 'Hitesh-1501';
const leetcodeUsername = 'hitesh_b1501';
const timeZone = 'Asia/Kolkata';

const validNumber = (value) => Number.isSafeInteger(value) && value >= 0;
const validSource = (source, totalKey) =>
  source && validNumber(source.currentStreak) && validNumber(source[totalKey]) &&
  typeof source.updatedAt === 'string' && Number.isFinite(Date.parse(source.updatedAt));

const dateInTimeZone = (value) => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(value);
  const part = (type) => parts.find((item) => item.type === type).value;
  return `${part('year')}-${part('month')}-${part('day')}`;
};

const previousDate = (date) => {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() - 1);
  return value.toISOString().slice(0, 10);
};

const currentStreak = (activity, now) => {
  const today = dateInTimeZone(now);
  let day = activity[today] > 0 ? today : previousDate(today);
  let streak = 0;
  while (activity[day] > 0) {
    streak += 1;
    day = previousDate(day);
  }
  return streak;
};

const fetchJson = async (url, options = {}) => {
  const response = await fetch(url, { ...options, signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
};

const loadSnapshot = async () => {
  const local = JSON.parse(await readFile(snapshotPath, 'utf8'));
  const remoteUrl = process.env.STATS_URL;
  if (!remoteUrl) return local;
  try {
    const remote = await fetchJson(remoteUrl, { headers: { Accept: 'application/json' } });
    for (const [source, key] of [['github', 'totalContributions'], ['leetcode', 'totalSolved']]) {
      const candidate = remote?.[source];
      if (validSource(candidate, key) && (!validSource(local[source], key) || Date.parse(candidate.updatedAt) > Date.parse(local[source].updatedAt))) {
        local[source] = candidate;
      }
    }
  } catch (error) {
    console.warn(`Previous published snapshot unavailable: ${error.message}`);
  }
  return local;
};

const fetchGitHubGraphQL = async (now) => {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN is unavailable');
  const today = dateInTimeZone(now);
  let periodStart = today;
  for (let day = 1; day < 365; day += 1) periodStart = previousDate(periodStart);
  const from = new Date(`${periodStart}T00:00:00+05:30`).toISOString();
  const to = now.toISOString();
  const query = `query($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) { contributionsCollection(from: $from, to: $to) {
      contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
    } }
  }`;
  const result = await fetchJson('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json', 'Content-Type': 'application/json', 'User-Agent': 'portfolio-stats-updater' },
    body: JSON.stringify({ query, variables: { login: githubLogin, from, to } }),
  });
  if (result.errors?.length) throw new Error(result.errors[0].message);
  const calendar = result.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar || !Array.isArray(calendar.weeks)) throw new Error('Invalid GitHub calendar');
  const days = Object.fromEntries(calendar.weeks.flatMap((week) => week.contributionDays)
    .filter((day) => day.date >= periodStart && day.date <= today)
    .map((day) => [day.date, day.contributionCount]));
  if (Object.keys(days).length !== 365 || !Object.values(days).every(validNumber)) throw new Error('Incomplete GitHub GraphQL calendar');
  return {
    currentStreak: currentStreak(days, now),
    totalContributions: Object.values(days).reduce((sum, count) => sum + count, 0),
    periodStart,
    periodEnd: today,
    updatedAt: now.toISOString(),
    state: 'verified',
  };
};

const fetchGitHubPublic = async (now) => {
  const today = dateInTimeZone(now);
  let from = today;
  for (let day = 1; day < 365; day += 1) from = previousDate(from);
  const days = {};
  for (let year = Number(from.slice(0, 4)); year <= Number(today.slice(0, 4)); year += 1) {
    const url = `https://github.com/users/${githubLogin}/contributions?from=${year}-01-01&to=${year}-12-31`;
    const response = await fetch(url, {
      headers: { Accept: 'text/html', 'Accept-Language': 'en-US', 'User-Agent': 'portfolio-stats-updater' },
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`Public GitHub calendar HTTP ${response.status}`);
    const html = await response.text();
    const countsById = new Map();
    for (const tooltip of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
      const label = tooltip[2].trim();
      const count = label.startsWith('No contributions on') ? 0 : Number(label.match(/^([\d,]+) contributions? on /)?.[1].replaceAll(',', ''));
      if (validNumber(count)) countsById.set(tooltip[1], count);
    }
    for (const cell of html.matchAll(/<td\b[^>]*\bclass="ContributionCalendar-day"[^>]*><\/td>/g)) {
      const date = cell[0].match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
      const id = cell[0].match(/\bid="([^"]+)"/)?.[1];
      if (date >= from && date <= today && countsById.has(id)) days[date] = countsById.get(id);
    }
  }
  const dates = Object.keys(days).sort();
  if (dates.length !== 365 || dates[0] !== from || dates.at(-1) !== today) throw new Error(`Incomplete public GitHub calendar (${dates.length} days, ${dates[0]} to ${dates.at(-1)}; expected ${from} to ${today})`);
  return {
    currentStreak: currentStreak(days, now),
    totalContributions: Object.values(days).reduce((sum, count) => sum + count, 0),
    periodStart: from,
    periodEnd: today,
    updatedAt: now.toISOString(),
    state: 'verified',
  };
};

const fetchGitHub = async (now) => {
  try {
    return await fetchGitHubGraphQL(now);
  } catch (error) {
    console.warn(`GitHub GraphQL unavailable: ${error.message}; checking public contribution calendar`);
    return fetchGitHubPublic(now);
  }
};

const fetchLeetCode = async (now) => {
  const year = Number(dateInTimeZone(now).slice(0, 4));
  const query = `query($username: String!, $year: Int!, $previous: Int!) {
    matchedUser(username: $username) {
      submitStatsGlobal { acSubmissionNum { difficulty count } }
      current: userCalendar(year: $year) { submissionCalendar }
      previous: userCalendar(year: $previous) { submissionCalendar }
    }
  }`;
  const params = new URLSearchParams({ query, variables: JSON.stringify({ username: leetcodeUsername, year, previous: year - 1 }) });
  const result = await fetchJson(`https://leetcode.com/graphql/?${params}`, {
    headers: { Accept: 'application/json', Referer: `https://leetcode.com/u/${leetcodeUsername}/`, 'User-Agent': 'Mozilla/5.0 portfolio-stats-updater' },
  });
  if (result.errors?.length) throw new Error(result.errors[0].message);
  const user = result.data?.matchedUser;
  const solved = user?.submitStatsGlobal?.acSubmissionNum?.find((item) => item.difficulty === 'All')?.count;
  if (!validNumber(solved)) throw new Error('Invalid LeetCode solved count');
  const activity = {};
  for (const calendar of [user.current, user.previous]) {
    const entries = JSON.parse(calendar?.submissionCalendar || '{}');
    for (const [timestamp, count] of Object.entries(entries)) {
      if (!validNumber(count)) throw new Error('Invalid LeetCode calendar');
      // LeetCode calendar keys represent UTC date buckets, which are also the
      // same calendar date in Asia/Kolkata.
      const date = new Date(Number(timestamp) * 1000).toISOString().slice(0, 10);
      activity[date] = count;
    }
  }
  return { currentStreak: currentStreak(activity, now), totalSolved: solved, updatedAt: now.toISOString(), state: 'verified' };
};

const now = new Date();
const snapshot = await loadSnapshot();
snapshot.version = 1;
snapshot.lastRefreshAttempt = now.toISOString();
for (const [name, totalKey, update] of [
  ['github', 'totalContributions', fetchGitHub],
  ['leetcode', 'totalSolved', fetchLeetCode],
]) {
  try {
    snapshot[name] = await update(now);
    console.log(`${name}: updated`);
  } catch (error) {
    snapshot[name] = validSource(snapshot[name], totalKey) ? { ...snapshot[name], state: 'cached' } : { ...snapshot[name], state: 'unavailable' };
    console.warn(`${name}: ${error.message}; retained ${snapshot[name].state} data`);
  }
}
await writeFile(snapshotPath, `${JSON.stringify(snapshot, null, 2)}\n`);
