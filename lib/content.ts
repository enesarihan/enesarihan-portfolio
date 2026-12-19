// ponytail: all site copy in one file, edit here instead of hunting through components.

export const profile = {
  name: "Enes Sarıhan",
  role: "Software Engineer · React Native & Next.js",
  location: "İzmir, Türkiye",
  availability: "Open to React Native, mobile and full-stack roles: on-site in İzmir, hybrid or remote.",
  email: "enessarihan35@icloud.com",
  github: "https://github.com/enesarihan",
  linkedin: "https://www.linkedin.com/in/enesarihan",
  instagram: "https://www.instagram.com/enesarihan",
  intro:
    "I build web and mobile products end to end, from the database to the app store. I shipped two consumer apps solo with React Native and Expo, covering native widgets, subscriptions, ads, i18n and store release.",
  agentic:
    "Early adopter of agentic coding: I plan the work, orchestrate AI agents with Claude Code and review their output, shipping at team speed without lowering the bar.",
};

// Every way to reach Enes, in the order a recruiter would pick them.
export const channels = [
  { name: "Email", handle: profile.email, href: `mailto:${profile.email}` },
  { name: "WhatsApp", handle: "Message me", href: "https://wa.me/905377285464" },
  { name: "LinkedIn", handle: "in/enesarihan", href: profile.linkedin },
  { name: "GitHub", handle: "@enesarihan", href: profile.github },
  { name: "Instagram", handle: "@enesarihan", href: profile.instagram },
];

export type StoreLink = { store: "app-store" | "google-play"; href?: string; soon?: boolean };

export type App = {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  description: string;
  highlights: string[];
  stack: string[];
  stores: StoreLink[];
  icon: string;
  screenshots: { src: string; alt: string }[];
  accent: string;
};

export const apps: App[] = [
  {
    slug: "caspy",
    name: "Caspy",
    tagline: "A social music app for discovering songs by their hook.",
    status: "Live on iOS & Android",
    description:
      "Musicians share the hook of their songs as short vertical videos, and listeners discover new music in a swipeable feed. I built it solo: the React Native app, the Supabase backend, a Next.js admin panel and in-app subscriptions.",
    highlights: [
      "AI Labs turns a song into AI lyrics and a lyric music video",
      "Inngest orchestrates Gemini for lyrics, storyboards and images; fal.ai video models render the scenes",
      "FFmpeg on AWS Batch (Spot, CDK) composes the final clip",
    ],
    stack: ["React Native", "Expo", "Supabase", "Next.js", "Inngest", "AWS Batch", "FFmpeg", "RevenueCat"],
    stores: [
      { store: "app-store", href: "https://apps.apple.com/app/caspy-social-music-app/id6796830725" },
      { store: "google-play", href: "https://play.google.com/store/apps/details?id=co.caspy.app" },
    ],
    icon: "/apps/caspy-icon.png",
    screenshots: [
      { src: "/apps/caspy-1.jpg", alt: "Caspy home feed with a song hook video and like, comment and repost counts" },
      { src: "/apps/caspy-2.jpg", alt: "Full-screen song capsule with a community rating slider" },
      { src: "/apps/caspy-3.jpg", alt: "Discover tab with leaderboard, genre chips and rising artists" },
      { src: "/apps/caspy-4.jpg", alt: "AI Labs storyboard frame for an AI lyric music video" },
      { src: "/apps/caspy-5.jpg", alt: "Feed post with a live concert clip" },
    ],
    accent: "#a855f7",
  },
  {
    slug: "tallune",
    name: "Tallune",
    tagline: "A journal that tests astrology instead of just showing it.",
    status: "Live on iOS & Android",
    description:
      "Each morning Tallune gives you a daily reading; each evening you mark which checkable sentences actually came true. After 30 days you see your own hit rate. Local-first, private, and fully bilingual.",
    highlights: [
      "Expo SDK 57 / React Native 0.86 with Expo Router native tabs and local-first SQLite",
      "On-device astronomy engine with historical time-zone resolution",
      "Interactive iOS WidgetKit and Android Glance widgets fed by one TypeScript payload",
      "RevenueCat subscriptions, AdMob and full TR/EN i18n",
    ],
    stack: ["Expo", "React Native", "SQLite", "WidgetKit", "Glance", "RevenueCat", "AdMob"],
    stores: [
      { store: "app-store", href: "https://apps.apple.com/app/tallune/id6825336576" },
      { store: "google-play", href: "https://play.google.com/store/apps/details?id=co.tallune.app" },
    ],
    icon: "/apps/tallune-icon.png",
    screenshots: [
      { src: "/apps/tallune-1.jpg", alt: "Tallune home screen with today's checkable prediction" },
      { src: "/apps/tallune-2.jpg", alt: "Today's guidance card with a plain-words explanation" },
      { src: "/apps/tallune-3.jpg", alt: "Evening check-in marking what held true" },
      { src: "/apps/tallune-4.jpg", alt: "Accuracy tab showing a 58% hit rate over 71 days" },
      { src: "/apps/tallune-5.jpg", alt: "Timing planner suggesting the best days for a hard conversation" },
    ],
    accent: "#6366f1",
  },
];

export const experience = [
  {
    company: "5Brand",
    role: "Software Engineer",
    period: "2025 — Present",
    points: [
      "Full-stack web apps with Next.js, React and TypeScript, from architecture to deployment.",
      "Leads agentic development workflows with Claude Code: AI sub-agents implement, review and test features.",
      "Owns code quality, performance and accessibility.",
    ],
  },
  {
    company: "Asis Technology",
    role: "Jr. Software Developer & IT Specialist",
    period: "2022 — 2024",
    points: [
      "Built REST APIs with Node.js and Express.",
      "Built React and Next.js frontend components.",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Mobile", items: ["React Native", "Expo", "Expo Router", "EAS", "WidgetKit", "RevenueCat", "AdMob"] },
  { group: "Web", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { group: "Backend & data", items: ["Node.js", "Express", "Supabase", "PostgreSQL", "SQLite", "SQL"] },
  { group: "Infra", items: ["AWS", "Inngest", "Vercel", "Sentry", "Git"] },
  { group: "AI tooling", items: ["Claude Code", "Cursor", "AI agents", "MCP", "LLM APIs"] },
];

export const earlierWork = [
  {
    name: "Syntalkic",
    year: "2024",
    description: "AI voice chat: pick a topic and a character, then talk to it by voice.",
    stack: ["Next.js", "Firebase", "Gemini"],
    href: "https://syntalkic.vercel.app",
    repo: "https://github.com/enesarihan/syntalkic",
  },
  {
    name: "InterQuest",
    year: "2024",
    description: "Q&A platform with AI-powered mock interviews.",
    stack: ["Next.js", "AI"],
    // ponytail: inter-quest.vercel.app returns 404 (checked 2026-12-19), so link the repo only.
    repo: "https://github.com/enesarihan/inter-quest",
  },
];

export const education = [
  { school: "Anadolu University", degree: "Management Information Systems", period: "Graduated 2026" },
  { school: "İzmir Konak Vocational School", degree: "Computer Programming", period: "2024 — 2026" },
];
