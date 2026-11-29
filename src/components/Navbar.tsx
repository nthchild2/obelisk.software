"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border glass-nav">
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link
          href="/"
          className="text-lg font-black tracking-[0.2em] text-fg hover:text-signal transition-colors duration-[80ms] ease-linear"
          style={{ fontFamily: "var(--font-cinzel), serif" }}
          onClick={() => setOpen(false)}
        >
          OBELISK
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`font-mono text-xs tracking-widest uppercase transition-colors duration-[80ms] ease-linear focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm ${
                pathname === href
                  ? "text-fg underline decoration-rosa decoration-2 underline-offset-8"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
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
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`font-mono text-sm tracking-widest uppercase transition-colors duration-[80ms] ease-linear ${
                  pathname === href
                    ? "text-fg underline decoration-rosa decoration-2 underline-offset-8"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
