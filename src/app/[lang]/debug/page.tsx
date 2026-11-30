"use client";

import Button from "@/components/Button";
import Badge from "@/components/Badge";
import Card from "@/components/Card";
import GlassCard from "@/components/GlassCard";
import { Input, Textarea } from "@/components/Input";
import Text from "@/components/Text";
import Avatar from "@/components/Avatar";
import SectionHeading from "@/components/SectionHeading";
import MarqueeBand from "@/components/MarqueeBand";

export default function DebugPage() {
  return (
    <div className="min-h-screen mesh-hero text-fg">
      {/* Header */}
      <div className="mx-auto max-w-6xl space-y-12 px-6 py-16">
        <header className="space-y-5">
          <div className="inline-flex items-center gap-3 border border-border rounded-full px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-signal animate-pulse" />
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-fg-muted">
              Component specimen
            </span>
          </div>
          <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight text-fg sm:text-6xl lg:text-7xl">
            Debug.
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-fg-muted">
            Every shared component in one place. If it looks right here, it
            looks right everywhere.
          </p>
        </header>

        {/* ── Buttons ── */}
        <GlassCard intensity="md" className="space-y-6 p-8">
          <Text variant="heading-lg">Buttons</Text>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="glass">Glass</Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="primary" size="sm">
              Small
            </Button>
            <Button variant="primary" size="md">
              Medium
            </Button>
            <Button variant="primary" size="lg">
              Large
            </Button>
          </div>
        </GlassCard>

        {/* ── Badges ── */}
        <Card shadow="brick-md" padding="lg" className="space-y-5">
          <Text variant="heading-lg">Badges</Text>
          <div className="flex flex-wrap gap-3">
            <Badge variant="signal">Signal</Badge>
            <Badge variant="rosa">Rosa</Badge>
            <Badge variant="muted">Muted</Badge>
            <Badge variant="glass">Glass</Badge>
          </div>
        </Card>

        {/* ── Forms ── */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card shadow="brick-md" padding="lg" className="space-y-5">
            <Text variant="heading-md">Forms — Solid</Text>
            <Input label="Email" placeholder="you@company.com" hint="We'll send the invoice here." />
            <Input label="Name" placeholder="Your name" />
            <Input label="Budget" placeholder="$10,000" error="Required field." />
            <Textarea label="Message" placeholder="Tell us about your project..." rows={4} />
          </Card>

          <GlassCard intensity="md" className="space-y-5 p-8">
            <Text variant="heading-md">Forms — Glass</Text>
            <Input label="Search" placeholder="What are you looking for?" glass hint="Glass variant for overlays." />
            <Input label="Code" placeholder="OBELISK-2026" glass />
            <Textarea label="Notes" placeholder="Anything else..." rows={4} glass />
          </GlassCard>
        </div>

        {/* ── Cards ── */}
        <section className="space-y-5">
          <Text variant="heading-lg">Cards</Text>
          <div className="grid gap-6 md:grid-cols-3">
            <Card variant="default" shadow="brick-sm" padding="md">
              <Text variant="heading-sm" className="mb-2">
                Default / brick-sm
              </Text>
              <Text variant="body-sm" className="text-fg-muted">
                Standard surface with small brick shadow.
              </Text>
            </Card>
            <Card variant="bordered" shadow="brick-md" padding="md" interactive className="group">
              <Text variant="heading-sm" className="mb-2">
                Bordered / interactive
              </Text>
              <Text variant="body-sm" className="text-fg-muted">
                Hover for lift effect, click for press-in.
              </Text>
            </Card>
            <Card variant="default" shadow="brick-lg" padding="lg">
              <Text variant="heading-sm" className="mb-2">
                Default / brick-lg
              </Text>
              <Text variant="body-sm" className="text-fg-muted">
                Large shadow for hero-level emphasis.
              </Text>
            </Card>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <GlassCard intensity="sm" className="p-8">
              <Text variant="heading-sm" className="mb-2">
                GlassCard — sm blur
              </Text>
              <Text variant="body-sm" className="text-fg-muted">
                Subtle frosted surface.
              </Text>
            </GlassCard>
            <GlassCard intensity="lg" className="p-8">
              <Text variant="heading-sm" className="mb-2">
                GlassCard — lg blur
              </Text>
              <Text variant="body-sm" className="text-fg-muted">
                Heavy frosted glass with top edge highlight.
              </Text>
            </GlassCard>
          </div>
        </section>

        {/* ── Avatars ── */}
        <Card shadow="brick-md" padding="lg" className="space-y-5">
          <Text variant="heading-lg">Avatars</Text>
          <div className="flex items-center gap-4">
            <Avatar initials="XS" size="xs" />
            <Avatar initials="SM" size="sm" />
            <Avatar initials="MD" size="md" />
            <Avatar initials="LG" size="lg" />
            <Avatar initials="XL" size="xl" />
          </div>
          <div className="flex items-center gap-4">
            <Avatar initials="OB" size="lg" />
            <div>
              <Text variant="heading-sm">Obelisk Software</Text>
              <Text variant="body-sm" className="text-fg-muted">
                Founder &amp; Lead Engineer
              </Text>
            </div>
          </div>
        </Card>

        {/* ── Typography ── */}
        <Card shadow="brick-md" padding="lg" className="space-y-4">
          <Text variant="heading-lg">Typography</Text>
          <div className="space-y-3 border-t border-border pt-5">
            <Text variant="display-lg">Display Large</Text>
            <Text variant="display-md">Display Medium</Text>
            <Text variant="display-sm">Display Small</Text>
            <Text variant="heading-lg">Heading Large</Text>
            <Text variant="heading-md">Heading Medium</Text>
            <Text variant="heading-sm">Heading Small</Text>
            <Text variant="body-lg" className="text-fg-muted">
              Body Large — End-to-end product development and AI-native capabilities.
            </Text>
            <Text variant="body-md" className="text-fg-muted">
              Body Medium — Senior engineers, product thinking, and AI built into everything.
            </Text>
            <Text variant="body-sm" className="text-fg-muted">
              Body Small — We build software that stands.
            </Text>
            <Text variant="overline" className="text-signal">
              Overline
            </Text>
            <Text variant="label" className="text-fg-muted">
              Label text
            </Text>
            <Text variant="mono-md" className="text-signal">
              $2,500/mo · TCK-0412-0091
            </Text>
            <Text variant="mono-sm" className="text-fg-muted">
              Mono small · tracking · uppercase
            </Text>
            <Text variant="caption" className="text-fg-subtle">
              Caption for help text and microcopy.
            </Text>
          </div>
        </Card>

        {/* ── SectionHeading ── */}
        <section className="space-y-8">
          <Text variant="heading-lg">Section Headings</Text>
          <div className="border border-border p-8 space-y-12">
            <SectionHeading
              kicker="What we do"
              title="Full-stack product work"
              subtitle="From zero to production and everything in between."
            />
            <SectionHeading kicker="Principles" title="How we think" />
          </div>
        </section>

        {/* ── Colors ── */}
        <Card shadow="brick-md" padding="lg" className="space-y-5">
          <Text variant="heading-lg">Color Tokens</Text>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <div className="h-16 rounded bg-signal" />
              <Text variant="mono-sm" className="text-fg-muted">signal</Text>
            </div>
            <div className="space-y-2">
              <div className="h-16 rounded bg-signal-hover" />
              <Text variant="mono-sm" className="text-fg-muted">signal-hover</Text>
            </div>
            <div className="space-y-2">
              <div className="h-16 rounded bg-rosa" />
              <Text variant="mono-sm" className="text-fg-muted">rosa</Text>
            </div>
            <div className="space-y-2">
              <div className="h-16 rounded bg-rosa-hover" />
              <Text variant="mono-sm" className="text-fg-muted">rosa-hover</Text>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="space-y-2">
              <div className="h-12 rounded bg-bg border border-border" />
              <Text variant="mono-sm" className="text-fg-muted">bg</Text>
            </div>
            <div className="space-y-2">
              <div className="h-12 rounded bg-surface border border-border" />
              <Text variant="mono-sm" className="text-fg-muted">surface</Text>
            </div>
            <div className="space-y-2">
              <div className="h-12 rounded bg-surface-raised border border-border" />
              <Text variant="mono-sm" className="text-fg-muted">surface-raised</Text>
            </div>
            <div className="space-y-2">
              <div className="h-12 rounded bg-fg" />
              <Text variant="mono-sm" className="text-fg-muted">fg</Text>
            </div>
            <div className="space-y-2">
              <div className="h-12 rounded bg-fg-muted" />
              <Text variant="mono-sm" className="text-fg-muted">fg-muted</Text>
            </div>
          </div>
        </Card>
      </div>

      {/* ── Marquee (full-width) ── */}
      <MarqueeBand
        items={["Product", "AI", "Scale", "Ship", "Build", "Iterate", "Deploy"]}
      />

      {/* Spacer */}
      <div className="h-24" />
    </div>
  );
}
