"use client";

import { GlassButton } from "@/components/liquid-glass/glass-button";
import { toast } from "@/components/liquid-glass/glass-toast";
import { profile } from "@/lib/content";

export default function CopyEmail() {
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast.success("Email copied", { description: profile.email });
    } catch {
      // Clipboard can be blocked (insecure context, permissions): fall back to the mail app.
      window.location.href = `mailto:${profile.email}`;
    }
  }
  return (
    <GlassButton material="tinted" size="lg" className="bg-paper text-ink" onClick={copy}>
      Copy email address
    </GlassButton>
  );
}
