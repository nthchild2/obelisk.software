import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#2A2E36] bg-[#0A0A0A]">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="text-sm font-black tracking-[0.15em] text-[#E0E4EA]" style={{ fontFamily: "var(--font-cinzel), serif" }}>
            OBELISK
          </span>
          <span className="text-xs text-[#7A8494]">
            &copy; {new Date().getFullYear()} Obelisk Software. All rights reserved.
          </span>
        </div>

        <nav className="flex items-center gap-6">
          <Link
            href="/services"
            className="text-xs tracking-widest uppercase text-[#7A8494] hover:text-[#4B7CF3] transition-colors duration-200"
          >
            Services
          </Link>
          <Link
            href="/about"
            className="text-xs tracking-widest uppercase text-[#7A8494] hover:text-[#4B7CF3] transition-colors duration-200"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-xs tracking-widest uppercase text-[#7A8494] hover:text-[#4B7CF3] transition-colors duration-200"
          >
            Contact
          </Link>
        </nav>

        <a
          href="mailto:hello@obelisk.software"
          className="text-xs text-[#7A8494] hover:text-[#4B7CF3] transition-colors duration-200"
        >
          hello@obelisk.software
        </a>
      </div>
    </footer>
  );
}
