import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import Card from "@/components/Card";
import ProductDevIcon from "@/components/icons/ProductDevIcon";
import AIIcon from "@/components/icons/AIIcon";
import ConsultingIcon from "@/components/icons/ConsultingIcon";

export const metadata: Metadata = {
  title: "Services — Obelisk Software",
  description:
    "Product development, AI integration, and technical consulting. Full-stack engagement from idea to production.",
};

interface Service {
  number: string;
  title: string;
  description: string;
  includes: string[];
  icon: React.ReactNode;
}

const services: Service[] = [
  {
    number: "01",
    title: "Product Development",
    icon: <ProductDevIcon size={36} />,
    description:
      "We take products from concept to production. That means working through the full stack — product definition, architecture, design, development, and deployment. We don't hand off at arbitrary lines. We own the outcome.",
    includes: [
      "Product scoping and roadmap definition",
      "Web application development (React, Next.js, Node)",
      "Mobile applications (React Native)",
      "API design and backend architecture",
      "Database design and optimization",
      "Cloud infrastructure and deployment",
      "Ongoing maintenance and iteration",
    ],
  },
  {
    number: "02",
    title: "AI Integration",
    icon: <AIIcon size={36} />,
    description:
      "AI is infrastructure now. We build it into the foundation of products — not as a marketing bullet, but as a structural capability. Whether you're adding intelligence to an existing product or starting AI-native, we know how to make it work in production.",
    includes: [
      "LLM integration and prompt engineering",
      "RAG pipelines and document intelligence",
      "AI-powered feature development",
      "Workflow automation with AI agents",
      "Fine-tuning and model evaluation",
      "AI cost and performance optimization",
      "AI-native product architecture",
    ],
  },
  {
    number: "03",
    title: "Technical Consulting",
    icon: <ConsultingIcon size={36} />,
    description:
      "Sometimes you need a senior engineer to pressure-test your decisions before you build the wrong thing at scale. We do architecture reviews, help teams make tough tech-stack calls, and give you a clear picture of what it takes to grow without breaking.",
    includes: [
      "Architecture and system design review",
      "Tech stack selection and evaluation",
      "Scaling and performance strategy",
      "Engineering team structure advice",
      "Security and compliance assessment",
      "Technical due diligence for investors",
      "Code and process audits",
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
            title="What we build with you"
            subtitle="Three focused capabilities. Each one the full depth of what senior engineers and product thinkers can do."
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
            className="p-10 md:p-14 grid grid-cols-1 lg:grid-cols-2 gap-10"
          >
            {/* Left */}
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="text-fg-muted">{service.icon}</div>
                <span className="font-mono text-xs tracking-widest text-signal">
                  {service.number}
                </span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                {service.title}
              </h2>
              <p className="text-sm leading-relaxed text-fg-muted">
                {service.description}
              </p>
            </div>

            {/* Right — includes list */}
            <div className="flex flex-col gap-4">
              <p className="font-mono text-xs tracking-[0.25em] uppercase text-signal">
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
          </Card>
        ))}
      </div>

      {/* CTA */}
      <section className="border-t border-border mesh-ambient">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center flex flex-col items-center gap-6">
          <span className="font-mono text-xs tracking-[0.25em] uppercase text-signal">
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
