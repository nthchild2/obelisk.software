import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import { ProjectFeature } from "@/components/ProjectCard";
import { work } from "@/data/work";

export const metadata: Metadata = {
  title: "Work — Obelisk Software",
  description:
    "A home-services marketplace, a ticketing platform, an Apple Wallet pass previewer, an open-data rent map of Mexico City, a private health record and Mexican e-invoicing, with the numbers behind each.",
};

export default function WorkPage() {
  return (
    <>
      <section className="mesh-hero border-b border-border">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-24">
          <SectionHeading
            kicker="Work"
            title="What we've built"
            subtitle="Our own products, in the market and in development, and the tools we build to work faster. Every number on this page comes from the project itself: its repository, its tickets or its published write-up."
          />
        </div>
      </section>

      <section>
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-20">
          {work.map((p, i) => (
            <ProjectFeature key={p.slug} project={p} flip={i % 2 === 1} />
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-6 py-20">
          <h2 className="max-w-xl font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            Have something like this in mind?
          </h2>
          <Button href="/contact" variant="primary" size="lg">
            Let&apos;s talk
          </Button>
        </div>
      </section>
    </>
  );
}
