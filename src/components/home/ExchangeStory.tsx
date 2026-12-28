import { ArrowDown, ArrowLeftRight, CircleCheck, Info } from "lucide-react";
import { SampleProfileCard } from "@/components/exchange/SampleProfileCard";
import { EXCHANGE_STORY_SAMPLE } from "@/data/exchange-samples";

export function ExchangeStory() {
  const { left, right } = EXCHANGE_STORY_SAMPLE;

  return (
    <section
      id="exchange-story"
      aria-labelledby="exchange-heading"
      className="relative isolate overflow-hidden bg-[#efecff] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 -z-10 opacity-35 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
      />
      <div className="shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden="true" />A
            sample exchange
          </p>
          <h2
            id="exchange-heading"
            className="mt-4 font-display text-[2.15rem] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-ink sm:text-[2.75rem] lg:text-[3.1rem]"
          >
            Two people. Two skills. One reciprocal swap.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-ink-muted">
            A strong exchange starts when each student has something the other wants to
            learn. Here is what that looks like in practice.
          </p>
        </div>

        <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-white/80 bg-paper/80 p-4 shadow-lift backdrop-blur-sm sm:p-7 lg:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -z-10 hidden h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand/18 lg:block"
          />

          <div className="grid items-center gap-5 lg:grid-cols-[1fr_0.72fr_1fr] lg:gap-4">
            <SampleProfileCard profile={left} variant="detailed" accent="violet" />

            <div className="flex flex-col items-center gap-3 px-2 text-center">
              <div className="flex w-full items-center gap-3 lg:hidden">
                <span className="h-px flex-1 bg-brand/12" aria-hidden="true" />
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lavender text-brand">
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="h-px flex-1 bg-brand/12" aria-hidden="true" />
              </div>

              <div className="hidden w-full flex-col gap-2.5 lg:flex">
                <div className="rounded-2xl border border-brand/10 bg-lavender/75 px-3.5 py-3 text-left">
                  <p className="text-[0.6rem] font-extrabold tracking-[0.12em] text-brand/70 uppercase">
                    {left.name} teaches
                  </p>
                  <p className="mt-0.5 text-[0.82rem] font-extrabold text-ink">
                    {left.teaches}
                  </p>
                  <p className="mt-1 text-[0.68rem] font-semibold text-ink-muted">
                    → {right.name} learns it
                  </p>
                </div>
              </div>

              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-[5px] border-paper bg-brand text-lime shadow-button">
                <ArrowLeftRight
                  className="h-6 w-6"
                  strokeWidth={2.3}
                  aria-hidden="true"
                />
              </div>

              <div className="hidden w-full flex-col gap-2.5 lg:flex">
                <div className="rounded-2xl border border-[#ffd9c4] bg-[#fff2e9]/85 px-3.5 py-3 text-left">
                  <p className="text-[0.6rem] font-extrabold tracking-[0.12em] text-[#92431d]/75 uppercase">
                    {right.name} teaches
                  </p>
                  <p className="mt-0.5 text-[0.82rem] font-extrabold text-ink">
                    {right.teaches}
                  </p>
                  <p className="mt-1 text-[0.68rem] font-semibold text-ink-muted">
                    → {left.name} learns it
                  </p>
                </div>
              </div>

              <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[#e9f3d5] px-3 py-1.5 text-[0.7rem] font-extrabold text-[#3e5f1f]">
                <CircleCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Both goals covered
              </p>
            </div>

            <SampleProfileCard profile={right} variant="detailed" accent="peach" />
          </div>
        </div>

        <p className="mx-auto mt-5 flex max-w-2xl items-start justify-center gap-2 text-center text-[0.78rem] leading-relaxed font-medium text-ink-muted">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Illustrative sample profiles only. These are not real SkillSwap users, and no
          contact details are shown or implied.
        </p>
      </div>
    </section>
  );
}
