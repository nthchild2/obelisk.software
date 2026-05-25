import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import GeoDivider from "@/components/GeoDivider";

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


export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="relative px-6 pt-20 pb-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute left-0 bottom-0 h-px w-1/3 bg-gradient-to-r from-transparent via-[#4B7CF3]/15 to-transparent" />
        </div>
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="About"
            title="We build products."
            subtitle="That's it. No buzzwords, no fluff. Software that does what it needs to do and grows when you need it to."
          />
        </div>
      </section>

      {/* Full-width photo break */}
      <section className="relative w-full h-64 md:h-80 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1400&q=80"
          alt="Team collaborating at workstations"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/20 to-[#0A0A0A]" />
      </section>

      {/* Story */}
      <section className="mx-auto max-w-6xl w-full px-6 pb-24">
        <div className="border border-[#2A2E36] bg-[#0F0F0F] grid grid-cols-1 lg:grid-cols-5 overflow-hidden">
          {/* Photo column */}
          <div className="relative lg:col-span-2 min-h-[280px] lg:min-h-0">
            <Image
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80"
              alt="Team collaboration session"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent lg:bg-gradient-to-l lg:from-[#0F0F0F] lg:via-transparent lg:to-transparent" />
          </div>

          {/* Text columns */}
          <div className="lg:col-span-3 p-10 md:p-14 grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex flex-col gap-5">
              <p className="text-xs tracking-[0.3em] uppercase text-[#4B7CF3]">
                The story
              </p>
              <div className="flex flex-col gap-4 text-sm leading-relaxed text-[#7A8494]">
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

            <div className="flex flex-col gap-5">
              <p className="text-xs tracking-[0.3em] uppercase text-[#4B7CF3]">
                How we work
              </p>
              <div className="flex flex-col gap-4 text-sm leading-relaxed text-[#7A8494]">
                <p>
                  Every engagement is different, but the shape is always the same:
                  understand the problem deeply, propose a path, build it well,
                  ship it on time. We don&apos;t believe in scope creep as a business
                  model.
                </p>
                <p>
                  We&apos;re a small team by design. You work directly with the people
                  doing the work. No account managers in the middle, no surprise
                  handoffs to junior contractors.
                </p>
                <p>
                  We&apos;re based across LatAm and overlap with US time zones. We
                  communicate clearly, in writing, and flag problems early.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GeoDivider />

      {/* Values */}
      <section className="mx-auto max-w-6xl w-full px-6 py-24">
        <div className="mb-14">
          <SectionHeading eyebrow="Principles" title="How we think" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {values.map((v) => (
            <div key={v.title} className="flex flex-col gap-3 border-l border-[#2A2E36] pl-6">
              <h3 className="text-base font-semibold text-[#E0E4EA]">{v.title}</h3>
              <p className="text-sm leading-relaxed text-[#7A8494]">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <GeoDivider />

      {/* Team */}
      <section className="mx-auto max-w-6xl w-full px-6 py-24">
        <div className="mb-14">
          <SectionHeading eyebrow="Team" title="The people building it" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { role: "Founder & Lead Engineer", focus: "Full-stack architecture, system design, and technical leadership." },
            { role: "Product & Design", focus: "User research, product strategy, and interface design." },
            { role: "AI Engineering", focus: "LLM integration, data pipelines, and ML infrastructure." },
          ].map(({ role, focus }) => (
              <div
                key={role}
                className="group border border-[#2A2E36] bg-[#0F0F0F] overflow-hidden"
              >
                {/* Photo placeholder with gradient */}
                <div className="relative h-48 bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F]">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] to-transparent" />
                  <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-[#4B7CF3]/30 via-[#4B7CF3]/10 to-transparent group-hover:via-[#4B7CF3]/30 transition-all duration-500" />
                </div>
                <div className="p-8 flex flex-col gap-2">
                  <p className="text-sm font-semibold text-[#E0E4EA]">—</p>
                  <p className="text-xs font-medium text-[#4B7CF3] tracking-wide uppercase">{role}</p>
                  <p className="text-xs leading-relaxed text-[#7A8494] mt-1">{focus}</p>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* CTA */}
      <GeoDivider />
      <section className="mx-auto max-w-6xl w-full px-6 py-20 flex flex-col items-start gap-6">
        <p className="text-xs font-medium tracking-[0.4em] uppercase text-[#4B7CF3]">
          Work with us
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-[#E0E4EA] sm:text-4xl max-w-lg">
          Think we&apos;re the right fit?
        </h2>
        <Button href="/contact" variant="primary">
          Let&apos;s talk
        </Button>
      </section>
    </>
  );
}
