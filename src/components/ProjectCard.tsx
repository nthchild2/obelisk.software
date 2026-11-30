import Image from "next/image";
import Link from "next/link";
import Badge from "@/components/Badge";
import Card from "@/components/Card";
import type { WorkProject, WorkStatus } from "@/data/work";
import { getDictionary, localePath, type Locale } from "@/i18n";

const statusVariant: Record<WorkStatus, "signal" | "rosa" | "muted"> = {
  Live: "signal",
  Beta: "rosa",
  "In development": "muted",
  Internal: "muted",
};

function Visual({ project, tall }: { project: WorkProject; tall: boolean }) {
  const v = project.visual;
  const height = tall ? "h-72 md:h-full md:min-h-[26rem]" : "h-56";

  if (v.type === "wide") {
    return (
      <div className={`relative overflow-hidden border-b border-border bg-surface-sunken md:border-b-0 ${height}`}>
        <Image
          src={v.image.src}
          alt={v.image.alt}
          fill
          sizes={tall ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
          className="object-cover"
          style={{ objectPosition: v.image.position ?? "left top" }}
        />
      </div>
    );
  }

  if (v.type === "phones") {
    return (
      <div className={`relative flex items-start justify-center gap-4 overflow-hidden border-b border-border bg-surface-sunken mesh-ambient px-6 pt-8 md:border-b-0 ${height}`}>
        {v.images.map((img, i) => (
          <div
            key={img.src}
            className={`relative w-[30%] max-w-[11rem] shrink-0 overflow-hidden rounded-[1.25rem] border-[1.5px] border-black shadow-brick-sm ${
              i === 1 ? "translate-y-6" : ""
            }`}
            style={{ aspectRatio: "390 / 844" }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 768px) 12rem, 30vw"
              className="object-cover object-top"
            />
          </div>
        ))}
      </div>
    );
  }

  if (v.type === "screens") {
    // Exports that already carry their own device frame and shadow.
    return (
      <div className={`relative flex items-start justify-center gap-2 overflow-hidden border-b border-border bg-surface-sunken mesh-ambient px-4 pt-6 md:border-b-0 ${height}`}>
        {v.images.map((img, i) => (
          <div
            key={img.src}
            className={`relative w-[32%] max-w-[12rem] shrink-0 ${i === 1 ? "translate-y-6" : ""}`}
            style={{ aspectRatio: "908 / 1816" }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 768px) 12rem, 32vw"
              className="object-cover object-top"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center gap-3 border-b border-border bg-surface-sunken mesh-ambient md:border-b-0 ${height}`}>
      <span className="font-mono text-4xl font-bold tracking-tight text-fg sm:text-5xl">{v.label}</span>
      <span className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">{v.caption}</span>
    </div>
  );
}

function ProjectLinks({ project, lang }: { project: WorkProject; lang: Locale }) {
  const t = getDictionary(lang);
  if (project.links.length === 0 && !project.caseStudy) return null;
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      {project.caseStudy && (
        <Link
          href={localePath(lang, `/work/${project.slug}`)}
          className="font-mono text-xs uppercase tracking-widest text-rosa underline decoration-rosa/40 underline-offset-4 transition-colors duration-[80ms] ease-linear hover:decoration-rosa"
        >
          {t.common.readCaseStudy} &rarr;
        </Link>
      )}
      {project.links.map((l) => (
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
  );
}

/** A compact card for the home page grid. */
export function ProjectTile({ project, lang }: { project: WorkProject; lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <Card shadow="brick-sm" padding="none" className="flex flex-col overflow-hidden">
      <Visual project={project} tall={false} />
      <div className="flex flex-1 flex-col gap-4 p-7">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-muted">{project.kind}</span>
          <Badge variant={statusVariant[project.status]} className="shrink-0 whitespace-nowrap">{t.status[project.status]}</Badge>
        </div>
        <h3 className="font-display text-2xl font-bold tracking-tight text-fg">{project.name}</h3>
        <p className="text-sm leading-relaxed text-fg-muted">{project.oneLiner}</p>
        <div className="mt-auto pt-2">
          <ProjectLinks project={project} lang={lang} />
        </div>
      </div>
    </Card>
  );
}

/** The full entry on /work: visual on one side, the story on the other. */
export function ProjectFeature({ project, flip, lang }: { project: WorkProject; flip: boolean; lang: Locale }) {
  const t = getDictionary(lang);
  return (
    <Card shadow="brick-md" padding="none" className="overflow-hidden" id={project.slug}>
      <div className="grid md:grid-cols-[1.1fr_1fr]">
        <div className={flip ? "md:order-2 md:border-l md:border-border" : "md:border-r md:border-border"}>
          <Visual project={project} tall />
        </div>
        <div className="flex flex-col gap-6 p-8 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-muted">{project.kind}</span>
            <Badge variant={statusVariant[project.status]} className="shrink-0 whitespace-nowrap">{t.status[project.status]}</Badge>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-3xl font-bold tracking-tight text-fg sm:text-4xl">{project.name}</h2>
            <p className="text-base leading-relaxed text-fg-muted">{project.oneLiner}</p>
          </div>

          <ul className="flex flex-col gap-3">
            {project.built.map((b) => (
              <li key={b} className="flex gap-3 text-sm leading-relaxed text-fg">
                <span className="mt-2 h-[2px] w-4 shrink-0 bg-rosa" aria-hidden />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-border py-5 sm:grid-cols-3">
            {project.numbers.map((n) => (
              <div key={n.label} className="flex flex-col gap-1">
                <dt className="order-2 font-mono text-[11px] uppercase tracking-wide text-fg-muted">{n.label}</dt>
                <dd className="order-1 font-mono text-2xl font-bold tabular-nums tracking-tight text-fg">{n.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <Badge key={s} variant="muted">{s}</Badge>
            ))}
          </div>

          <ProjectLinks project={project} lang={lang} />
        </div>
      </div>
    </Card>
  );
}
