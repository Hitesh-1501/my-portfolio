import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaFire, FaGithub } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { personalInfo } from "../data/portfolioData";

const statsUrl = `${import.meta.env.BASE_URL}developer-stats.json`;
const staleAfterMs = 36 * 60 * 60 * 1000;

const validMetric = (value) => Number.isSafeInteger(value) && value >= 0;
const validSource = (source, totalKey) =>
  source && validMetric(source.currentStreak) && validMetric(source[totalKey]) &&
  typeof source.updatedAt === "string" && Number.isFinite(Date.parse(source.updatedAt));

const freshness = (source, available) => {
  if (!available) return "Verified stats unavailable";
  const date = new Date(source.updatedAt);
  const time = date.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
  return source.state === "cached" || Date.now() - date.getTime() > staleAfterMs ? `Cached · ${time} IST` : `Updated ${time} IST`;
};

const ActivityCard = ({ title, href, icon: Icon, color, streak, total, totalLabel, periodLabel, status, active }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noreferrer"
    whileHover={active ? { y: -5 } : undefined}
    className="group relative flex min-h-[166px] flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 backdrop-blur-md transition-[border-color,background-color,box-shadow] duration-300 hover:bg-white/[0.05]"
    style={{ "--card-accent": color }}
    onMouseEnter={(event) => { event.currentTarget.style.borderColor = `${color}70`; event.currentTarget.style.boxShadow = `0 14px 38px ${color}13`; }}
    onMouseLeave={(event) => { event.currentTarget.style.borderColor = ""; event.currentTarget.style.boxShadow = ""; }}
    aria-label={`${title} activity: ${status}`}
  >
    <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: color }} aria-hidden="true" />
    <div className="relative flex items-center justify-between">
      <div className="flex items-center gap-2.5 text-sm font-extrabold text-slate-100">
        <Icon className="text-lg" style={{ color }} aria-hidden="true" /> {title}
      </div>
      {streak !== null && (
        <motion.span
          aria-hidden="true"
          animate={active ? { opacity: [0.6, 1, 0.6], scale: [0.96, 1.06, 0.96] } : { opacity: 0.75, scale: 1 }}
          transition={{ duration: 3, repeat: active ? Infinity : 0, ease: "easeInOut" }}
        >
          <FaFire className="text-sm" style={{ color }} />
        </motion.span>
      )}
    </div>
    <div className="relative mt-4 grid grid-cols-2 gap-3">
      <div className="min-w-0">
        <p className="min-h-7 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Current streak</p>
        <p className="mt-1 text-2xl font-black leading-none" style={{ color }}>{streak === null ? "—" : streak}<span className="ml-1 text-xs font-semibold text-slate-400">days</span></p>
      </div>
      <div className="min-w-0 text-right">
        <div className="min-h-7">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{totalLabel}</p>
          {periodLabel && <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">{periodLabel}</p>}
        </div>
        <p className="mt-1 text-lg font-black leading-none text-slate-100">{total === null ? "—" : total.toLocaleString("en-IN")}</p>
      </div>
    </div>
    <p className="relative mt-auto border-t border-white/[0.06] pt-2.5 text-[10px] font-medium text-slate-400">{status}</p>
  </motion.a>
);

const HeroStats = ({ active = true }) => {
  const [snapshot, setSnapshot] = useState(null);

  useEffect(() => {
    let live = true;
    const load = async () => {
      try {
        const response = await fetch(`${statsUrl}?t=${Date.now()}`, { cache: "no-store" });
        if (!response.ok) throw new Error(`Snapshot HTTP ${response.status}`);
        const data = await response.json();
        if (live) setSnapshot(data);
      } catch {
        // Keep the last loaded snapshot when a later browser refresh fails.
      }
    };
    load();
    const refresh = setInterval(load, 6 * 60 * 60 * 1000);
    return () => { live = false; clearInterval(refresh); };
  }, []);

  const leetcode = snapshot?.leetcode;
  const github = snapshot?.github;
  const hasLeetCode = validSource(leetcode, "totalSolved");
  const hasGitHub = validSource(github, "totalContributions");

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl mt-10 z-10">
      <ActivityCard
        title="LeetCode" href={personalInfo.leetcode} icon={SiLeetcode} color="#FFA116"
        streak={hasLeetCode ? leetcode.currentStreak : null}
        total={hasLeetCode ? leetcode.totalSolved : null}
        totalLabel="Problems solved"
        status={freshness(leetcode, hasLeetCode)} active={active}
      />
      <ActivityCard
        title="GitHub" href={personalInfo.github} icon={FaGithub} color="#3DDC84"
        streak={hasGitHub ? github.currentStreak : null}
        total={hasGitHub ? github.totalContributions : null}
        totalLabel="Public contributions" periodLabel="Last 365 days"
        status={freshness(github, hasGitHub)} active={active}
      />
    </div>
  );
};

export default HeroStats;
