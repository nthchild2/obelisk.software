import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "About — Obelisk Software",
  description:
    "Obelisk Software builds products that stand. We're a development agency built around product thinking, AI capabilities, and direct execution.",
};

const values = [
  {
    title: "Ship fast",
    body: "Speed is a feature. We bias toward working software over perfect plans. Ship, learn, improve — in that order.",
  },
  {
    title: "Build to last",
    body: "Fast doesn't mean sloppy. We make architectural decisions with the next three years in mind, not just the next sprint.",
  },
  {
    title: "AI as a tool, not a gimmick",
    body: "We've integrated AI into products long enough to know where it creates real value and where it's theater. We do the former.",
  },
  {
    title: "Product thinking over feature factories",
    body: "We're not here to close tickets. We're here to help you build something people want and a business that works.",
  },
];

const team = [
  {
    role: "Founder & Lead Engineer",
    focus: "Full-stack architecture, system design, and technical leadership.",
    symbol: "⬡",
  },
  {
    role: "Product & Design",
    focus: "User research, product strategy, and interface design.",
    symbol: "◆",
  },
  {
    role: "AI Engineering",
    focus: "LLM integration, data pipelines, and ML infrastructure.",
    symbol: "✦",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="mesh-hero px-6 pt-24 pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="About"
            title="We build products."
            subtitle="That's it. No buzzwords, no fluff. Software that does what it needs to do and grows when you need it to."
          />
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-7xl w-full px-6 pb-24">
        <div className="border border-border bg-surface grid grid-cols-1 lg:grid-cols-2 gap-0 shadow-brick-lg overflow-hidden">
          {/* Left column */}
          <div className="p-10 md:p-14 flex flex-col gap-5 border-b lg:border-b-0 lg:border-r border-border">
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-signal">
              The story
            </span>
            <div className="flex flex-col gap-4 text-sm leading-relaxed text-fg-muted">
              <p>
                Obelisk was built to be the agency we always wanted to hire.
                Senior engineers, real product experience, direct communication,
                and the technical depth to make hard calls without flinching.
              </p>
              <p>
                We work with LatAm SMBs that need a real technical partner, and
                US startups that need to move faster than their in-house team
                alone can manage. In both cases, we show up as builders — not
                vendors.
              </p>
              <p>
                The name is deliberate. An obelisk is monumental, precise, and
                built to outlast everything around it. That&apos;s the standard
                we hold our software to.
              </p>
            </div>
          </div>

          {/* Right column */}
          <div className="p-10 md:p-14 flex flex-col gap-5">
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-rosa">
              How we work
            </span>
            <div className="flex flex-col gap-4 text-sm leading-relaxed text-fg-muted">
              <p>
                Every engagement is different, but the shape is always the same:
                understand the problem deeply, propose a path, build it well,
                ship it on time. We don&apos;t believe in scope creep as a
                business model.
              </p>
              <p>
                We&apos;re a small team by design. You work directly with the
                people doing the work. No account managers in the middle, no
                surprise handoffs to junior contractors.
              </p>
              <p>
                We&apos;re based across LatAm and overlap with US time zones. We
                communicate clearly, in writing, and flag problems early.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-border">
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
                <span className="font-mono text-xs text-signal">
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

      {/* Team */}
      <section className="mesh-ambient">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading kicker="Team" title="The people building it" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map(({ role, focus, symbol }) => (
              <div
                key={role}
                className="group border border-border bg-surface shadow-brick-sm transition-all duration-[220ms] hover:shadow-brick-md hover:-translate-x-[1px] hover:-translate-y-[1px]"
              >
                {/* Abstract avatar area */}
                <div className="relative h-44 bg-surface-raised flex items-center justify-center border-b border-border overflow-hidden">
                  <span className="text-4xl text-fg-subtle group-hover:text-signal transition-colors duration-[420ms]">
                    {symbol}
                  </span>
                </div>
                <div className="p-8 flex flex-col gap-2">
                  <p className="font-mono text-xs font-semibold tracking-widest uppercase text-signal">
                    {role}
                  </p>
                  <p className="text-sm leading-relaxed text-fg-muted">
                    {focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24 flex flex-col items-start gap-6">
          <span className="font-mono text-xs tracking-[0.25em] uppercase text-signal">
            Work with us
          </span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl max-w-lg">
            Think we&apos;re the right fit?
          </h2>
          <Button href="/contact" variant="primary" size="lg">
            Let&apos;s talk
          </Button>
        </div>
      </section>
    </>
  );
}
