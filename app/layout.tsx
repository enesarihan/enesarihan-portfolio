import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import { GlassToaster } from "@/components/liquid-glass/glass-toast";
import "./globals.css";

const inter = Inter_Tight({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
  variable: "--font-inter-tight",
});

export const metadata: Metadata = {
  title: "Enes Sarıhan · Software Engineer, React Native & Next.js",
  description:
    "Enes Sarıhan builds web and mobile products end to end. Solo builder of Caspy and Tallune, live on the App Store and Google Play.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a
          href="#main"
          className="meta sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-3 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        {children}
        <GlassToaster />
      </body>
    </html>
  );
}
