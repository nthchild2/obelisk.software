import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import Card from "@/components/Card";
import ServiceVisual from "@/components/ServiceVisual";
import AIIcon from "@/components/icons/AIIcon";
import ProductDevIcon from "@/components/icons/ProductDevIcon";
import ConsultingIcon from "@/components/icons/ConsultingIcon";

export const metadata: Metadata = {
  title: "Services — Obelisk Software",
  description:
    "AI integration, product sprints, and technical advisory. Senior-level consulting for startups and growing companies.",
};

interface Service {
  number: string;
  title: string;
  tagline: string;
  description: string;
  includes: string[];
  icon: React.ReactNode;
  theme: "ai" | "product" | "advisory";
}

const services: Service[] = [
  {
    number: "01",
    title: "AI Integration",
    tagline: "Make AI actually work in your product.",
    icon: <AIIcon size={36} />,
    theme: "ai",
    description:
      "90% of companies have adopted AI. Only 10% get real value from it. We close that gap. We audit your product, design the AI architecture, build the integration, and make sure it works in production — not just in a demo. LLM pipelines, AI agents, document intelligence, workflow automation. The stuff that moves metrics, not slides.",
    includes: [
      "AI architecture audit and strategy",
      "LLM integration and prompt engineering",
      "RAG pipelines and document intelligence",
      "AI agent and workflow automation",
      "Cost and performance optimization",
      "Production deployment and monitoring",
    ],
  },
  {
    number: "02",
    title: "Product Sprints",
    tagline: "From idea to working product in weeks.",
    icon: <ProductDevIcon size={36} />,
    theme: "product",
    description:
      "You have an idea, a feature, or a module that needs to exist. We scope it, build it, and ship it — in weeks, not months. Every sprint has a clear deliverable and a fixed timeline. We build with Next.js, React Native, Node, and whatever else the problem demands. AI-native by default when it makes sense.",
    includes: [
      "Product scoping and technical definition",
      "Web apps (React, Next.js, Node)",
      "Mobile apps (React Native)",
      "API design and backend architecture",
      "MVP prototyping and validation",
      "Handoff documentation and deployment",
    ],
  },
  {
    number: "03",
    title: "Technical Advisory",
    tagline: "Senior engineering thinking, on demand.",
    icon: <ConsultingIcon size={36} />,
    theme: "advisory",
    description:
      "Sometimes you don't need someone to build — you need someone to think. Architecture reviews before you commit to a path. Tech stack decisions that won't haunt you in two years. A second opinion on whether your AI strategy is real or theater. We work on retainer or per-engagement, depending on what you need.",
    includes: [
      "Architecture and system design review",
      "Tech stack evaluation and selection",
      "AI strategy and feasibility assessment",
      "Scaling and performance planning",
      "Technical due diligence for investors",
      "Fractional CTO engagements",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="mesh-hero px-6 pt-24 pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="Services"
            title="How we can help"
            subtitle="Three ways to work together. Each one scoped, time-boxed, and built around what you actually need."
          />
        </div>
      </section>

      {/* Services */}
      <div className="mx-auto max-w-7xl px-6 pb-24 flex flex-col gap-6">
        {services.map((service) => (
          <Card
            key={service.title}
            shadow="brick-md"
            padding="none"
            className="overflow-hidden"
          >
            {/* Visual banner */}
            <ServiceVisual theme={service.theme} className="h-48 lg:h-56" />

            {/* Content */}
            <div className="p-10 md:p-14 grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left */}
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="text-fg-muted">{service.icon}</div>
                <span className="font-mono text-xs tracking-widest text-fg-muted">
                  {service.number}
                </span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                {service.title}
              </h2>
              <p className="font-display text-lg text-fg-muted italic">
                {service.tagline}
              </p>
              <p className="text-sm leading-relaxed text-fg-muted">
                {service.description}
              </p>
            </div>

            {/* Right — includes list */}
            <div className="flex flex-col gap-4">
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-fg-muted">
                What&apos;s included
              </p>
              <ul className="flex flex-col gap-3">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-[2px] w-4 shrink-0 bg-signal/40" />
                    <span className="text-sm text-fg-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            </div>
          </Card>
        ))}
      </div>

      {/* CTA */}
      <section className="border-t border-border mesh-ambient">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center flex flex-col items-center gap-6">
          <span className="font-mono text-xs tracking-[0.25em] uppercase text-fg-muted">
            Start here
          </span>
          <h2 className="font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl max-w-lg">
            Not sure which fits?
          </h2>
          <p className="text-lg text-fg-muted max-w-md">
            Tell us what you&apos;re working on. We&apos;ll figure out the right
            engagement together.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Let&apos;s talk
          </Button>
        </div>
      </section>
    </>
  );
}
