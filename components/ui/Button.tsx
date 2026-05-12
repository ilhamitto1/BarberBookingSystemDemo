import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-amber-600 text-stone-950 font-semibold shadow-lg shadow-amber-900/20 hover:bg-amber-500 focus-visible:outline-amber-500/80 active:bg-amber-600",
  secondary:
    "border border-stone-600 bg-stone-900/60 text-stone-100 hover:border-stone-500 hover:bg-stone-800 focus-visible:outline-stone-500/60 active:bg-stone-900/80",
  ghost:
    "text-stone-300 hover:text-white hover:bg-stone-800/80 focus-visible:outline-stone-500/60 active:bg-stone-800",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 py-2.5 text-sm leading-snug rounded-xl",
  lg: "min-h-12 px-6 py-3.5 text-base leading-snug rounded-2xl",
};

type Base = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

export function buttonClass(
  variant: Variant = "primary",
  size: Size = "md",
  className = "",
): string {
  return [
    "inline-flex items-center justify-center gap-2 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none",
    variants[variant],
    sizes[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}: Base & ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={buttonClass(variant, size, className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: Base & ComponentProps<typeof Link>) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}
