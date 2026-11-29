import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import MarqueeBand from "@/components/MarqueeBand";
import Badge from "@/components/Badge";
import Card from "@/components/Card";
import ServiceVisual from "@/components/ServiceVisual";
import AIIcon from "@/components/icons/AIIcon";
import ProductDevIcon from "@/components/icons/ProductDevIcon";
import ConsultingIcon from "@/components/icons/ConsultingIcon";
import { ProjectTile } from "@/components/ProjectCard";
import { featuredWork, work } from "@/data/work";

const services = [
  {
    icon: <AIIcon size={32} />,
    title: "AI Integration",
    badge: "2–4 weeks",
    theme: "ai" as const,
    description:
      "We help companies add AI that actually works. Not chatbot theater — real integration into your product and workflows.",
  },
  {
    icon: <ProductDevIcon size={32} />,
    title: "Product Sprints",
    badge: "MVP",
    theme: "product" as const,
    description:
      "From idea to working product in weeks. Scoped builds, prototypes, and new modules — AI-native by default.",
  },
  {
    icon: <ConsultingIcon size={32} />,
    title: "Technical Advisory",
    badge: "Ongoing",
    theme: "advisory" as const,
    description:
      "Architecture reviews, tech stack decisions, and the kind of thinking that prevents expensive mistakes.",
  },
];

const stats = [
  { value: "7+", label: "Years shipping software" },
  { value: String(work.length), label: "Products in our portfolio" },
  { value: "3", label: "Countries served" },
  { value: "2–4w", label: "Typical engagement" },
];

const differentiators = [
  {
    title: "Senior engineers, no layers",
    body: "You work directly with the people doing the work. No account managers in the middle, no surprise handoffs to junior contractors.",
  },
  {
    title: "AI built in, not bolted on",
    body: "We've shipped AI-native products in production. We know where AI creates real value and where it's a waste of money.",
  },
  {
    title: "Scoped, shipped, done",
    body: "Every engagement has a clear scope, timeline, and deliverable. No open-ended retainers draining your budget.",
  },
];

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center mesh-hero overflow-hidden">
        <div className="mx-auto max-w-7xl w-full px-6 py-24">
          {/* Kicker pill */}
          <div className="mb-8 inline-flex items-center gap-3 border border-border rounded-full px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-signal animate-pulse" />
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-fg-muted">
              AI &amp; Product Consulting
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-fg sm:text-6xl lg:text-7xl xl:text-8xl max-w-4xl">
            We build software{" "}
            <span className="text-rosa">that works.</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-fg-muted sm:text-xl">
            AI integration, product sprints, and technical advisory for
            startups and growing companies. Senior engineers, direct
            communication, real results.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button href="/contact" variant="primary" size="lg">
              Let&apos;s talk
            </Button>
            <Button href="/services" variant="ghost" size="lg">
              How we work
            </Button>
          </div>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {stats.map((item) => (
              <div key={item.label} className="flex flex-col gap-2">
                <span className="font-mono text-4xl font-bold tracking-tight text-fg sm:text-5xl">
                  {item.value}
                </span>
                <span className="font-mono text-xs tracking-wide uppercase text-fg-muted">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Marquee ── */}
      <MarqueeBand
        items={["AI", "Ship", "Build", "Iterate", "Deploy", "Scale", "Advise"]}
      />

      {/* ── Selected work ── */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading
              kicker="Selected work"
              title="What we've built"
              subtitle="A marketplace, a ticketing platform and a developer tool, from the products we're building and running."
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

      {/* ── Services preview ── */}
      <section className="mesh-ambient">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading
              kicker="What we do"
              title="Three ways to work together"
              subtitle="AI integration, product sprints, and technical advisory. Each scoped, time-boxed, and deliverable-clear."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((s) => (
              <Card
                key={s.title}
                shadow="brick-sm"
                interactive
                padding="none"
                className="group overflow-hidden"
              >
                {/* Visual header */}
                <ServiceVisual theme={s.theme} className="h-40" />

                {/* Content */}
                <div className="p-8">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-fg-muted group-hover:text-signal transition-colors duration-[80ms] ease-linear">
                      {s.icon}
                    </span>
                    <Badge variant="signal">{s.badge}</Badge>
                  </div>
                  <h3 className="mb-3 font-display text-lg font-bold text-fg">
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-fg-muted">
                    {s.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-10">
            <Button href="/services" variant="ghost">
              Full service details &rarr;
            </Button>
          </div>
        </div>
      </section>

      {/* ── Why Obelisk ── */}
      <section className="border-y border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading
              kicker="Why Obelisk"
              title="What you get"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {differentiators.map((d, i) => (
              <div key={d.title} className="flex flex-col gap-4">
                <span className="font-mono text-xs text-fg-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl font-bold text-fg">
                  {d.title}
                </h3>
                <p className="text-sm leading-relaxed text-fg-muted">
                  {d.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="mesh-hero">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="border border-signal/20 bg-surface p-12 md:p-20 shadow-brick-lg rounded-lg">
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-fg-muted">
              Ready?
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl max-w-lg">
              Tell us what you&apos;re building.
            </h2>
            <p className="mt-5 text-lg text-fg-muted max-w-lg">
              We&apos;ll be straight with you about whether we&apos;re
              the right fit — and if we&apos;re not, we&apos;ll point
              you somewhere better.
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
