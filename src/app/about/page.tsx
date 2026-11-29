import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import GlassCard from "@/components/GlassCard";

export const metadata: Metadata = {
  title: "About — Obelisk Software",
  description:
    "A lean software consultancy that helps companies integrate AI, ship products fast, and make better technical decisions.",
};

const values = [
  {
    title: "Ship, then polish",
    body: "Working software beats perfect plans. We bias toward getting something real in front of users, then iterating based on what actually happens.",
  },
  {
    title: "Honest about scope",
    body: "We'll tell you what we can do, what we can't, and what you probably don't need. No inflated proposals, no scope creep as a business model.",
  },
  {
    title: "AI where it matters",
    body: "We've integrated AI into enough products to know where it creates real value and where it's expensive theater. We only recommend the former.",
  },
  {
    title: "Direct communication",
    body: "No status meetings that should've been an email. We communicate in writing, flag problems early, and don't disappear when things get hard.",
  },
];

const experience = [
  { label: "AI & LLMs", items: "Claude API, RAG pipelines, AI agents, prompt engineering" },
  { label: "Frontend", items: "React, Next.js, React Native, TypeScript" },
  { label: "Backend", items: "Node.js, PostgreSQL, REST & GraphQL APIs" },
  { label: "Infrastructure", items: "Vercel, AWS, Docker, CI/CD" },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="mesh-hero px-6 pt-24 pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="About"
            title="Small team. Full stack."
            subtitle="We're a lean software consultancy that helps companies build the right thing, the right way."
          />
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-7xl w-full px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left column */}
          <GlassCard intensity="md" className="p-10 md:p-14 flex flex-col gap-5">
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-fg-muted">
              The story
            </span>
            <div className="flex flex-col gap-4 text-sm leading-relaxed text-fg-muted">
              <p>
                Obelisk was built to be the consultancy we always wished
                existed — senior engineers, real product experience, direct
                communication, and the technical depth to make hard calls
                without flinching.
              </p>
              <p>
                We work with startups and growing companies across LatAm and
                the US. Whether you need AI integrated into your product, an
                MVP shipped fast, or a senior technical perspective before
                making a big bet — we bring the right people to the problem.
              </p>
              <p>
                The name is deliberate. An obelisk is precise, enduring, and
                built to outlast everything around it. That&apos;s the standard
                we hold our work to.
              </p>
            </div>
          </GlassCard>

          {/* Right column */}
          <GlassCard intensity="md" className="p-10 md:p-14 flex flex-col gap-5">
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-rosa">
              How we work
            </span>
            <div className="flex flex-col gap-4 text-sm leading-relaxed text-fg-muted">
              <p>
                Every engagement starts the same way: understand the problem
                deeply, agree on the scope, build it well, deliver on time. No
                surprises.
              </p>
              <p>
                We&apos;re a small team by design. That means you talk directly
                to the people doing the work — no account managers in the
                middle, no handoffs to junior contractors you&apos;ve never met.
              </p>
              <p>
                We&apos;re based in LatAm with full overlap on US Eastern and
                Central time zones. We communicate clearly, in writing, and
                prefer showing working software over scheduling another call.
              </p>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Tech stack */}
      <section className="border-y border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading kicker="Stack" title="What we work with" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {experience.map((exp) => (
              <div
                key={exp.label}
                className="flex flex-col gap-3 border-l-2 border-signal/30 pl-6"
              >
                <span className="font-mono text-xs font-bold tracking-widest uppercase text-fg-muted">
                  {exp.label}
                </span>
                <p className="text-sm leading-relaxed text-fg-muted">
                  {exp.items}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mesh-ambient">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading kicker="Principles" title="How we think" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="flex flex-col gap-3 border-l-2 border-signal/30 pl-6"
              >
                <span className="font-mono text-xs text-fg-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-bold text-fg">
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed text-fg-muted">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 flex flex-col items-start gap-6">
          <span className="font-mono text-xs tracking-[0.25em] uppercase text-fg-muted">
            Work with us
          </span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl max-w-lg">
            Think we&apos;re the right fit?
          </h2>
          <p className="text-lg text-fg-muted max-w-md">
            Tell us what you&apos;re building. We&apos;ll be straight with
            you about whether we can help.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Get in touch
          </Button>
        </div>
      </section>
    </>
  );
}
