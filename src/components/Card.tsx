/**
 * Card — generic container with variant, shadow, and padding props.
 * Adapted from Boletify's brutal-glass card system.
 */

import * as React from "react";

export type CardPadding = "none" | "sm" | "md" | "lg";
export type CardVariant = "default" | "bordered" | "ghost";
export type CardShadow = "none" | "brick-sm" | "brick-md" | "brick-lg";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  shadow?: CardShadow;
  padding?: CardPadding;
  /** Enable brick-shadow hover lift + press-in active effect */
  interactive?: boolean;
}

function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

const variantStyles: Record<CardVariant, string> = {
  default: "bg-surface border border-border",
  bordered: "bg-surface border border-border-strong",
  ghost: "bg-transparent border border-transparent",
};

const shadowStyles: Record<CardShadow, string> = {
  none: "",
  "brick-sm": "shadow-brick-sm",
  "brick-md": "shadow-brick-md",
  "brick-lg": "shadow-brick-lg",
};

const paddingStyles: Record<CardPadding, string> = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export default function Card({
  variant = "default",
  shadow = "brick-md",
  padding = "md",
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "text-fg",
        paddingStyles[padding],
        variantStyles[variant],
        shadowStyles[shadow],
        interactive &&
          "transition-all duration-[80ms] ease-linear hover:shadow-brick-lg hover:-translate-x-[1px] hover:-translate-y-[1px] hover:border-border-strong active:translate-x-[6px] active:translate-y-[6px] active:shadow-none",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
