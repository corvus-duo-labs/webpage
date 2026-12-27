import "server-only";
import type { Enquiry } from "./enquiry";

// Delivery uses Resend's HTTP API. To use another provider, change only this file.
const settings = () => {
  const { RESEND_API_KEY: key, CONTACT_TO: to, CONTACT_FROM: from } = process.env;
  return key && to && from ? { key, to, from } : null;
};

export const mailIsConfigured = () => settings() !== null;

export async function sendEnquiry(e: Enquiry): Promise<void> {
  const config = settings();
  if (!config) throw new Error("Contact email is not configured");
  const text = [
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    `Company: ${e.company || "-"}`,
    `Budget: ${e.budget || "-"}`,
    `Timeline: ${e.timeline || "-"}`,
    "",
    e.project,
  ].join("\n");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${config.key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: config.from, to: [config.to], reply_to: e.email, subject: `Project enquiry from ${e.name.replace(/\s+/g, " ")}`, text }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Email provider answered ${res.status}`);
}
