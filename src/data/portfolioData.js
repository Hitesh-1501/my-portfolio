export const personalInfo = {
  name: "Hitesh Jitendra Badgujar",

  title: "Android Kotlin Developer",

  tagline:
    "Building modern Android applications with Kotlin and Jetpack Compose.",

  location: "Jalgaon, Maharashtra, India",

  email: "badgujarhitesh1501@gmail.com",

  github: "https://github.com/Hitesh-1501",

  linkedin:
    "https://www.linkedin.com/in/hitesh-badgujar-b5b489346/",

  leetcode:
    "https://leetcode.com/u/hitesh_b1501/",
}

export const skillGroups = [
  {
    title: "Android development",
    skills: ["Kotlin", "Android SDK", "Jetpack Compose", "XML", "Material 3", "Navigation Compose"],
  },
  {
    title: "Architecture and data",
    skills: ["MVVM", "Repository Pattern", "Coroutines", "StateFlow", "SharedFlow", "Room", "DataStore", "WorkManager"],
  },
  {
    title: "Cloud and integration",
    skills: ["Firebase Auth", "Firestore", "Firebase Storage", "FCM", "REST APIs", "Retrofit"],
  },
  {
    title: "Quality and delivery",
    skills: ["JUnit", "Pytest", "Firebase Emulator Suite", "Git", "GitHub Actions", "Docker", "Firebase Analytics", "Crashlytics"],
  },
  {
    title: "Additional skills",
    skills: ["Python", "Figma", "SQL fundamentals"],
  },
]

export const featuredProjects = [
  {
    name: "AI Expense Tracker",
    kind: "Android personal finance app",
    status: "Built",
    role: "Android developer",
    summary: "An offline-first expense tracker with budgets, analytics, receipt scanning, and recurring expenses.",
    contributions: [
      "Built local expense tracking with Room and DataStore, including budgets and spending analytics.",
      "Integrated Gemini receipt scanning and natural-language extraction with offline categories and duplicate checks.",
      "Used WorkManager for recurring expenses and reminders, with Firebase sync and CSV/PDF exports.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "MVVM", "Room", "DataStore", "WorkManager", "Firebase", "Gemini AI"],
    repository: "https://github.com/Hitesh-1501/AIExpenseTracker",
  },
  {
    name: "Trennex",
    kind: "Full-stack e-commerce platform",
    status: "In development",
    role: "Android storefront contributor",
    summary: "A multi-part e-commerce platform with an Android storefront, web admin, and Firebase services.",
    contributions: [
      "Contributed to Android storefront variants, orders, and an offline Room cart.",
      "Fixed catalog deactivation and added a regression test.",
      "Worked with the project's five-job GitHub Actions pipeline and emulator-tested staging flow.",
    ],
    stack: ["Kotlin", "XML", "MVVM", "Room", "Firebase"],
    repository: "https://github.com/Hitesh-1501/Trennex-App",
    screenshots: ["trennex-variants.png", "trennex-wishlist.png", "trennex-orders.png"],
  },
  {
    name: "DevPilot",
    kind: "AI engineering execution platform",
    status: "Final-year team project",
    role: "Python backend developer",
    summary: "A team platform for versioned plans and reviewable code proposals, with human approval in the workflow.",
    contributions: [
      "Collaborated on the FastAPI and GitHub OAuth backend.",
      "Improved private-repository OAuth and API tests, request validation, and structured errors.",
      "Added Pytest regression coverage for patch rules and Docker runner contracts.",
    ],
    stack: ["Python", "FastAPI", "Pytest", "GitHub OAuth", "Docker"],
    repository: "https://github.com/Hitesh-1501/DevPilot",
  },
]

export const education = [
  {
    qualification: "B.Tech, Computer Science and Engineering (AIML)",
    institution: "G.H. Raisoni College of Engineering and Management, Jalgaon",
    period: "Aug 2024 – Jul 2027",
    result: "CGPA 9.06",
  },
  {
    qualification: "Diploma, Computer Engineering",
    institution: "KCE Society College of Engineering and Management, Jalgaon",
    period: "Sep 2021 – Jun 2024",
    result: "82.69%",
  },
]

export const achievementHighlights = [
  "Built an Android AI-based learning fatigue and dropout prediction system at GHR Hack 2.0.",
  "Participated in Adobe India Hackathon.",
  "Solved 250+ data structures and algorithms problems on LeetCode using Python.",
  "Maintained a historical 220+ day GitHub contribution streak.",
]
