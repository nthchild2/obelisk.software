/**
 * Avatar — circular image or initials fallback.
 * Adapted from Boletify's avatar component.
 */

import * as React from "react";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface AvatarProps extends React.HTMLAttributes<HTMLElement> {
  src?: string;
  alt?: string;
  initials?: string;
  size?: AvatarSize;
}

function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

const sizeStyles: Record<AvatarSize, string> = {
  xs: "h-6 w-6 text-[10px]",
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-base",
  xl: "h-20 w-20 text-lg",
};

export default function Avatar({
  src,
  alt,
  initials,
  size = "md",
  className,
  ...props
}: AvatarProps) {
  const sizeClass = sizeStyles[size];

  if (src) {
    return (
      <img
        src={src}
        alt={alt ?? initials ?? "avatar"}
        className={cn(
          "rounded-full border border-border-strong bg-surface-raised object-cover",
          sizeClass,
          className,
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-full border border-border-strong bg-surface-raised font-mono font-semibold text-fg-muted",
        sizeClass,
        className,
      )}
      {...props}
    >
      {initials?.slice(0, 2).toUpperCase() || "?"}
    </div>
  );
}
