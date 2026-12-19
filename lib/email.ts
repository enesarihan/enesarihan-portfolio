"use server";
import { Resend } from "resend";
import EmailTemplate from "@/components/Email-Template";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export const sendEmail = async (input: EmailTemplateProps) => {
  // Trust boundary: the client form checks too, but this runs for any caller.
  const data = {
    name: clean(input.name, 100),
    email: clean(input.email, 200),
    subject: clean(input.subject, 200),
    message: clean(input.message, 5000),
  };
  if (!data.name || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new Error("Invalid form data");
  }

  // Created per call so a missing RESEND_API_KEY fails the send, not the whole page.
  const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: `Enes SARIHAN Portfolio Site`,
    to: ["enessarihan35@icloud.com"],
    replyTo: data.email,
    subject: data.subject || `Portfolio message from ${data.name}`,
    react: EmailTemplate(data),
  });
  if (error) throw new Error(error.message);
};
