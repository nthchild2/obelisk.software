/**
 * The site's two languages. English lives at the root ("/work") and Spanish
 * under "/es" ("/es/work"). Internally both are routes under app/[lang]; the
 * proxy maps the public addresses to them (see src/proxy.ts).
 */
export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** The public address of a path in a language: ("es", "/work") → "/es/work". */
export function localePath(lang: Locale, path: string): string {
  if (lang === defaultLocale) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/**
 * A pathname without its language prefix: "/es/work" and "/en/work" → "/work".
 * A prerendered page sees "/en/work" while the browser shows "/work"; comparing
 * stripped paths gives the same answer in both places.
 */
export function stripLocale(pathname: string): string {
  const match = pathname.match(/^\/(en|es)(\/.*)?$/);
  if (!match) return pathname || "/";
  return match[2] || "/";
}

/** A value written once per language. */
export type L<T = string> = { en: T; es: T };

/** The same shape with every L<T> replaced by its T. */
export type Resolved<T> = T extends L<infer U>
  ? U
  : T extends readonly (infer A)[]
    ? Resolved<A>[]
    : T extends object
      ? { [K in keyof T]: Resolved<T[K]> }
      : T;

function isL(value: unknown): value is L<unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const keys = Object.keys(value);
  return keys.length === 2 && "en" in value && "es" in value;
}

/** Picks one language everywhere inside a value. */
export function resolve<T>(value: T, lang: Locale): Resolved<T> {
  if (isL(value)) return value[lang] as Resolved<T>;
  if (Array.isArray(value)) return value.map((v) => resolve(v, lang)) as Resolved<T>;
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, resolve(v, lang)])
    ) as Resolved<T>;
  }
  return value as Resolved<T>;
}
