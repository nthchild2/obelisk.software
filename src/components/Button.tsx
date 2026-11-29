import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost" | "glass";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
}

export default function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  children,
  type = "button",
  disabled = false,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-lg font-semibold tracking-wide uppercase transition-all duration-[80ms] ease-linear focus:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-bg active:translate-x-[6px] active:translate-y-[6px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed disabled:active:translate-x-0 disabled:active:translate-y-0";

  const sizes: Record<ButtonSize, string> = {
    sm: "px-5 py-2 text-xs",
    md: "px-8 py-3.5 text-sm",
    lg: "px-10 py-4 text-base",
  };

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-signal text-on-signal font-bold border-[1.5px] border-black shadow-brick-md hover:bg-signal-hover hover:shadow-glow-signal",
    secondary:
      "bg-surface-raised text-fg border-[1.5px] border-border-strong shadow-brick-sm hover:border-signal hover:text-signal",
    ghost:
      "text-fg-muted border border-border hover:text-fg hover:border-fg-subtle",
    glass:
      "glass text-fg hover:text-signal",
  };

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
