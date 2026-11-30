"use client";

import { useState } from "react";
import Button from "./Button";
import { Input, Textarea } from "./Input";
import { submitContactForm } from "@/app/contact/actions";
import { CALL_URL } from "@/data/contact";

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
        <Input
          id="name"
          name="name"
          label="Name"
          required
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
        />
        <Input
          id="email"
          name="email"
          type="email"
          label="Email"
          required
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@company.com"
        />
      </div>

      <Textarea
        id="message"
        name="message"
        label="Message"
        required
        rows={6}
        value={form.message}
        onChange={handleChange}
        placeholder="Tell us about your project..."
      />

      {status === "error" && (
        <p className="text-sm text-rosa" role="alert">
          {errorMsg}{" "}
          <a
            href={CALL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg underline decoration-rosa underline-offset-4"
          >
            Book a call instead &rarr;
          </a>
        </p>
      )}

      <div>
        <Button type="submit" variant="primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send message"}
        </Button>
      </div>
    </form>
  );
}
