import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import GeoDivider from "@/components/GeoDivider";
import FloatingStars from "@/components/FloatingStars";

export const metadata: Metadata = {
  title: "About — Obelisk Software",
  description:
    "Obelisk Software builds products that stand. We're a development agency built around product thinking, AI capabilities, and direct execution.",
};

const values = [
  {
    title: "Ship fast",
    body: "Speed is a feature. We bias toward working software over perfect plans. Ship, learn, improve — in that order.",
    color: "#FF6B35",
  },
  {
    title: "Build to last",
    body: "Fast doesn't mean sloppy. We make architectural decisions with the next three years in mind, not just the next sprint.",
    color: "#2EC4B6",
  },
  {
    title: "AI as a tool, not a gimmick",
    body: "We've integrated AI into products long enough to know where it creates real value and where it's theater. We do the former.",
    color: "#7B68EE",
  },
  {
    title: "Product thinking over feature factories",
    body: "We're not here to close tickets. We're here to help you build something people want and a business that works.",
    color: "#FFD166",
  },
];


export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="relative px-6 pt-20 pb-16 overflow-hidden">
        <FloatingStars />
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="About"
            title="We build products."
            subtitle="That's it. No buzzwords, no fluff. Software that does what it needs to do and grows when you need it to."
          />
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-6xl w-full px-6 pb-24">
        <div className="border border-[#1E2D4A] bg-[#111A2E] grid grid-cols-1 lg:grid-cols-5 overflow-hidden">
          {/* Illustration column */}
          <div className="relative lg:col-span-2 min-h-[280px] lg:min-h-0 bg-gradient-to-br from-[#0E1628] to-[#111A2E] flex items-center justify-center p-8">
            <FloatingStars />
            {/* Illustrated scene */}
            <svg viewBox="0 0 200 200" className="w-full max-w-[240px] h-auto relative z-10" fill="none">
              {/* Abstract product orbit */}
              <circle cx="100" cy="100" r="70" stroke="#1E2D4A" strokeWidth="1" strokeDasharray="4 6" />
              <circle cx="100" cy="100" r="45" stroke="#4B7CF3" strokeWidth="0.8" opacity="0.3" />

              {/* Central element — stylized product */}
              <rect x="75" y="75" width="50" height="38" rx="4" fill="#152038" stroke="#2EC4B6" strokeWidth="1.5" />
              <rect x="80" y="80" width="20" height="3" rx="1" fill="#E0E4EA" opacity="0.4" />
              <rect x="80" y="87" width="14" height="3" rx="1" fill="#2EC4B6" opacity="0.5" />
              <rect x="80" y="94" width="18" height="3" rx="1" fill="#7B68EE" opacity="0.4" />
              <rect x="80" y="101" width="10" height="3" rx="1" fill="#FFD166" opacity="0.4" />
              {/* Mini bar chart */}
              <rect x="108" y="96" width="4" height="8" rx="1" fill="#FF6B35" opacity="0.6" />
              <rect x="114" y="92" width="4" height="12" rx="1" fill="#4B7CF3" opacity="0.6" />
              <rect x="120" y="88" width="4" height="16" rx="1" fill="#2EC4B6" opacity="0.6" />

              {/* Orbiting nodes */}
              <circle cx="100" cy="30" r="8" fill="#FF6B35" opacity="0.2" />
              <circle cx="100" cy="30" r="4" fill="#FF6B35" />
              <circle cx="170" cy="100" r="6" fill="#7B68EE" opacity="0.2" />
              <circle cx="170" cy="100" r="3" fill="#7B68EE" />
              <circle cx="100" cy="170" r="7" fill="#2EC4B6" opacity="0.2" />
              <circle cx="100" cy="170" r="3.5" fill="#2EC4B6" />
              <circle cx="30" cy="100" r="5" fill="#FFD166" opacity="0.2" />
              <circle cx="30" cy="100" r="2.5" fill="#FFD166" />

              {/* Connection lines */}
              <line x1="100" y1="38" x2="100" y2="75" stroke="#FF6B35" strokeWidth="0.8" opacity="0.3" />
              <line x1="164" y1="100" x2="125" y2="94" stroke="#7B68EE" strokeWidth="0.8" opacity="0.3" />
              <line x1="100" y1="113" x2="100" y2="163" stroke="#2EC4B6" strokeWidth="0.8" opacity="0.3" />
              <line x1="36" y1="100" x2="75" y2="94" stroke="#FFD166" strokeWidth="0.8" opacity="0.3" />

              {/* Small accent dots */}
              <circle cx="55" cy="50" r="2" fill="#FF6B6B" opacity="0.4" />
              <circle cx="150" cy="150" r="2.5" fill="#4B7CF3" opacity="0.3" />
              <circle cx="155" cy="55" r="1.5" fill="#FFD166" opacity="0.3" />
              <circle cx="45" cy="145" r="2" fill="#2EC4B6" opacity="0.3" />
            </svg>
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
              <p className="text-xs tracking-[0.3em] uppercase text-[#2EC4B6]">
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
            <div key={v.title} className="flex flex-col gap-3 border-l-2 pl-6" style={{ borderColor: v.color }}>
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
            { role: "Founder & Lead Engineer", focus: "Full-stack architecture, system design, and technical leadership.", color: "#4B7CF3", icon: "⬡" },
            { role: "Product & Design", focus: "User research, product strategy, and interface design.", color: "#2EC4B6", icon: "◆" },
            { role: "AI Engineering", focus: "LLM integration, data pipelines, and ML infrastructure.", color: "#7B68EE", icon: "✦" },
          ].map(({ role, focus, color, icon }) => (
              <div
                key={role}
                className="group border border-[#1E2D4A] bg-[#111A2E] overflow-hidden"
              >
                {/* Illustrated placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-[#0E1628] to-[#111A2E] flex items-center justify-center">
                  {/* Abstract avatar shape */}
                  <div className="relative">
                    <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                      <circle cx="40" cy="40" r="30" fill={color} opacity="0.1" />
                      <circle cx="40" cy="40" r="20" fill={color} opacity="0.15" />
                      <text x="40" y="47" textAnchor="middle" fill={color} fontSize="24" opacity="0.6">{icon}</text>
                    </svg>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-px group-hover:h-[2px] transition-all duration-500" style={{ backgroundColor: color }} />
                </div>
                <div className="p-8 flex flex-col gap-2">
                  <p className="text-sm font-semibold text-[#E0E4EA]">—</p>
                  <p className="text-xs font-medium tracking-wide uppercase" style={{ color }}>{role}</p>
                  <p className="text-xs leading-relaxed text-[#7A8494] mt-1">{focus}</p>
                </div>
              </div>
            )
          )}
        </div>
      </section>

      {/* CTA */}
      <GeoDivider />
      <section className="relative mx-auto max-w-6xl w-full px-6 py-20 flex flex-col items-start gap-6">
        <FloatingStars />
        <p className="text-xs font-medium tracking-[0.4em] uppercase text-[#4B7CF3]">
          Work with us
        </p>
        <h2 className="text-4xl font-bold tracking-tight text-[#E0E4EA] sm:text-5xl max-w-lg">
          Think we&apos;re the right fit?
        </h2>
        <Button href="/contact" variant="primary">
          Let&apos;s talk
        </Button>
      </section>
    </>
  );
}
