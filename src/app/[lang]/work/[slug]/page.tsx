import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import Card from "@/components/Card";
import { caseStudySlugs, findWork } from "@/data/work";
import { getDictionary, getLang, localePath, pageMetadata } from "@/i18n";

type Params = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const lang = await getLang(params);
  const { slug } = await params;
  const project = findWork(lang, slug);
  if (!project?.caseStudy) return {};
  return pageMetadata(lang, `/work/${slug}`, {
    title: `${project.name} — Obelisk Software`,
    description: project.caseStudy.headline,
  });
}

export default async function CaseStudyPage({ params }: Params) {
  const lang = await getLang(params);
  const { slug } = await params;
  const t = getDictionary(lang);
  const project = findWork(lang, slug);
  if (!project?.caseStudy) notFound();
  const cs = project.caseStudy;
  const phoneGallery = cs.gallery?.every((g) => g.height > g.width);

  return (
    <>
      {/* ── Header ── */}
      <section className="mesh-hero border-b border-border">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-20">
          <Link
            href={localePath(lang, "/work")}
            className="font-mono text-xs uppercase tracking-widest text-fg-muted transition-colors duration-[80ms] ease-linear hover:text-fg"
          >
            &larr; {t.common.allWork}
          </Link>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">{project.kind}</span>
            <Badge variant={project.status === "Live" ? "signal" : project.status === "Beta" ? "rosa" : "muted"}>
              {t.status[project.status]}
            </Badge>
          </div>
          <h1 className="mt-5 font-display text-5xl font-bold tracking-tight text-fg sm:text-6xl lg:text-7xl">
            {project.name}
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-fg-muted">{cs.headline}</p>
        </div>
      </section>

      {/* ── Results ── */}
      <section className="border-b border-border bg-surface">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-8 gap-y-10 px-6 py-14 md:grid-cols-3">
          {cs.results.map((r) => (
            <div key={r.label} className="flex flex-col gap-2">
              <dt className="order-2 font-mono text-xs uppercase tracking-wide text-fg-muted">{r.label}</dt>
              <dd className="order-1 font-mono text-4xl font-bold tabular-nums tracking-tight text-fg sm:text-5xl">{r.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── Challenge ── */}
      <section>
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1fr_2fr]">
          <h2 className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">{t.caseStudy.challenge}</h2>
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-fg-muted">
            {cs.challenge.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery ── */}
      {cs.gallery && cs.gallery.length > 0 && (
        <section className="mesh-ambient border-y border-border">
          <div
            className={`mx-auto max-w-7xl px-6 py-16 ${
              phoneGallery ? "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" : "flex flex-col gap-6"
            }`}
          >
            {cs.gallery.map((img) => (
              <figure key={img.src} className="flex flex-col gap-3">
                <div
                  className={phoneGallery ? "relative" : "relative overflow-hidden rounded-lg border border-border shadow-brick-md"}
                  style={{ aspectRatio: phoneGallery ? "908 / 1816" : `${img.width} / ${img.height}` }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes={phoneGallery ? "(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw" : "(min-width: 1280px) 1200px, 100vw"}
                    className="object-cover object-top"
                  />
                </div>
                {phoneGallery && <figcaption className="text-xs leading-snug text-fg-muted">{img.alt}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* ── Approach ── */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="mb-12 font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">{t.caseStudy.approach}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {cs.approach.map((a, i) => (
              <Card key={a.title} shadow="brick-sm" padding="lg" className="flex flex-col gap-3">
                <span className="font-mono text-xs text-fg-muted">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-xl font-bold text-fg">{a.title}</h3>
                <p className="text-sm leading-relaxed text-fg-muted">{a.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      {cs.timeline && (
        <section className="border-t border-border">
          <div className="mx-auto max-w-7xl px-6 py-20">
            <h2 className="mb-12 font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">{t.caseStudy.timeline}</h2>
            <ol className="flex flex-col">
              {cs.timeline.map((item) => (
                <li key={item.date} className="grid grid-cols-[7rem_1fr] gap-6 border-b border-border py-5 sm:grid-cols-[10rem_1fr]">
                  <span className="font-mono text-sm tabular-nums text-fg">{item.date}</span>
                  <span className="text-sm leading-relaxed text-fg-muted">{item.event}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── Built with + rough edges ── */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2">
          <div className="flex flex-col gap-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-fg">{t.caseStudy.builtWith}</h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <Badge key={s} variant="muted">{s}</Badge>
              ))}
            </div>
            {(project.links.length > 0 || cs.fullStory) && (
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {[...project.links, ...(cs.fullStory ? [cs.fullStory] : [])].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs uppercase tracking-widest text-fg underline decoration-border-strong underline-offset-4 transition-colors duration-[80ms] ease-linear hover:text-signal hover:decoration-signal"
                  >
                    {l.label} &rarr;
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-col gap-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-fg">{t.caseStudy.rough}</h2>
            <ul className="flex flex-col gap-3">
              {cs.rough.map((r) => (
                <li key={r} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                  <span className="mt-2 h-[2px] w-4 shrink-0 bg-rosa" aria-hidden />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="mesh-hero border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-6 py-20">
          <h2 className="max-w-xl font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            {t.caseStudy.cta}
          </h2>
          <Button href={localePath(lang, "/contact")} variant="primary" size="lg">
            {t.common.letsTalk}
          </Button>
        </div>
      </section>
    </>
  );
}
