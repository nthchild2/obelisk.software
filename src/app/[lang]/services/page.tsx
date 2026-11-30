import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import Card from "@/components/Card";
import { getServices } from "@/data/services";
import { findWork } from "@/data/work";
import { getDictionary, getLang, localePath, pageMetadata } from "@/i18n";

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMetadata(lang, "/services", getDictionary(lang).meta.services);
}

export default async function ServicesPage({ params }: Params) {
  const lang = await getLang(params);
  const t = getDictionary(lang);
  const sp = t.servicesPage;

  return (
    <>
      {/* Header */}
      <section className="mesh-hero px-6 pb-16 pt-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading kicker={sp.kicker} title={sp.title} subtitle={sp.subtitle} />
        </div>
      </section>

      {/* Services */}
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 pb-24">
        {getServices(lang).map((s) => {
          const project = findWork(lang, s.proof.project);
          const proofHref = project?.caseStudy
            ? localePath(lang, `/work/${project.slug}`)
            : `${localePath(lang, "/work")}#${s.proof.project}`;
          return (
            <Card key={s.slug} id={s.slug} shadow="brick-md" padding="none" className="scroll-mt-24 overflow-hidden">
              {s.image.fit === "contain" ? (
                <div className="relative h-56 border-b border-border bg-surface-sunken mesh-ambient lg:h-64">
                  <Image src={s.image.src} alt={s.image.alt} fill sizes="16rem" className="object-contain py-6" />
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
                    <span className="font-mono text-xs uppercase tracking-widest text-fg">{sp.forLabel} </span>
                    {s.forWho}
                  </p>
                </div>

                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-4">
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">{sp.included}</p>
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
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">{sp.endWith}</p>
                    <p className="text-sm leading-relaxed text-fg">{s.outcome}</p>
                  </div>
                  <Link
                    href={proofHref}
                    className="group flex flex-col gap-1 rounded-md border border-border-strong bg-surface-raised p-4 transition-colors duration-[80ms] ease-linear hover:border-rosa"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-widest text-fg-muted group-hover:text-rosa">{sp.proof}</span>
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
            <SectionHeading kicker={sp.engagement.kicker} title={sp.engagement.title} />
          </div>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {sp.engagement.items.map((e) => (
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
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">{sp.cta.kicker}</span>
          <h2 className="max-w-lg font-display text-4xl font-bold tracking-tight text-fg sm:text-5xl">{sp.cta.title}</h2>
          <p className="max-w-md text-lg text-fg-muted">{sp.cta.body}</p>
          <Button href={localePath(lang, "/contact")} variant="primary" size="lg">
            {t.common.letsTalk}
          </Button>
        </div>
      </section>
    </>
  );
}
