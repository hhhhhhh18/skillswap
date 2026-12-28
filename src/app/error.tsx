"use client";

import Link from "next/link";
import { AlertCircle, Home, RotateCcw } from "lucide-react";
import { buttonStyles } from "@/lib/button-styles";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
      />
      <div className="shell flex min-h-[62vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#fdf1f1] text-danger">
          <AlertCircle className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="eyebrow mt-6 text-brand">Something went off-script</p>
        <h1 className="mt-3 max-w-2xl font-display text-[2.3rem] leading-[1.06] font-semibold tracking-[-0.035em] text-balance text-ink sm:text-[3rem]">
          That page hit an unexpected error.
        </h1>
        <p className="mt-4 max-w-lg text-[1rem] leading-relaxed text-ink-muted">
          No data was submitted or stored. Try loading the page again, or head back home
          and pick up where you left off.
        </p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 min-[440px]:w-auto min-[440px]:flex-row">
          <button
            type="button"
            onClick={reset}
            className={buttonStyles({
              size: "lg",
              className: "w-full min-[440px]:w-auto",
            })}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try again
          </button>
          <Link
            href="/"
            className={buttonStyles({
              variant: "secondary",
              size: "lg",
              className: "w-full min-[440px]:w-auto",
            })}
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
