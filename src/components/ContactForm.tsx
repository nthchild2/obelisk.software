"use client";

import { useState } from "react";
import Button from "./Button";
import { submitContactForm } from "@/app/contact/actions";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    const result = await submitContactForm(form);

    if (result.success) {
      setStatus("sent");
    } else {
      setStatus("error");
      setErrorMsg(result.error || "Something went wrong.");
    }
  }

  const inputClass =
    "w-full bg-surface border border-border text-fg placeholder-fg-subtle px-4 py-3 text-sm font-sans transition-colors duration-[220ms] focus:outline-none focus:border-signal focus:ring-1 focus:ring-signal";

  if (status === "sent") {
    return (
      <div className="border border-signal/30 bg-surface p-10 text-center shadow-brick-md">
        <div className="mb-4 text-signal text-3xl font-display font-bold">
          &#10003;
        </div>
        <p className="text-lg font-display font-bold text-fg mb-2">
          Message sent.
        </p>
        <p className="text-sm text-fg-muted">
          We&apos;ll be in touch at {form.email}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="name"
            className="font-mono text-xs tracking-widest uppercase text-fg-muted"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label
            htmlFor="email"
            className="font-mono text-xs tracking-widest uppercase text-fg-muted"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="message"
          className="font-mono text-xs tracking-widest uppercase text-fg-muted"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your project..."
          className={`${inputClass} resize-none`}
        />
      </div>

      {status === "error" && <p className="text-sm text-rosa">{errorMsg}</p>}

      <div>
        <Button type="submit" variant="primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send message"}
        </Button>
      </div>
    </form>
  );
}
