import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import MarqueeBand from "@/components/MarqueeBand";
import Card from "@/components/Card";
import { ProjectTile } from "@/components/ProjectCard";
import { getFeaturedWork } from "@/data/work";
import { getMethod } from "@/data/method";
import { getServices } from "@/data/services";
import { getDictionary, getLang, localePath } from "@/i18n";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const t = getDictionary(lang);
  const h = t.home;
  const to = (path: string) => localePath(lang, path);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden mesh-hero">
        <div className="mx-auto w-full max-w-7xl px-6 py-24">
          <div className="mb-8 inline-flex items-center gap-3 rounded-sm border border-border-strong px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-signal shadow-glow-signal" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">{h.kicker}</span>
          </div>

          <h1 className="max-w-5xl font-display text-5xl font-bold leading-[1.02] tracking-tight text-fg sm:text-6xl lg:text-7xl xl:text-8xl">
            {h.h1a} <span className="text-rosa">{h.h1b}</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-fg-muted sm:text-xl">{h.lead}</p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href={to("/contact")} variant="primary" size="lg">
              {t.common.letsTalk}
            </Button>
            <Button href={to("/work")} variant="ghost" size="lg">
              {h.seeWork}
            </Button>
          </div>
        </div>
      </section>

      {/* ── Proof strip ── */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-8 gap-y-12 px-6 py-16 md:grid-cols-4">
          {h.proof.map((p) => (
            <Link key={p.value + p.label} href={to(p.href)} className="group flex flex-col gap-2">
              <span className="font-mono text-4xl font-bold tabular-nums tracking-tight text-fg sm:text-5xl">
                {p.value}
              </span>
              <span className="text-sm leading-snug text-fg-muted">{p.label}</span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-fg-muted transition-colors duration-[80ms] ease-linear group-hover:text-rosa">
                {p.project} &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Marquee ── */}
      <MarqueeBand items={h.marquee} />

      {/* ── Selected work ── */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading kicker={h.work.kicker} title={h.work.title} subtitle={h.work.subtitle} />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {getFeaturedWork(lang).map((p) => (
              <ProjectTile key={p.slug} project={p} lang={lang} />
            ))}
          </div>
          <div className="mt-10">
            <Button href={to("/work")} variant="ghost">
              {t.common.allWork} &rarr;
            </Button>
          </div>
        </div>
      </section>

      {/* ── How we work ── */}
      <section className="mesh-ambient">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-14">
            <SectionHeading kicker={h.method.kicker} title={h.method.title} subtitle={h.method.subtitle} />
          </div>
          <div className="grid grid-cols-1 gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {getMethod(lang).map((m, i) => (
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
            <SectionHeading kicker={h.services.kicker} title={h.services.title} subtitle={h.services.subtitle} />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {getServices(lang).map((s) => (
              <Link key={s.slug} href={`${to("/services")}#${s.slug}`} className="group">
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
            <Button href={to("/services")} variant="ghost">
              {h.services.more} &rarr;
            </Button>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="mesh-hero">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="rounded-lg border border-border-strong bg-surface p-12 shadow-brick-lg md:p-20">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">{h.cta.kicker}</span>
            <h2 className="mt-4 max-w-xl font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">
              {h.cta.title}
            </h2>
            <p className="mt-5 max-w-xl text-lg text-fg-muted">{h.cta.body}</p>
            <div className="mt-8">
              <Button href={to("/contact")} variant="primary" size="lg">
                {t.common.getInTouch}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
