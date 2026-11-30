import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import Card from "@/components/Card";
import { services } from "@/data/services";
import { findWork } from "@/data/work";

export const metadata: Metadata = {
  title: "Services — Obelisk Software",
  description:
    "Product sprints, AI-assisted team workflows, data products and verification. Each one backed by a product we've built.",
};

const engagement = [
  {
    title: "Fixed scope, written down",
    body: "Every engagement starts with a scope and a decision log you can read. When something changes, the log says what, when and why.",
  },
  {
    title: "Priced to run, not only to build",
    body: "You see what each option costs per month before you choose, and we design to cost close to nothing until there is real traffic.",
  },
  {
    title: "You own everything",
    body: "Code, designs, tickets and documentation live in your accounts from day one. Any engineer or coding agent can pick up where we stop.",
  },
  {
    title: "Spanish and English",
    body: "Based in Mexico City, working in both languages, with full overlap with US time zones.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="mesh-hero px-6 pb-16 pt-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            kicker="Services"
            title="What we can do for you"
            subtitle="Four offers, each one something we've already shipped. Every card links to the project that proves it."
          />
        </div>
      </section>

      {/* Services */}
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-24">
        {services.map((s) => {
          const project = findWork(s.proof.project);
          const proofHref = project?.caseStudy ? `/work/${project.slug}` : `/work#${s.proof.project}`;
          return (
            <Card key={s.slug} id={s.slug} shadow="brick-md" padding="none" className="scroll-mt-24 overflow-hidden">
              {s.image.fit === "contain" ? (
                <div className="relative h-56 border-b border-border bg-surface-sunken mesh-ambient lg:h-64">
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="16rem"
                    className="object-contain py-6"
                  />
                </div>
              ) : (
                <div className="relative h-48 border-b border-border bg-surface-sunken lg:h-56">
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="(min-width: 1280px) 1200px, 100vw"
                    className="object-cover"
                    style={{ objectPosition: s.image.position ?? "center" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-bg/30 via-bg/40 to-surface" />
                </div>
              )}

              <div className="grid grid-cols-1 gap-10 p-10 md:p-14 lg:grid-cols-2">
                <div className="flex flex-col gap-5">
                  <span className="font-mono text-xs tracking-widest text-fg-muted">{s.number}</span>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">{s.title}</h2>
                  <p className="font-display text-xl text-fg">{s.tagline}</p>
                  <p className="text-sm leading-relaxed text-fg-muted">{s.description}</p>
                  <p className="text-sm leading-relaxed text-fg-muted">
                    <span className="font-mono text-xs uppercase tracking-widest text-fg">For </span>
                    {s.forWho}
                  </p>
                </div>

                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-4">
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">What&apos;s included</p>
                    <ul className="flex flex-col gap-3">
                      {s.includes.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-2 h-[2px] w-4 shrink-0 bg-rosa" aria-hidden />
                          <span className="text-sm text-fg-muted">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col gap-2 border-t border-border pt-5">
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">You end with</p>
                    <p className="text-sm leading-relaxed text-fg">{s.outcome}</p>
                  </div>
                  <Link
                    href={proofHref}
                    className="group flex flex-col gap-1 rounded-md border border-border-strong bg-surface-raised p-4 transition-colors duration-[80ms] ease-linear hover:border-rosa"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-widest text-fg-muted group-hover:text-rosa">Proof</span>
                    <span className="text-sm text-fg">{s.proof.text} &rarr;</span>
                  </Link>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* How engagements work */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading kicker="Engagements" title="How working with us works" />
          </div>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {engagement.map((e) => (
              <div key={e.title} className="flex flex-col gap-3 border-l-2 border-border-strong pl-6">
                <h3 className="font-display text-lg font-bold text-fg">{e.title}</h3>
                <p className="text-sm leading-relaxed text-fg-muted">{e.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mesh-ambient border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-24 text-center">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">Start here</span>
          <h2 className="max-w-lg font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">
            Not sure which fits?
          </h2>
          <p className="max-w-md text-lg text-fg-muted">
            Tell us what you&apos;re trying to do. We&apos;ll tell you which of these it is, or whether it&apos;s none of them.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Let&apos;s talk
          </Button>
        </div>
      </section>
    </>
  );
}
