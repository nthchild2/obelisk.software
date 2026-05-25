import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Obelisk Software",
  description:
    "Tell us what you're building. We'll respond quickly and honestly about whether we're a good fit.",
};

function GeoAccent() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="opacity-60"
    >
      {/* Outer square */}
      <rect x="2" y="2" width="60" height="60" stroke="#1E2D4A" strokeWidth="1" />
      {/* Diagonal crosshairs */}
      <line x1="2" y1="2" x2="62" y2="62" stroke="#4B7CF3" strokeWidth="0.75" opacity="0.3" />
      <line x1="62" y1="2" x2="2" y2="62" stroke="#4B7CF3" strokeWidth="0.75" opacity="0.3" />
      {/* Center diamond */}
      <polygon
        points="32,14 50,32 32,50 14,32"
        stroke="#4B7CF3"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
      {/* Inner diamond fill */}
      <polygon
        points="32,22 42,32 32,42 22,32"
        fill="#4B7CF3"
        opacity="0.08"
      />
      {/* Center dot */}
      <circle cx="32" cy="32" r="2.5" fill="#4B7CF3" opacity="0.7" />
      {/* Corner ticks */}
      <g stroke="#4B7CF3" strokeWidth="0.75" opacity="0.5">
        <polyline points="2,2 10,2 10,8" />
        <polyline points="62,2 54,2 54,8" />
        <polyline points="2,62 10,62 10,56" />
        <polyline points="62,62 54,62 54,56" />
      </g>
    </svg>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="relative px-6 pt-20 pb-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-[#4B7CF3]/10 via-transparent to-transparent" />
        </div>
        <div className="mx-auto max-w-6xl">
          <div className="flex items-start gap-6">
            <div className="hidden sm:block mt-1 shrink-0">
              <GeoAccent />
            </div>
            <SectionHeading
              eyebrow="Contact"
              title="Let's build something."
              subtitle="Tell us what you're working on. We'll get back to you within one business day."
            />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-6xl w-full px-6 pb-24 grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Form */}
        <div className="lg:col-span-3">
          <ContactForm />
        </div>

        {/* Contact info sidebar */}
        <aside className="lg:col-span-2 flex flex-col gap-10">
          {/* Direct email */}
          <div className="flex flex-col gap-3">
            <p className="text-xs tracking-[0.3em] uppercase text-[#4B7CF3]">
              Email us directly
            </p>
            <a
              href="mailto:hello@obelisk.software"
              className="text-sm text-[#E0E4EA] hover:text-[#4B7CF3] transition-colors duration-200"
            >
              hello@obelisk.software
            </a>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#1E2D4A]" />

          {/* What to expect */}
          <div className="flex flex-col gap-5">
            <p className="text-xs tracking-[0.3em] uppercase text-[#4B7CF3]">
              What to expect
            </p>
            <ul className="flex flex-col gap-4">
              {[
                "We respond within one business day.",
                "We'll ask a few focused questions about your project.",
                "If we're a good fit, we'll propose a short scoping engagement.",
                "No unsolicited proposals or pushy follow-ups.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1.5 h-px w-4 shrink-0 bg-[#4B7CF3]" />
                  <span className="text-sm text-[#7A8494]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Divider */}
          <div className="h-px bg-[#1E2D4A]" />

          {/* Location note */}
          <div className="flex flex-col gap-3">
            <p className="text-xs tracking-[0.3em] uppercase text-[#4B7CF3]">
              Where we are
            </p>
            <p className="text-sm text-[#7A8494] leading-relaxed">
              Distributed across LatAm. We overlap with US Eastern and Central
              time zones and are available for calls during business hours.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
