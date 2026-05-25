import Image from "next/image";
import Button from "@/components/Button";
import ServiceCard from "@/components/ServiceCard";
import SectionHeading from "@/components/SectionHeading";
import ObeliskHero from "@/components/ObeliskHero";
import GridBackground from "@/components/GridBackground";
import GeoDivider from "@/components/GeoDivider";
import ProductDevIcon from "@/components/icons/ProductDevIcon";
import AIIcon from "@/components/icons/AIIcon";
import ConsultingIcon from "@/components/icons/ConsultingIcon";

const services = [
  {
    icon: <ProductDevIcon size={48} />,
    title: "Product Development",
    description:
      "End-to-end product building. From idea to deployed software. Web apps, mobile, APIs — built to last and scale.",
  },
  {
    icon: <AIIcon size={48} />,
    title: "AI Integration",
    description:
      "Adding AI capabilities to existing products or building AI-native applications from the ground up. Practical, not gimmicky.",
  },
  {
    icon: <ConsultingIcon size={48} />,
    title: "Technical Consulting",
    description:
      "Architecture reviews, tech stack decisions, scaling strategies. Senior-level thinking applied to your hardest problems.",
  },
];

const differentiators = [
  {
    label: "Product thinking first",
    body: "We care about the business outcome, not lines of code. Every decision traces back to what moves the needle.",
  },
  {
    label: "AI as infrastructure",
    body: "We build AI into the foundation of products, not bolted on as a feature. The result is systems that actually learn.",
  },
  {
    label: "Lean and direct",
    body: "No account managers, no layers. You work directly with the people building your product.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex flex-col justify-center min-h-[calc(100vh-4rem)] px-6 py-24">
        {/* Geometric background accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* Vertical accent line, left */}
          <div className="absolute left-[10%] top-0 h-full w-px bg-gradient-to-b from-transparent via-[#4B7CF3]/20 to-transparent" />
          {/* Vertical accent line, right */}
          <div className="absolute right-[10%] top-0 h-full w-px bg-gradient-to-b from-transparent via-[#4B7CF3]/10 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-6xl w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left — text */}
            <div className="max-w-xl">
              <p className="mb-6 text-xs font-medium tracking-[0.4em] uppercase text-[#4B7CF3]">
                Obelisk Software
              </p>
              <h1 className="mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-[#E0E4EA] sm:text-5xl lg:text-[3.5rem]">
                End-to-end product development, powered by AI.
              </h1>
              <p className="mb-10 max-w-xl text-lg leading-relaxed text-[#7A8494]">
                We design, build, and ship custom software for startups and
                growing businesses. Senior engineers, product thinking, and
                AI built into everything we deliver.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button href="/contact" variant="primary">
                  Start a project
                </Button>
                <Button href="/services" variant="outline">
                  See our services
                </Button>
              </div>
            </div>

            {/* Right — illustration (hidden on mobile) */}
            <div className="hidden lg:flex items-center justify-center">
              <ObeliskHero />
            </div>
          </div>
        </div>
      </section>

      <GeoDivider />

      {/* Services preview */}
      <section className="relative mx-auto max-w-6xl w-full px-6 py-24">
        <GridBackground />
        <div className="relative mb-14">
          <SectionHeading
            eyebrow="What we do"
            title="Built for the full stack of product work"
            subtitle="From zero to production and everything in between. We cover the whole surface."
          />
        </div>
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
        <div className="relative mt-10">
          <Button href="/services" variant="outline">
            Full service details
          </Button>
        </div>
      </section>

      {/* Stats */}
      <section className="relative w-full overflow-hidden border-y border-[#2A2E36] bg-[#0F0F0F]">
        {/* Subtle gradient accent */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#4B7CF3]/5 via-transparent to-[#4B7CF3]/3" />

        <div className="relative mx-auto max-w-6xl px-6 py-24">
          <p className="mb-10 text-xs font-medium tracking-[0.4em] uppercase text-[#4B7CF3]">
            Track record
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {[
              { stat: "7+", label: "Years building software" },
              { stat: "1M+", label: "Users on products we've built" },
              { stat: "3", label: "Industries shipped in" },
              { stat: "5", label: "Products taken to production" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col gap-2">
                <span className="text-3xl font-bold tracking-tight text-[#E0E4EA] sm:text-4xl">
                  {item.stat}
                </span>
                <span className="text-sm text-[#7A8494]">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GeoDivider />

      {/* Why us */}
      <section className="mx-auto max-w-6xl w-full px-6 py-24">
        <div className="mb-14">
          <SectionHeading
            eyebrow="Why Obelisk"
            title="The way we work is the product"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {differentiators.map((d) => (
            <div key={d.label} className="flex flex-col gap-3">
              <div className="h-px w-8 bg-[#4B7CF3]" />
              <h3 className="text-base font-semibold text-[#E0E4EA]">{d.label}</h3>
              <p className="text-sm leading-relaxed text-[#7A8494]">{d.body}</p>
            </div>
          ))}
        </div>
      </section>

      <GeoDivider />

      {/* Bottom CTA */}
      <section className="mx-auto max-w-6xl w-full px-6 py-24">
        <div className="relative border border-[#2A2E36] overflow-hidden">
          {/* Background photo */}
          <Image
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1400&q=80"
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 1152px) 100vw, 1152px"
          />
          <div className="absolute inset-0 bg-[#0A0A0A]/85" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/60 to-transparent" />

          {/* Corner accent */}
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-32 h-32 border-t border-r border-[#4B7CF3]/20"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 w-32 h-32 border-b border-l border-[#4B7CF3]/20"
          />

          <div className="relative max-w-xl p-12 md:p-16">
            <p className="mb-3 text-xs font-medium tracking-[0.4em] uppercase text-[#4B7CF3]">
              Ready to build
            </p>
            <h2 className="mb-5 text-3xl font-bold tracking-tight text-[#E0E4EA] sm:text-4xl">
              Let&apos;s make something that lasts.
            </h2>
            <p className="mb-8 text-base leading-relaxed text-[#7A8494]">
              Tell us what you&apos;re building. We&apos;ll tell you if we&apos;re the right fit.
            </p>
            <Button href="/contact" variant="primary">
              Get in touch
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
