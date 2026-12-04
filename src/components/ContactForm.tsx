"use client";

import type { FormEvent } from "react";
import { Send } from "lucide-react";
import { translate } from "@/lib/i18n";
import { useSitePreferences } from "@/components/SitePreferencesProvider";

const CONTACT_EMAIL = "kronwich29715@gmail.com";

export default function ContactForm() {
  const { locale } = useSitePreferences();
  const t = (value: string) => translate(locale, value);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const firstName = String(formData.get("firstName") ?? "").trim();
    const lastName = String(formData.get("lastName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const fullName = [firstName, lastName].filter(Boolean).join(" ");
    const body = [
      `${t("Name")}: ${fullName}`,
      `${t("Email")}: ${email}`,
      `${t("Phone")}: ${phone || t("Not provided")}`,
      "",
      message,
    ].join("\n");
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`${t("Portfolio inquiry from")} ${fullName}`)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-name">
        <div className="contact-form-field">
          <label htmlFor="contact-first-name">{t("First Name")}</label>
          <input
            id="contact-first-name"
            name="firstName"
            autoComplete="given-name"
            placeholder={t("Your first name")}
            required
          />
        </div>
        <div className="contact-form-field">
          <label htmlFor="contact-last-name">{t("Last Name")}</label>
          <input
            id="contact-last-name"
            name="lastName"
            autoComplete="family-name"
            placeholder={t("Your last name")}
            required
          />
        </div>
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-email">{t("Email")}</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={t("Your email address")}
          required
        />
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-phone">{t("Phone Number")}</label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder={t("Your phone number")}
        />
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-message">{t("Message")}</label>
        <textarea
          id="contact-message"
          name="message"
          placeholder={t("Write your message here...")}
          rows={5}
          required
        />
      </div>

      <button className="contact-form-submit" type="submit">
        <Send size={17} aria-hidden="true" />
        {t("Send Message")}
      </button>
      <p className="contact-form-note">{t("Submitting opens your email app to send the message.")}</p>
    </form>
  );
}
