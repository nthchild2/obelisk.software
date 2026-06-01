import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import MarqueeBand from "@/components/MarqueeBand";
import Badge from "@/components/Badge";
import Card from "@/components/Card";
import ProductDevIcon from "@/components/icons/ProductDevIcon";
import AIIcon from "@/components/icons/AIIcon";
import ConsultingIcon from "@/components/icons/ConsultingIcon";

const services = [
  {
    icon: <ProductDevIcon size={32} />,
    title: "Product Development",
    badge: "Full-stack",
    description:
      "End-to-end product building. From idea to deployed software. Web apps, mobile, APIs — built to last and scale.",
  },
  {
    icon: <AIIcon size={32} />,
    title: "AI Integration",
    badge: "AI-native",
    description:
      "Adding AI capabilities to existing products or building AI-native applications from the ground up. Practical, not gimmicky.",
  },
  {
    icon: <ConsultingIcon size={32} />,
    title: "Technical Consulting",
    badge: "Advisory",
    description:
      "Architecture reviews, tech stack decisions, scaling strategies. Senior-level thinking applied to your hardest problems.",
  },
];

const stats = [
  { value: "7+", label: "Years building software" },
  { value: "1M+", label: "Users on our products" },
  { value: "3", label: "Industries shipped in" },
  { value: "5", label: "Products in production" },
];

const differentiators = [
  {
    title: "Product thinking first",
    body: "We care about the business outcome, not lines of code. Every decision traces back to what moves the needle.",
  },
  {
    title: "AI as infrastructure",
    body: "We build AI into the foundation of products, not bolted on as a feature. The result is systems that actually learn.",
  },
  {
    title: "Lean and direct",
    body: "No account managers, no layers. You work directly with the people building your product.",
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
              Software development agency
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-fg sm:text-6xl lg:text-7xl xl:text-8xl max-w-4xl">
            We build software{" "}
            <span className="text-signal">that stands.</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-fg-muted sm:text-xl">
            End-to-end product development and AI-native capabilities for
            startups and growing businesses. Senior engineers, product thinking,
            and AI built into everything we deliver.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button href="/contact" variant="primary" size="lg">
              Start a project
            </Button>
            <Button href="/services" variant="ghost" size="lg">
              Our services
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
                <span className="font-mono text-4xl font-bold tracking-tight text-signal sm:text-5xl">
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
        items={["Product", "AI", "Scale", "Ship", "Build", "Iterate", "Deploy"]}
      />

      {/* ── Services preview ── */}
      <section className="mesh-ambient">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading
              kicker="What we do"
              title="Full-stack product work"
              subtitle="From zero to production and everything in between. We cover the whole surface."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((s) => (
              <Card
                key={s.title}
                shadow="brick-sm"
                interactive
                padding="lg"
                className="group"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-fg-muted group-hover:text-signal transition-colors duration-[220ms]">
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
              title="The way we work is the product"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {differentiators.map((d, i) => (
              <div key={d.title} className="flex flex-col gap-4">
                <span className="font-mono text-xs text-signal">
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
          <div className="border border-signal/20 bg-surface p-12 md:p-20 shadow-brick-lg">
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-signal">
              Ready to build
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl max-w-lg">
              Let&apos;s make something that lasts.
            </h2>
            <p className="mt-5 text-lg text-fg-muted max-w-lg">
              Tell us what you&apos;re building. We&apos;ll tell you if
              we&apos;re the right fit.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="primary" size="lg">
                Start a project
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
