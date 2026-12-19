import {
  siAndroid,
  siApple,
  siClaude,
  siCursor,
  siExpo,
  siExpress,
  siFfmpeg,
  siGit,
  siGithub,
  siInstagram,
  siWhatsapp,
  siGoogleadmob,
  siGoogleplay,
  siJavascript,
  siModelcontextprotocol,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siRevenuecat,
  siSentry,
  siSqlite,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";

// simple-icons dropped LinkedIn's mark; this is its standard 24px "in" path. Email is a plain envelope.
const siLinkedin = {
  path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
};
// Outer box clockwise, inner cut counter-clockwise, so nonzero fill leaves a frame and a flap.
const envelope = {
  path: "M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM2.5 6.5v11h19v-11L12 12.5z",
};

// Names as they appear in lib/content.ts. No entry = no logo (simple-icons has no AWS or Inngest mark).
const logos: Record<string, Pick<SimpleIcon, "path">> = {
  "React Native": siReact,
  React: siReact,
  Expo: siExpo,
  "Expo Router": siExpo,
  EAS: siExpo,
  WidgetKit: siApple,
  Glance: siAndroid,
  RevenueCat: siRevenuecat,
  AdMob: siGoogleadmob,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs,
  Express: siExpress,
  Supabase: siSupabase,
  PostgreSQL: siPostgresql,
  SQLite: siSqlite,
  FFmpeg: siFfmpeg,
  Vercel: siVercel,
  Sentry: siSentry,
  Git: siGit,
  "Claude Code": siClaude,
  Cursor: siCursor,
  MCP: siModelcontextprotocol,
  "App Store": siApple,
  "Google Play": siGoogleplay,
  Email: envelope,
  WhatsApp: siWhatsapp,
  LinkedIn: siLinkedin,
  GitHub: siGithub,
  Instagram: siInstagram,
};

/** Monochrome brand mark in currentColor. Decorative: the name is always written next to it. */
export default function Logo({ name, className = "size-[0.9em]" }: { name: string; className?: string }) {
  const icon = logos[name];
  if (!icon) return null;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor" className={`shrink-0 ${className}`}>
      <path d={icon.path} />
    </svg>
  );
}

/** A wrapped row of "logo + name" items. */
export function TechList({ items, className = "", logoClassName }: { items: string[]; className?: string; logoClassName?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-2 ${className}`}>
      {items.map((name) => (
        <li key={name} className="flex items-center gap-[0.4em]">
          <Logo name={name} className={logoClassName} />
          {name}
        </li>
      ))}
    </ul>
  );
}
