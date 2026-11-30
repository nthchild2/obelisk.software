import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import { ProjectFeature } from "@/components/ProjectCard";
import { getWork } from "@/data/work";
import { getDictionary, getLang, localePath, pageMetadata } from "@/i18n";

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMetadata(lang, "/work", getDictionary(lang).meta.work);
}

export default async function WorkPage({ params }: Params) {
  const lang = await getLang(params);
  const t = getDictionary(lang);

  return (
    <>
      <section className="mesh-hero border-b border-border">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-24">
          <SectionHeading kicker={t.workPage.kicker} title={t.workPage.title} subtitle={t.workPage.subtitle} />
        </div>
      </section>

      <section>
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-20">
          {getWork(lang).map((p, i) => (
            <ProjectFeature key={p.slug} project={p} flip={i % 2 === 1} lang={lang} />
          ))}
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-6 py-20">
          <h2 className="max-w-xl font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            {t.workPage.cta}
          </h2>
          <Button href={localePath(lang, "/contact")} variant="primary" size="lg">
            {t.common.letsTalk}
          </Button>
        </div>
      </section>
    </>
  );
}
