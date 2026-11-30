"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath, stripLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm";

export default function Navbar({ lang, labels }: { lang: Locale; labels: Dictionary["nav"] }) {
  const [open, setOpen] = useState(false);
  // The page is prerendered at "/en/work" but the browser shows "/work":
  // the path without its language prefix is the same in both places.
  const path = stripLocale(usePathname());

  const links = [
    { path: "/work", label: labels.work },
    { path: "/services", label: labels.services },
    { path: "/about", label: labels.about },
    { path: "/contact", label: labels.contact },
  ];

  // "/en/…" tells the proxy "I want English": it remembers it and goes to the plain address.
  const other: Locale = lang === "en" ? "es" : "en";
  const otherHref = `/${other}${path === "/" ? "" : path}`;
  const rememberLanguage = () => {
    document.cookie = `lang=${other}; path=/; max-age=31536000; samesite=lax`;
  };

  const isActive = (linkPath: string) => path === linkPath || path.startsWith(`${linkPath}/`);

  const languageSwitch = (className: string) => (
    <a
      href={otherHref}
      hrefLang={other}
      lang={other}
      aria-label={labels.otherLanguageLabel}
      onClick={rememberLanguage}
      className={`${className} ${FOCUS}`}
    >
      {labels.otherLanguage}
    </a>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border glass-nav">
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link
          href={localePath(lang, "/")}
          className="text-lg font-black tracking-[0.2em] text-fg hover:text-signal transition-colors duration-[80ms] ease-linear"
          style={{ fontFamily: "var(--font-cinzel), serif" }}
          onClick={() => setOpen(false)}
        >
          OBELISK
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.path}
              href={localePath(lang, link.path)}
              className={`font-mono text-xs tracking-widest uppercase transition-colors duration-[80ms] ease-linear ${FOCUS} ${
                isActive(link.path)
                  ? "text-fg underline decoration-rosa decoration-2 underline-offset-8"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {languageSwitch(
            "border border-border-strong px-3 py-1 font-mono text-xs tracking-widest uppercase text-fg-muted hover:text-fg hover:border-fg-subtle transition-colors duration-[80ms] ease-linear"
          )}
        </nav>

        {/* Mobile hamburger */}
        <button
          className={`md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 ${FOCUS}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? labels.closeMenu : labels.openMenu}
          aria-expanded={open}
        >
          <span
            className={`block h-[2px] w-5 bg-fg transition-all duration-[80ms] ease-linear ${
              open ? "rotate-45 translate-y-[5px]" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-5 bg-fg transition-all duration-[80ms] ease-linear ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-5 bg-fg transition-all duration-[80ms] ease-linear ${
              open ? "-rotate-45 -translate-y-[5px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden border-t border-border bg-surface">
          <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col gap-5">
            {links.map((link) => (
              <Link
                key={link.path}
                href={localePath(lang, link.path)}
                onClick={() => setOpen(false)}
                className={`font-mono text-sm tracking-widest uppercase transition-colors duration-[80ms] ease-linear ${
                  isActive(link.path)
                    ? "text-fg underline decoration-rosa decoration-2 underline-offset-8"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {languageSwitch(
              "self-start border border-border-strong px-3 py-1 font-mono text-sm tracking-widest uppercase text-fg-muted hover:text-fg transition-colors duration-[80ms] ease-linear"
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
