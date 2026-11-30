import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { CALL_URL } from "@/data/contact";
import { getDictionary, getLang, pageMetadata } from "@/i18n";

type Params = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMetadata(lang, "/contact", getDictionary(lang).meta.contact);
}

export default async function ContactPage({ params }: Params) {
  const lang = await getLang(params);
  const t = getDictionary(lang);
  const c = t.contact;

  return (
    <>
      {/* Header */}
      <section className="mesh-hero px-6 pt-24 pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading kicker={c.kicker} title={c.title} subtitle={c.subtitle} />
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-7xl w-full px-6 pb-24 grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Form */}
        <div className="lg:col-span-3">
          <ContactForm t={c.form} />
        </div>

        {/* Contact info sidebar */}
        <aside className="lg:col-span-2 flex flex-col gap-10">
          {/* Book a call */}
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-fg-muted">{c.preferTalk}</p>
            <a
              href={CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-fg underline decoration-rosa underline-offset-4 hover:text-signal transition-colors duration-[80ms] ease-linear"
            >
              {t.common.bookCall} &rarr;
            </a>
          </div>

          <div className="h-px bg-border" />

          {/* What to expect */}
          <div className="flex flex-col gap-5">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-fg-muted">{c.expectLabel}</p>
            <ul className="flex flex-col gap-4">
              {c.expect.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-[2px] w-4 shrink-0 bg-rosa" aria-hidden />
                  <span className="text-sm text-fg-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="h-px bg-border" />

          {/* Location note */}
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs tracking-[0.25em] uppercase text-fg-muted">{c.whereLabel}</p>
            <p className="text-sm text-fg-muted leading-relaxed">{c.where}</p>
          </div>
        </aside>
      </section>
    </>
  );
}
