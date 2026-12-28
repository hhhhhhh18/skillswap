import { cn } from "@/lib/utils";

const FIELD_BASE_CLASSES =
  "w-full rounded-2xl border bg-white px-4 text-[0.95rem] font-semibold text-ink shadow-[inset_0_1px_2px_rgba(30,26,51,0.04)] transition duration-200 placeholder:font-medium placeholder:text-ink-muted/55 focus:border-brand/50 focus:ring-4 focus:ring-brand/10";

export const fieldLabelClassName =
  "text-[0.82rem] font-extrabold tracking-[-0.005em] text-ink";

export function inputClassName(hasError: boolean, className?: string): string {
  return cn(
    FIELD_BASE_CLASSES,
    "h-13",
    hasError
      ? "border-danger/55 bg-[#fffafa] focus:border-danger/60 focus:ring-danger/10"
      : "border-line hover:border-brand/25",
    className,
  );
}

export function textareaClassName(hasError: boolean, className?: string): string {
  return cn(
    FIELD_BASE_CLASSES,
    "min-h-[7rem] resize-y py-3.5 leading-relaxed",
    hasError
      ? "border-danger/55 bg-[#fffafa] focus:border-danger/60 focus:ring-danger/10"
      : "border-line hover:border-brand/25",
    className,
  );
}
