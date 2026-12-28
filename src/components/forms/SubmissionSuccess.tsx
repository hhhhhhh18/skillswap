"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, CircleCheckBig, Info, Repeat2, RotateCcw } from "lucide-react";
import { buttonStyles } from "@/lib/button-styles";
import type { SubmissionReceipt } from "@/types";

interface SubmissionSuccessProps {
  readonly receipt: SubmissionReceipt;
  readonly fullName: string;
  readonly onReset: () => void;
}

export function SubmissionSuccess({
  receipt,
  fullName,
  onReset,
}: SubmissionSuccessProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstName = fullName.trim().split(/\s+/)[0] || "there";

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="submission-success"
      className="animate-rise"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e9f3d5] text-[#3e5f1f]">
        <CircleCheckBig className="h-7 w-7" strokeWidth={2.2} aria-hidden="true" />
      </span>

      <p className="eyebrow mt-6 text-brand">Response confirmed</p>
      <h3
        ref={headingRef}
        id="submission-success-heading"
        tabIndex={-1}
        className="mt-2.5 font-display text-[2.05rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-ink outline-none sm:text-[2.45rem]"
      >
        You&apos;re officially part of SkillSwap!
      </h3>
      <p className="mt-3.5 text-[1rem] leading-relaxed text-ink-muted">
        Thanks, {firstName}. Your skills have been submitted successfully. Keep learning
        and sharing!
      </p>

      <div className="mt-7 rounded-2xl border border-line bg-canvas/85 p-4 sm:p-5">
        <p className="text-[0.65rem] font-extrabold tracking-[0.13em] text-ink-muted uppercase">
          Your swap snapshot
        </p>
        <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1 rounded-xl border border-line/80 bg-white p-3.5">
            <p className="text-[0.62rem] font-extrabold tracking-[0.1em] text-ink-muted uppercase">
              Can teach
            </p>
            <p className="mt-1 truncate text-[0.95rem] font-extrabold text-ink">
              {receipt.teachSkill}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="mx-auto flex h-9 w-9 shrink-0 rotate-90 items-center justify-center rounded-full bg-brand text-lime sm:rotate-0"
          >
            <Repeat2 className="h-4 w-4" strokeWidth={2.4} />
          </span>
          <div className="min-w-0 flex-1 rounded-xl border border-line/80 bg-white p-3.5">
            <p className="text-[0.62rem] font-extrabold tracking-[0.1em] text-ink-muted uppercase">
              Wants to learn
            </p>
            <p className="mt-1 truncate text-[0.95rem] font-extrabold text-ink">
              {receipt.learnSkill}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#edd9ad] bg-[#fff8e8] p-4 text-[0.82rem] leading-relaxed text-[#5f4a1c]">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <p>
          <strong className="font-extrabold text-ink">Demo note:</strong> this
          confirmation happened in your browser only. Nothing was sent or saved, and no
          other student can see this response yet.
        </p>
      </div>

      <div className="mt-7 flex flex-col gap-3 min-[440px]:flex-row">
        <button
          type="button"
          onClick={onReset}
          className={buttonStyles({
            size: "md",
            className: "w-full min-[440px]:w-auto",
          })}
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Submit another response
        </button>
        <a
          href="#skills"
          className={buttonStyles({
            variant: "secondary",
            size: "md",
            className: "w-full min-[440px]:w-auto",
          })}
        >
          Explore skills
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <p className="mt-5 text-[0.72rem] leading-relaxed text-ink-muted">
        Demo reference: <span className="font-mono">{receipt.id.slice(0, 16)}…</span> —
        this reference exists only in this browser tab and is not saved.
      </p>
    </div>
  );
}
