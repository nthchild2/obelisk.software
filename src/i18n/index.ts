import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { en, type Dictionary } from "./en";
import { es } from "./es";
import { isLocale, localePath, type Locale } from "./config";

export type { Dictionary } from "./en";
export * from "./config";

const dictionaries: Record<Locale, Dictionary> = { en, es };

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];

/** Reads and checks the language of a page under app/[lang]. */
export async function getLang(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}

/** Title, description and the links that tell search engines about the other language. */
export function pageMetadata(
  lang: Locale,
  path: string,
  meta: { title: string; description: string }
): Metadata {
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: localePath(lang, path),
      languages: {
        en: localePath("en", path),
        es: localePath("es", path),
        "x-default": localePath("en", path),
      },
    },
  };
}
