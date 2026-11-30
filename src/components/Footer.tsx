import Link from "next/link";
import { CALL_URL } from "@/data/contact";
import { getDictionary, localePath, type Locale } from "@/i18n";

const LINK =
  "font-mono text-xs text-fg-muted hover:text-signal transition-colors duration-[80ms] ease-linear focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm";

export default function Footer({ lang }: { lang: Locale }) {
  const t = getDictionary(lang);
  const links = [
    { path: "/work", label: t.nav.work },
    { path: "/services", label: t.nav.services },
    { path: "/about", label: t.nav.about },
    { path: "/contact", label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-border bg-surface-sunken">
      <div className="mx-auto max-w-7xl px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span
            className="text-sm font-black tracking-[0.2em] text-fg"
            style={{ fontFamily: "var(--font-cinzel), serif" }}
          >
            OBELISK
          </span>
          <span className="font-mono text-xs text-fg-subtle">
            &copy; {new Date().getFullYear()} Obelisk Software
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {links.map((link) => (
            <Link key={link.path} href={localePath(lang, link.path)} className={`${LINK} tracking-widest uppercase`}>
              {link.label}
            </Link>
          ))}
        </nav>

        <a href={CALL_URL} target="_blank" rel="noopener noreferrer" className={LINK}>
          {t.common.bookCall} &rarr;
        </a>
      </div>
    </footer>
  );
}
