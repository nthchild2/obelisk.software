import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import GlassCard from "@/components/GlassCard";
import { getDictionary, getLang, localePath, pageMetadata } from "@/i18n";

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMetadata(lang, "/about", getDictionary(lang).meta.about);
}

export default async function AboutPage({ params }: Params) {
  const lang = await getLang(params);
  const t = getDictionary(lang);
  const a = t.about;

  return (
    <>
      {/* Header */}
      <section className="mesh-hero px-6 pb-16 pt-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading kicker={a.kicker} title={a.title} subtitle={a.subtitle} />
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto w-full max-w-7xl px-6 pb-24">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <GlassCard intensity="md" className="flex flex-col gap-5 p-10 md:p-14">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">{a.storyLabel}</span>
            <div className="flex flex-col gap-4 text-sm leading-relaxed text-fg-muted">
              <p>{a.story1}</p>
              <p>
                {a.story2Before}
                <Link href={localePath(lang, "/work")} className="text-fg underline decoration-rosa underline-offset-4">
                  {a.story2Link}
                </Link>
                {a.story2After}
              </p>
              <p>{a.story3}</p>
            </div>
          </GlassCard>

          <GlassCard intensity="md" className="flex flex-col gap-5 p-10 md:p-14">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-rosa">{a.whoLabel}</span>
            <div className="flex flex-col gap-4 text-sm leading-relaxed text-fg-muted">
              <p>{a.who1}</p>
              <p>{a.who2}</p>
              <p>{a.who3}</p>
              <a
                href="https://www.nthchild.one"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-widest text-fg underline decoration-border-strong underline-offset-4 transition-colors duration-[80ms] ease-linear hover:text-signal hover:decoration-signal"
              >
                {a.resume} &rarr;
              </a>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Principles */}
      <section className="mesh-ambient border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading kicker={a.principles.kicker} title={a.principles.title} />
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {a.principles.items.map((v, i) => (
              <div key={v.title} className="flex flex-col gap-3 border-l-2 border-border-strong pl-6">
                <span className="font-mono text-xs text-fg-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-lg font-bold text-fg">{v.title}</h3>
                <p className="text-sm leading-relaxed text-fg-muted">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="border-y border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading kicker={a.stack.kicker} title={a.stack.title} />
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {a.stack.items.map((s) => (
              <div key={s.label} className="flex flex-col gap-3 border-l-2 border-border-strong pl-6">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-fg-muted">{s.label}</span>
                <p className="text-sm leading-relaxed text-fg-muted">{s.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-6 py-24">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">{a.cta.kicker}</span>
          <h2 className="max-w-lg font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">{a.cta.title}</h2>
          <p className="max-w-md text-lg text-fg-muted">{a.cta.body}</p>
          <Button href={localePath(lang, "/contact")} variant="primary" size="lg">
            {t.common.getInTouch}
          </Button>
        </div>
      </section>
    </>
  );
}
