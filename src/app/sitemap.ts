import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/contact";
import { caseStudySlugs } from "@/data/work";
import { locales, localePath } from "@/i18n/config";

/** Every page in both languages, each pointing at its translation. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "/", priority: 1 },
    ...["/work", "/services", "/about", "/contact"].map((path) => ({ path, priority: 0.8 })),
    ...caseStudySlugs.map((slug) => ({ path: `/work/${slug}`, priority: 0.7 })),
  ];
  const url = (lang: (typeof locales)[number], path: string) =>
    `${SITE_URL}${localePath(lang, path)}`.replace(/\/$/, "") || SITE_URL;

  return paths.flatMap(({ path, priority }) =>
    locales.map((lang) => ({
      url: url(lang, path),
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages: { en: url("en", path), es: url("es", path) } },
    }))
  );
}
