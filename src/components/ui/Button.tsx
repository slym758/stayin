import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-ink text-paper border-transparent shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)] hover:-translate-y-px active:translate-y-px",
  secondary:
    "bg-chalk text-ink border-ink hover:-translate-y-px active:translate-y-px",
  ghost: "bg-transparent text-ink border-transparent hover:bg-hover",
};

export function Button({
  variant = "secondary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      type="button"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-5 font-semibold transition-transform disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
