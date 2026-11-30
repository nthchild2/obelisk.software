import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="mesh-hero flex flex-1 items-center">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-6 py-24">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-fg-muted">404</span>
        <h1 className="max-w-2xl font-display text-5xl font-bold tracking-tight text-fg sm:text-6xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="max-w-md text-lg text-fg-muted">
          It may have moved, or the link may be wrong.
        </p>
        <Button href="/" variant="primary" size="lg">
          Back to the start
        </Button>
      </div>
    </section>
  );
}
