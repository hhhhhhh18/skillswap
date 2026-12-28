import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "lime" | "ghost" | "light";
export type ButtonSize = "sm" | "md" | "lg";

const BASE_CLASSES =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-bold tracking-[-0.01em] transition duration-200 ease-out focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-violet disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white shadow-button hover:-translate-y-0.5 hover:bg-brand-deep active:translate-y-0",
  secondary:
    "border border-ink/15 bg-paper text-ink hover:-translate-y-0.5 hover:border-brand/35 hover:bg-white active:translate-y-0",
  lime: "bg-lime text-ink hover:-translate-y-0.5 hover:bg-[#d4ea5e] active:translate-y-0",
  ghost: "text-ink hover:bg-brand/6",
  light:
    "border border-white/25 bg-white/5 text-white hover:-translate-y-0.5 hover:bg-white/12 active:translate-y-0 focus-visible:outline-lime",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-10 px-4.5 text-sm",
  md: "h-12 px-5.5 text-[0.9375rem]",
  lg: "h-13 px-6.5 text-base",
};

export function buttonStyles(
  options: {
    readonly variant?: ButtonVariant;
    readonly size?: ButtonSize;
    readonly className?: string;
  } = {},
): string {
  const { variant = "primary", size = "md", className } = options;
  return cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className);
}
