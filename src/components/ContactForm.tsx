"use client";

import { useState } from "react";
import Button from "./Button";
import { Input, Textarea } from "./Input";
import { submitContactForm, type ContactError } from "@/lib/send-contact";
import { CALL_URL } from "@/data/contact";
import type { Dictionary } from "@/i18n/en";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export default function ContactForm({ t }: { t: Dictionary["contact"]["form"] }) {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [error, setError] = useState<ContactError | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);

    const result = await submitContactForm(form);

    if (result.success) {
      setStatus("sent");
    } else {
      setStatus("error");
      setError(result.error ?? "not_delivered");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-signal/30 bg-surface p-10 text-center shadow-brick-md">
        <div className="mb-4 text-signal text-3xl font-display font-bold">
          &#10003;
        </div>
        <p className="text-lg font-display font-bold text-fg mb-2">
          {t.sentTitle}
        </p>
        <p className="text-sm text-fg-muted">
          {t.sentBody} {form.email}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input
          id="name"
          name="name"
          label={t.name}
          required
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          placeholder={t.namePlaceholder}
        />
        <Input
          id="email"
          name="email"
          type="email"
          label={t.email}
          required
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          placeholder={t.emailPlaceholder}
        />
      </div>

      <Textarea
        id="message"
        name="message"
        label={t.message}
        required
        rows={6}
        value={form.message}
        onChange={handleChange}
        placeholder={t.messagePlaceholder}
      />

      {status === "error" && (
        <p className="text-sm text-rosa" role="alert">
          {error === "required" ? t.required : t.notDelivered}{" "}
          <a
            href={CALL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg underline decoration-rosa underline-offset-4"
          >
            {t.bookInstead} &rarr;
          </a>
        </p>
      )}

      <div>
        <Button type="submit" variant="primary" disabled={status === "sending"}>
          {status === "sending" ? t.sending : t.send}
        </Button>
      </div>
    </form>
  );
}
