import {
  siAndroid,
  siApple,
  siClaude,
  siCursor,
  siExpo,
  siExpress,
  siFfmpeg,
  siGit,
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

// Names as they appear in lib/content.ts. No entry = no logo (simple-icons has no AWS or Inngest mark).
const logos: Record<string, SimpleIcon> = {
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
