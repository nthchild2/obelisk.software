"use client";

import { useState } from "react";
import Button from "./Button";

interface FormState {
  name: string;
  email: string;
  message: string;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // No backend wiring — just show confirmation state
    setSubmitted(true);
  }

  const inputClass =
    "w-full bg-[#0F0F0F] border border-[#2A2E36] text-[#E0E4EA] placeholder-[#7A8494] px-4 py-3 text-sm transition-colors duration-200 focus:outline-none focus:border-[#4B7CF3] focus:ring-1 focus:ring-[#4B7CF3]";

  if (submitted) {
    return (
      <div className="border border-[#4B7CF3]/30 bg-[#0F0F0F] p-10 text-center">
        <div className="mb-4 text-[#4B7CF3] text-2xl">—</div>
        <p className="text-lg font-semibold text-[#E0E4EA] mb-2">Message received.</p>
        <p className="text-sm text-[#7A8494]">
          We&apos;ll be in touch at {form.email}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-xs tracking-widest uppercase text-[#7A8494]">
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
          <label htmlFor="email" className="text-xs tracking-widest uppercase text-[#7A8494]">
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
        <label htmlFor="message" className="text-xs tracking-widest uppercase text-[#7A8494]">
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

      <div>
        <Button type="submit" variant="primary">
          Send Message
        </Button>
      </div>
    </form>
  );
}
