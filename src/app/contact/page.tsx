import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { CALL_URL } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contact — Obelisk Software",
  description:
    "Tell us what you're building. We'll respond within one business day with an honest take on whether we can help.",
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="mesh-hero px-6 pt-24 pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="Contact"
            title="Let's talk."
            subtitle="Tell us what you're working on. We'll get back to you within one business day."
          />
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-7xl w-full px-6 pb-24 grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Form */}
        <div className="lg:col-span-3">
          <ContactForm />
        </div>

        {/* Contact info sidebar */}
        <aside className="lg:col-span-2 flex flex-col gap-10">
          {/* Book a call */}
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-fg-muted">
              Prefer to talk?
            </p>
            <a
              href={CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-fg underline decoration-rosa underline-offset-4 hover:text-signal transition-colors duration-[80ms] ease-linear"
            >
              Book a call &rarr;
            </a>
          </div>

          <div className="h-px bg-border" />

          {/* What to expect */}
          <div className="flex flex-col gap-5">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-fg-muted">
              What to expect
            </p>
            <ul className="flex flex-col gap-4">
              {[
                "We respond within one business day.",
                "We'll ask a few focused questions about your project.",
                "If we can help, we'll propose a scope, a timeline and what it costs to run.",
                "If we can't, we'll tell you — and point you somewhere better.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-[2px] w-4 shrink-0 bg-rosa" />
                  <span className="text-sm text-fg-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="h-px bg-border" />

          {/* Location note */}
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-fg-muted">
              Where we are
            </p>
            <p className="text-sm text-fg-muted leading-relaxed">
              Based in Mexico City, working in Spanish and English, with
              full overlap with US time zones.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
