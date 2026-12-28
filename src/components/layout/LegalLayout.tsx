import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface LegalLayoutProps {
  readonly title: string;
  readonly summary: string;
  readonly lastUpdated: string;
  readonly children: ReactNode;
}

interface LegalSectionProps {
  readonly id: string;
  readonly title: string;
  readonly children: ReactNode;
}

export function LegalSection({ id, title, children }: LegalSectionProps) {
  return (
    <section aria-labelledby={id}>
      <h2
        id={id}
        className="font-display text-[1.55rem] leading-tight font-semibold tracking-[-0.02em] text-ink"
      >
        {title}
      </h2>
      <div className="mt-3 space-y-3.5 text-[0.94rem] leading-[1.75] text-ink-muted">
        {children}
      </div>
    </section>
  );
}

export function LegalLayout({
  title,
  summary,
  lastUpdated,
  children,
}: LegalLayoutProps) {
  return (
    <div className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 -z-10 opacity-45 [mask-image:linear-gradient(to_bottom,black,transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -right-24 -z-10 h-80 w-80 rounded-full bg-lavender blur-3xl"
      />

      <div className="shell pt-10 pb-20 sm:pt-14 lg:pb-24">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full text-sm font-bold text-brand transition-colors hover:text-violet"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>

          <p className="eyebrow mt-9 text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden="true" />
            SkillSwap / Legal
          </p>
          <h1 className="mt-4 font-display text-[2.5rem] leading-[1.04] font-semibold tracking-[-0.04em] text-balance text-ink sm:text-[3.25rem] lg:text-[3.75rem]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-[1.03rem] leading-relaxed text-ink-muted">
            {summary}
          </p>
          <p className="mt-5 inline-flex rounded-full border border-line bg-paper px-3.5 py-1.5 text-[0.72rem] font-bold text-ink-muted">
            Last updated: {lastUpdated}
          </p>

          <div className="mt-9 rounded-[2rem] border border-line/90 bg-paper p-6 shadow-card sm:p-9 lg:p-11">
            <div className="space-y-9">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
