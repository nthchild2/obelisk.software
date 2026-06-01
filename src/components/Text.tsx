/**
 * Text — polymorphic typography component.
 * Adapted from Boletify's text system for Obelisk's type scale.
 */

import * as React from "react";

export type TextVariant =
  | "display-lg"
  | "display-md"
  | "display-sm"
  | "heading-lg"
  | "heading-md"
  | "heading-sm"
  | "body-lg"
  | "body-md"
  | "body-sm"
  | "label"
  | "caption"
  | "overline"
  | "mono-md"
  | "mono-sm";

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  as?: keyof React.JSX.IntrinsicElements;
  variant?: TextVariant;
}

function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

const variantStyles: Record<TextVariant, string> = {
  "display-lg":
    "font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl",
  "display-md":
    "font-display text-4xl font-bold leading-[1] tracking-tight sm:text-5xl",
  "display-sm":
    "font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl",
  "heading-lg": "font-display text-2xl font-bold leading-[1.15] tracking-tight",
  "heading-md": "font-display text-xl font-bold leading-[1.25]",
  "heading-sm": "font-display text-lg font-semibold leading-[1.33]",
  "body-lg": "font-sans text-lg leading-relaxed",
  "body-md": "font-sans text-base leading-relaxed",
  "body-sm": "font-sans text-sm leading-relaxed",
  label:
    "font-mono text-xs uppercase tracking-[0.08em] font-semibold",
  caption: "font-sans text-xs tracking-wide",
  overline:
    "font-mono text-xs uppercase tracking-[0.25em] font-bold",
  "mono-md": "font-mono text-base",
  "mono-sm": "font-mono text-xs uppercase tracking-[0.08em]",
};

const tagMap: Partial<
  Record<TextVariant, keyof React.JSX.IntrinsicElements>
> = {
  "display-lg": "h1",
  "display-md": "h1",
  "display-sm": "h2",
  "heading-lg": "h2",
  "heading-md": "h3",
  "heading-sm": "h4",
  "body-lg": "p",
  "body-md": "p",
  "body-sm": "p",
  caption: "p",
};

export default function Text({
  as,
  variant = "body-md",
  className,
  children,
  ...props
}: TextProps) {
  const Component = (as ?? tagMap[variant] ?? "span") as React.ElementType;
  return (
    <Component
      className={cn("text-fg", variantStyles[variant], className)}
      {...props}
    >
      {children}
    </Component>
  );
}
