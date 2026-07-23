"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendContactEmail, type ContactFormState } from "@/app/actions";
import { useLanguage } from "./LanguageContext";

const initialContactFormState: ContactFormState = {
  status: "idle",
  message: "",
};

export function ContactForm() {
  const { t } = useLanguage();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(
    sendContactEmail,
    initialContactFormState,
  );

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <form ref={formRef} action={formAction} className="contact-form">
      <div className="contact-form__grid">
        <label>
          <span>{t.contact.name}</span>
          <input name="name" required type="text" autoComplete="name" />
        </label>
        <label>
          <span>{t.contact.email}</span>
          <input name="email" required type="email" autoComplete="email" />
        </label>
      </div>
      <label>
        <span>{t.contact.subject}</span>
        <input name="subject" type="text" />
      </label>
      <label>
        <span>{t.contact.message}</span>
        <textarea name="message" required rows={6} />
      </label>
      <input
        className="contact-form__website"
        name="website"
        tabIndex={-1}
        type="text"
        autoComplete="off"
      />
      <button className="button-primary" disabled={pending} type="submit">
        <span className="material-symbols" aria-hidden="true">
          mail
        </span>
        {pending ? t.contact.sending : t.contact.send}
      </button>
      {state.message ? (
        <p
          aria-live="polite"
          className={`contact-status contact-status--${state.status}`}
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
