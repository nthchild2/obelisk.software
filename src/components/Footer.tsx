import Link from "next/link";

export default function Footer() {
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

        <nav className="flex items-center gap-8">
          {[
            { href: "/work", label: "Work" },
            { href: "/services", label: "Services" },
            { href: "/about", label: "About" },
            { href: "/contact", label: "Contact" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="font-mono text-xs tracking-widest uppercase text-fg-muted hover:text-signal transition-colors duration-[80ms] ease-linear focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm"
            >
              {label}
            </Link>
          ))}
        </nav>

        <a
          href="mailto:hello@obelisk.software"
          className="font-mono text-xs text-fg-muted hover:text-signal transition-colors duration-[80ms] ease-linear focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm"
        >
          hello@obelisk.software
        </a>
      </div>
    </footer>
  );
}
