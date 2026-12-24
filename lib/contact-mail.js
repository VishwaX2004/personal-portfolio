import { readFile } from "node:fs/promises";
import { contactEmail } from "./contact.js";

export async function forwardMessage({ name, email, message }, id) {
  const key =
    process.env.RESEND_API_KEY ||
    (process.env.RESEND_API_KEY_FILE &&
      (await readFile(process.env.RESEND_API_KEY_FILE, "utf8")).trim());
  if (!key) return "unconfigured";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
      "Idempotency-Key": "portfolio-contact-" + id,
    },
    body: JSON.stringify({
      from:
        process.env.CONTACT_FROM || "Vishwa Portfolio <onboarding@resend.dev>",
      to: [contactEmail],
      reply_to: email,
      subject: "New message from your portfolio",
      text: ["Name: " + name, "Email: " + email, "", message].join("\n"),
    }),
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) return "rejected-" + response.status;
  return (await response.json()).id ? "accepted" : "unknown";
}
