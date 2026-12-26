"use client";

import { useActionState } from "react";
import { type ContactState, sendContact } from "@/app/actions";

const initialState: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initialState);

  if (state.status === "success") {
    return (
      <p className="contact__response contact__field" role="status">
        {state.message}
      </p>
    );
  }

  const field = (name: "name" | "email" | "message", label: string) => ({
    name,
    placeholder: label,
    "aria-label": label,
    required: true,
    defaultValue: state.values?.[name],
    "aria-invalid": Boolean(state.errors?.[name]),
    "aria-describedby": state.errors?.[name] ? `contact-${name}-error` : undefined,
  });

  const error = (name: "name" | "email" | "message") =>
    state.errors?.[name] && (
      <p id={`contact-${name}-error`} className="contact__error">
        {state.errors[name]}
      </p>
    );

  return (
    <form action={action} noValidate>
      <div className="contact__field">
        <input className="contact__input" type="text" autoComplete="name" {...field("name", "Naam")} />
        {error("name")}
      </div>
      <div className="contact__field">
        <input className="contact__input" type="email" autoComplete="email" {...field("email", "E-mailadres")} />
        {error("email")}
      </div>
      <div className="contact__field">
        <textarea className="contact__textarea" {...field("message", "Bericht")} />
        {error("message")}
      </div>
      <div className="contact__honeypot" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className="c-button c-button--accent contact__submit" disabled={pending}>
        {pending ? "Versturen…" : "Versturen"}
      </button>
      {state.message && (
        <p className="contact__error" role="alert">
          {state.message}
        </p>
      )}
    </form>
  );
}
