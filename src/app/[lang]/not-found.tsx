"use client";

import { usePathname } from "next/navigation";
import Button from "@/components/Button";
import { en } from "@/i18n/en";
import { es } from "@/i18n/es";

/** A not-found page gets no route params, so the language comes from the address. */
export default function NotFound() {
  const spanish = usePathname().startsWith("/es");
  const t = (spanish ? es : en).notFound;

  return (
    <section className="mesh-hero flex flex-1 items-center">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-6 py-24">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">404</span>
        <h1 className="max-w-2xl font-display text-5xl font-bold tracking-tight text-fg sm:text-6xl">{t.title}</h1>
        <p className="max-w-md text-lg text-fg-muted">{t.body}</p>
        <Button href={spanish ? "/es" : "/"} variant="primary" size="lg">
          {t.back}
        </Button>
      </div>
    </section>
  );
}
