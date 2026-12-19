"use client";

import { useRef, useState } from "react";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { GlassInput, GlassInputError } from "@/components/liquid-glass/glass-input";
import { GlassActionButton } from "@/components/liquid-glass/glass-action-button";
import { toast } from "@/components/liquid-glass/glass-toast";
import { sendEmail } from "@/lib/email";
import { profile } from "@/lib/content";

const label = "meta mb-2 block text-paper/80";
// Tinted: clear glass over a flat dark panel reads as a black hole, so the fields carry their own colour.
const field = "w-full border-white/25 bg-neutral-800 text-paper";

export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [reset, setReset] = useState(0);

  async function send() {
    const el = form.current!;
    if (!el.reportValidity()) throw new Error("invalid");
    const f = new FormData(el);
    await sendEmail({
      name: String(f.get("name")),
      email: String(f.get("email")),
      subject: String(f.get("subject") ?? ""),
      message: String(f.get("message")),
    });
    el.reset();
    toast.success("Message sent", { description: "Thanks. I usually reply within a day or two." });
    setTimeout(() => setReset((n) => n + 1), 3000);
  }

  return (
    <form ref={form} onSubmit={(e) => e.preventDefault()} className="grid gap-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <Field name="name">
          <FieldLabel className={label}>Name</FieldLabel>
          <GlassInput material="tinted" required autoComplete="name" maxLength={100} className={field} clearLabel="Clear name" />
          <GlassInputError match="valueMissing">Tell me your name.</GlassInputError>
        </Field>
        <Field name="email">
          <FieldLabel className={label}>Email</FieldLabel>
          <GlassInput material="tinted" type="email" required autoComplete="email" maxLength={200} className={field} clearLabel="Clear email" />
          <GlassInputError match="valueMissing">I need an address to reply to.</GlassInputError>
          <GlassInputError match="typeMismatch">That email address looks off.</GlassInputError>
        </Field>
      </div>
      <Field name="subject">
        <FieldLabel className={label}>Subject (optional)</FieldLabel>
        <GlassInput material="tinted" maxLength={200} className={field} clearLabel="Clear subject" />
      </Field>
      <div>
        <label htmlFor="message" className={label}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          maxLength={5000}
          className="block w-full resize-y rounded-[20px] border border-white/25 bg-neutral-800 px-4 py-3 text-base text-paper placeholder:text-paper/50 focus-visible:border-paper"
        />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <GlassActionButton
          material="tinted"
          size="lg"
          className="bg-paper text-ink"
          pendingLabel="Sending"
          successLabel="Sent"
          errorLabel="Not sent, try again"
          resetKey={reset}
          onAction={send}
          onActionError={(e) => {
            // A blocked submit is not a failed send: back to idle, the field pills say what is missing.
            if (e instanceof Error && e.message === "invalid") return setReset((n) => n + 1);
            toast.error("The message didn't go through", {
              description: `Write to me directly at ${profile.email}.`,
            });
          }}
        >
          Send message
        </GlassActionButton>
        <p className="text-sm text-paper/70">
          Or email{" "}
          <a className="underline underline-offset-4 hover:text-paper" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </p>
      </div>
    </form>
  );
}
