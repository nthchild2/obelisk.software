import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import GlassCard from "@/components/GlassCard";

export const metadata: Metadata = {
  title: "About — Obelisk Software",
  description:
    "An AI-native product studio in Mexico City, founded in 2026. We build our own products first, and sell what they taught us.",
};

const principles = [
  {
    title: "Talking is the interface",
    body: "A conversation nobody wrote down is gone for good. So every meeting is transcribed, and every decision lands in a ticket and a log.",
  },
  {
    title: "Every option has a price",
    body: "Engineering belongs at the business table. When a choice has a monthly cost, the people deciding see it before they decide.",
  },
  {
    title: "Agents write, people decide",
    body: "AI drafts the tickets, documents, screens and code. A person reads it, turns down the good-enough answer, and owns the call.",
  },
  {
    title: "Gaps stay gaps",
    body: "Every project ends with a list of what's still rough. We'd rather publish the caveat than a number that looks better than it is.",
  },
];

const stack = [
  { label: "AI", items: "Claude and MCP across Jira, Confluence, Figma and GitHub; Gemini on Vertex AI; Apple's on-device models" },
  { label: "Apps", items: "React Native and Expo, Next.js, React, TypeScript, Swift" },
  { label: "Backend & data", items: "NestJS, Node, tRPC, Python, Postgres, Firestore, SQLite" },
  { label: "Cloud & delivery", items: "Google Cloud Run, Pub/Sub, Vercel, GitHub Actions, EAS" },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="mesh-hero px-6 pb-16 pt-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="About"
            title="We build our own products first."
            subtitle="Obelisk Software is an AI-native product studio in Mexico City, founded in 2026. Everything we sell, we've done for ourselves."
          />
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto w-full max-w-7xl px-6 pb-24">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <GlassCard intensity="md" className="flex flex-col gap-5 p-10 md:p-14">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">The story</span>
            <div className="flex flex-col gap-4 text-sm leading-relaxed text-fg-muted">
              <p>
                Obelisk started with a product, not a pitch. YaQuedó, a marketplace that brings work to
                Mexico&apos;s home-repair technicians, was built with a team that knows the market and the
                law and mostly doesn&apos;t write code. To make that work, we turned meetings into the
                interface: AI agents connected to Jira, Confluence and Figma took the notes, opened the
                tickets and kept the decisions, and ten weeks after the first meeting the app was in QA on
                iOS and Android.
              </p>
              <p>
                The same way of working built a ticketing platform, a developer tool that matches
                Apple&apos;s own rendering, a public rent map of Mexico City in about 26 hours, and a private
                record that rebuilds 28 sources into one database that can be checked fact by fact. Those
                projects are on our <Link href="/work" className="text-fg underline decoration-rosa underline-offset-4">work page</Link>, with the numbers.
              </p>
              <p>
                The name is deliberate. An obelisk is precise, enduring and built to outlast everything
                around it. That&apos;s the standard we hold the work to.
              </p>
            </div>
          </GlassCard>

          <GlassCard intensity="md" className="flex flex-col gap-5 p-10 md:p-14">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-rosa">Who you work with</span>
            <div className="flex flex-col gap-4 text-sm leading-relaxed text-fg-muted">
              <p>
                Obelisk was founded by Carlos Cortes, a product engineer with more than nine years
                building mobile and web apps for companies like Nestlé Purina, DreamBox Learning and Banco
                PagaTodo, from fintech to education to consumer apps.
              </p>
              <p>
                You talk to the person doing the work. AI agents do the drafting, so a small team covers
                product, design, mobile, backend and data, and you never get handed to someone you
                haven&apos;t met.
              </p>
              <p>
                We work from Mexico City, in Spanish and English, with full overlap with US time zones.
              </p>
              <a
                href="https://www.nthchild.one"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-widest text-fg underline decoration-border-strong underline-offset-4 transition-colors duration-[80ms] ease-linear hover:text-signal hover:decoration-signal"
              >
                Carlos&apos;s full résumé &rarr;
              </a>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Principles */}
      <section className="mesh-ambient border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading kicker="Principles" title="How we think" />
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {principles.map((v, i) => (
              <div key={v.title} className="flex flex-col gap-3 border-l-2 border-border-strong pl-6">
                <span className="font-mono text-xs text-fg-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-lg font-bold text-fg">{v.title}</h3>
                <p className="text-sm leading-relaxed text-fg-muted">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="border-y border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading kicker="Stack" title="What our products run on" />
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stack.map((s) => (
              <div key={s.label} className="flex flex-col gap-3 border-l-2 border-border-strong pl-6">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-fg-muted">{s.label}</span>
                <p className="text-sm leading-relaxed text-fg-muted">{s.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-6 py-24">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">Work with us</span>
          <h2 className="max-w-lg font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">
            Think we&apos;re the right fit?
          </h2>
          <p className="max-w-md text-lg text-fg-muted">
            Tell us what you&apos;re building. We&apos;ll be straight with you about whether we can help.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Get in touch
          </Button>
        </div>
      </section>
    </>
  );
}
