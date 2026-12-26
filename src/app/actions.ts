"use server";

import { site } from "@/content/site";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: { name: string; email: string; message: string };
};

const sent: ContactState = {
  status: "success",
  message: "Bedankt voor je bericht! We nemen snel contact met je op.",
};

/** Replaces Contact Form 7: validates and forwards the message to CONTACT_WEBHOOK_URL. */
export async function sendContact(_: ContactState, form: FormData): Promise<ContactState> {
  const read = (key: string) => String(form.get(key) ?? "").trim();
  const values = { name: read("name"), email: read("email"), message: read("message") };

  // Hidden field that only bots fill in.
  if (read("website")) return sent;

  const errors: ContactState["errors"] = {};
  if (!values.name) errors.name = "Vul je naam in.";
  else if (values.name.length > 200) errors.name = "Je naam is te lang.";
  if (values.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Vul een geldig e-mailadres in.";
  if (!values.message) errors.message = "Vertel ons kort waar het over gaat.";
  else if (values.message.length > 5000) errors.message = "Je bericht is te lang (maximaal 5000 tekens).";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Controleer de gemarkeerde velden.", errors, values };
  }

  const failed: ContactState = {
    status: "error",
    message: `Je bericht kon niet worden verstuurd. Mail ons op ${site.email}.`,
    values,
  };

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] CONTACT_WEBHOOK_URL is not set; message was not delivered:", values);
      return sent;
    }
    console.error("[contact] CONTACT_WEBHOOK_URL is not set; message was not delivered.");
    return failed;
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Webhook responded with ${response.status}`);
    return sent;
  } catch (error) {
    console.error("[contact] delivery failed:", error);
    return failed;
  }
}
