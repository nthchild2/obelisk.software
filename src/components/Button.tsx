import Link from "next/link";

type ButtonVariant = "primary" | "outline";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
}

export default function Button({
  href,
  onClick,
  variant = "primary",
  children,
  type = "button",
  disabled = false,
  className = "",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center px-8 py-3 text-sm font-medium tracking-widest uppercase transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4B7CF3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C1222]";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-[#2EE0C8] text-[#0C1222] font-semibold hover:bg-[#5EEDDE] hover:shadow-[0_0_24px_rgba(46,224,200,0.3)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed",
    outline:
      "border border-[#4B7CF3] text-[#4B7CF3] hover:bg-[#4B7CF3] hover:text-[#0C1222] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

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
