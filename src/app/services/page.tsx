import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import GridBackground from "@/components/GridBackground";
import GeoDivider from "@/components/GeoDivider";
import FloatingStars from "@/components/FloatingStars";
import ProductDevIcon from "@/components/icons/ProductDevIcon";
import AIIcon from "@/components/icons/AIIcon";
import ConsultingIcon from "@/components/icons/ConsultingIcon";

export const metadata: Metadata = {
  title: "Services — Obelisk Software",
  description:
    "Product development, AI integration, and technical consulting. Full-stack engagement from idea to production.",
};

const serviceColors = ["#2EC4B6", "#7B68EE", "#FF6B6B"];

interface Service {
  eyebrow: string;
  title: string;
  description: string;
  includes: string[];
  icon: React.ReactNode;
  color: string;
}

const services: Service[] = [
  {
    eyebrow: "01",
    title: "Product Development",
    icon: <ProductDevIcon size={40} />,
    color: serviceColors[0],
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
    eyebrow: "02",
    title: "AI Integration",
    icon: <AIIcon size={40} />,
    color: serviceColors[1],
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
    eyebrow: "03",
    title: "Technical Consulting",
    icon: <ConsultingIcon size={40} />,
    color: serviceColors[2],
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
      <section className="relative px-6 pt-20 pb-16 overflow-hidden">
        <GridBackground />
        <FloatingStars />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute right-0 top-0 h-px w-1/3 bg-gradient-to-l from-transparent via-[#4B7CF3]/20 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Services"
            title="What we build with you"
            subtitle="Three focused capabilities. Each one the full depth of what senior engineers and product thinkers can do."
          />
        </div>
      </section>

      {/* Services */}
      <div className="mx-auto max-w-6xl px-6 w-full pb-24 flex flex-col gap-0">
        {services.map((service, i) => (
          <div key={service.title}>
            <div className="relative border border-[#1E2D4A] bg-[#111A2E] p-10 md:p-14 grid grid-cols-1 lg:grid-cols-2 gap-10 overflow-hidden">
              {/* Subtle corner glow */}
              <div
                className="absolute top-0 left-0 w-40 h-40 opacity-[0.08]"
                style={{
                  background: `radial-gradient(circle at top left, ${service.color}, transparent 70%)`,
                }}
              />

              {/* Left */}
              <div className="relative flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <div>{service.icon}</div>
                  <span
                    className="font-mono text-xs tracking-widest"
                    style={{ color: service.color }}
                  >
                    {service.eyebrow}
                  </span>
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-[#E0E4EA] sm:text-4xl">
                  {service.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#7A8494]">
                  {service.description}
                </p>
              </div>

              {/* Right — includes list */}
              <div className="relative flex flex-col gap-4">
                <p
                  className="text-xs tracking-[0.3em] uppercase mb-1"
                  style={{ color: service.color }}
                >
                  What&apos;s included
                </p>
                <ul className="flex flex-col gap-3">
                  {service.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-1.5 h-px w-4 shrink-0"
                        style={{ backgroundColor: service.color }}
                      />
                      <span className="text-sm text-[#7A8494]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {i < services.length - 1 && (
              <div className="h-px bg-[#0C1222]" />
            )}
          </div>
        ))}
      </div>

      <GeoDivider />

      {/* CTA */}
      <section className="relative mx-auto max-w-6xl w-full px-6 py-20 overflow-hidden">
        <FloatingStars />
        <div className="relative text-center flex flex-col items-center gap-6">
          <p className="text-xs font-medium tracking-[0.4em] uppercase text-[#4B7CF3]">
            Start here
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-[#E0E4EA] sm:text-5xl max-w-lg">
            Not sure which fits your situation?
          </h2>
          <p className="text-base text-[#7A8494] max-w-md">
            Tell us what you&apos;re working on. We&apos;ll figure out the right engagement together.
          </p>
          <Button href="/contact" variant="primary">
            Talk to us
          </Button>
        </div>
      </section>
    </>
  );
}
