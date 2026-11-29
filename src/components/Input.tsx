import * as React from "react";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  error?: string;
  hint?: string;
  glass?: boolean;
  containerClassName?: string;
}

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  glass?: boolean;
  containerClassName?: string;
}

function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

const labelClass =
  "mb-2 block font-mono text-xs tracking-widest uppercase text-fg-muted";

const baseInputClass =
  "h-12 w-full border px-4 font-sans text-sm text-fg placeholder:text-fg-subtle transition-colors duration-[80ms] ease-linear focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal";

const solidClass = "border-border bg-surface";
const glassClass =
  "border-white/[0.06] bg-white/[0.03] backdrop-blur-[12px] shadow-[0_1px_2px_rgba(0,0,0,0.1)]";

export function Input({
  label,
  error,
  hint,
  glass = false,
  containerClassName,
  className,
  id,
  ...props
}: InputProps) {
  return (
    <div className={containerClassName}>
      {label ? (
        <label htmlFor={id} className={labelClass}>
          {label}
        </label>
      ) : null}
      <input
        id={id}
        className={cn(
          baseInputClass,
          glass ? glassClass : solidClass,
          error && "border-rosa",
          className,
        )}
        {...props}
      />
      {error || hint ? (
        <p
          className={cn(
            "mt-2 text-xs",
            error ? "text-rosa" : "text-fg-subtle",
          )}
        >
          {error ?? hint}
        </p>
      ) : null}
    </div>
  );
}

export function Textarea({
  label,
  error,
  hint,
  glass = false,
  containerClassName,
  className,
  id,
  ...props
}: TextareaProps) {
  return (
    <div className={containerClassName}>
      {label ? (
        <label htmlFor={id} className={labelClass}>
          {label}
        </label>
      ) : null}
      <textarea
        id={id}
        className={cn(
          "w-full border px-4 py-3 font-sans text-sm text-fg placeholder:text-fg-subtle transition-colors duration-[80ms] ease-linear focus:border-signal focus:outline-none focus:ring-1 focus:ring-signal resize-none",
          glass ? glassClass : solidClass,
          error && "border-rosa",
          className,
        )}
        {...props}
      />
      {error || hint ? (
        <p
          className={cn(
            "mt-2 text-xs",
            error ? "text-rosa" : "text-fg-subtle",
          )}
        >
          {error ?? hint}
        </p>
      ) : null}
    </div>
  );
}
