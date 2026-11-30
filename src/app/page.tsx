import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import MarqueeBand from "@/components/MarqueeBand";
import Card from "@/components/Card";
import { ProjectTile } from "@/components/ProjectCard";
import { featuredWork } from "@/data/work";
import { method } from "@/data/method";
import { services } from "@/data/services";

/** Each figure comes from a project on /work and links to it. */
const proof = [
  { value: "10 weeks", label: "First meeting to iOS and Android QA builds", project: "YaQuedó", href: "/work/yaquedo" },
  { value: "26 hours", label: "First prompt to a live public map", project: "Colonias map", href: "/work/mapa-colonias" },
  { value: "6 days", label: "28 data sources to a working app", project: "Bitácora", href: "/work/bitacora" },
  { value: "40%", label: "Of a product backlog written from meetings", project: "YaQuedó", href: "/work/yaquedo" },
];

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden mesh-hero">
        <div className="mx-auto w-full max-w-7xl px-6 py-24">
          <div className="mb-8 inline-flex items-center gap-3 rounded-sm border border-border-strong px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-signal shadow-glow-signal" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              AI-native product studio · Mexico City
            </span>
          </div>

          <h1 className="max-w-5xl font-display text-5xl font-bold leading-[1.02] tracking-tight text-fg sm:text-6xl lg:text-7xl xl:text-8xl">
            Your team talks.{" "}
            <span className="text-rosa">We ship the software.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-fg-muted sm:text-xl">
            Decisions made in conversation become tickets, a priced architecture and working apps,
            documented as we go and checked before they reach you. AI agents do the writing; people
            make the calls.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="/contact" variant="primary" size="lg">
              Let&apos;s talk
            </Button>
            <Button href="/work" variant="ghost" size="lg">
              See the work
            </Button>
          </div>
        </div>
      </section>

      {/* ── Proof strip ── */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-8 gap-y-12 px-6 py-16 md:grid-cols-4">
          {proof.map((p) => (
            <Link key={p.value + p.label} href={p.href} className="group flex flex-col gap-2">
              <span className="font-mono text-4xl font-bold tabular-nums tracking-tight text-fg sm:text-5xl">
                {p.value}
              </span>
              <span className="text-sm leading-snug text-fg-muted">{p.label}</span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-fg-subtle transition-colors duration-[80ms] ease-linear group-hover:text-rosa">
                {p.project} &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Marquee ── */}
      <MarqueeBand items={["Talk", "Decide", "Price", "Build", "Verify", "Ship"]} />

      {/* ── Selected work ── */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading
              kicker="Selected work"
              title="What we've built"
              subtitle="A marketplace in QA on iOS and Android, a ticketing platform in beta, and a developer tool that matches Apple's own rendering."
            />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredWork.map((p) => (
              <ProjectTile key={p.slug} project={p} />
            ))}
          </div>
          <div className="mt-10">
            <Button href="/work" variant="ghost">
              All work &rarr;
            </Button>
          </div>
        </div>
      </section>

      {/* ── How we work ── */}
      <section className="mesh-ambient">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading
              kicker="How we work"
              title="Agents write. People decide."
              subtitle="The same six habits behind every project on this site. Each one comes with the proof."
            />
          </div>
          <div className="grid grid-cols-1 gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {method.map((m, i) => (
              <div key={m.title} className="flex flex-col gap-3">
                <span className="font-mono text-xs text-fg-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-xl font-bold text-fg">{m.title}</h3>
                <p className="text-sm leading-relaxed text-fg-muted">{m.body}</p>
                <p className="border-l-2 border-rosa pl-3 font-mono text-xs leading-relaxed text-fg">{m.proof}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services preview ── */}
      <section className="border-y border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading
              kicker="What we do"
              title="Four ways to work together"
              subtitle="Each one is something we've already done, for ourselves first."
            />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map((s) => (
              <Link key={s.slug} href={`/services#${s.slug}`} className="group">
                <Card shadow="brick-sm" interactive padding="none" className="flex h-full overflow-hidden">
                  <div className="relative hidden w-36 shrink-0 border-r border-border bg-surface-sunken sm:block">
                    <Image
                      src={s.image.src}
                      alt=""
                      fill
                      sizes="9rem"
                      className="object-cover"
                      style={{ objectPosition: s.image.position ?? "center" }}
                    />
                  </div>
                  <div className="flex flex-col gap-3 p-7">
                    <span className="font-mono text-xs text-fg-muted">{s.number}</span>
                    <h3 className="font-display text-xl font-bold text-fg">{s.title}</h3>
                    <p className="text-sm leading-relaxed text-fg-muted">{s.tagline}</p>
                    <p className="mt-auto pt-2 font-mono text-xs leading-relaxed text-fg">{s.proof.text}</p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          <div className="mt-10">
            <Button href="/services" variant="ghost">
              Full service details &rarr;
            </Button>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="mesh-hero">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="rounded-lg border border-border-strong bg-surface p-12 shadow-brick-lg md:p-20">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">Ready?</span>
            <h2 className="mt-4 max-w-xl font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">
              Tell us what you&apos;re building.
            </h2>
            <p className="mt-5 max-w-xl text-lg text-fg-muted">
              We&apos;ll tell you straight whether we&apos;re the right fit, what it would take and what
              it would cost to run. If we&apos;re not, we&apos;ll point you somewhere better.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="primary" size="lg">
                Get in touch
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
