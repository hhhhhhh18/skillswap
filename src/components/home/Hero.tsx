import { ArrowRight, Check, CircleCheck, Info, Repeat2 } from "lucide-react";
import { SampleProfileCard } from "@/components/exchange/SampleProfileCard";
import { HERO_EXCHANGE_SAMPLE } from "@/data/exchange-samples";
import { buttonStyles } from "@/lib/button-styles";

const heroHighlights = [
  "Free to join",
  "No subscriptions",
  "Built on reciprocity",
] as const;

export function Hero() {
  const [studentA, studentB] = HERO_EXCHANGE_SAMPLE;

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 -z-10 opacity-55 [mask-image:linear-gradient(to_bottom,black,transparent_82%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -left-32 -z-10 h-80 w-80 rounded-full bg-lavender blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8rem] bottom-0 -z-10 h-96 w-96 rounded-full bg-[#ffe9db] blur-3xl"
      />

      <div className="shell relative grid items-center gap-10 pt-10 pb-12 sm:pt-16 sm:pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pt-20 lg:pb-24 xl:pt-24">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand/12 bg-paper/85 px-3.5 py-2 text-[0.68rem] font-extrabold tracking-[0.13em] text-brand uppercase shadow-[0_1px_0_white_inset] backdrop-blur">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-violet opacity-35" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-violet" />
            </span>
            Peer-to-peer learning for students
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-[2.55rem] leading-[1.03] font-semibold tracking-[-0.045em] text-balance text-ink min-[380px]:text-[2.9rem] sm:text-[3.65rem] lg:text-[4.05rem] xl:text-[4.45rem]"
          >
            Your Skills Have Value.{" "}
            <span className="mt-1 block">
              <span className="relative inline-block whitespace-nowrap text-brand">
                Share Them
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 18"
                  preserveAspectRatio="none"
                  className="marker-sketch"
                >
                  <path
                    d="M4 11.5C46 4.5 108 3.5 170 7.2c28 1.7 56 4.3 86 5.8"
                    fill="none"
                    stroke="#D8EC55"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8 14.2c58-5.1 150-6.2 244.5 1.7"
                    fill="none"
                    stroke="#342B86"
                    strokeOpacity="0.28"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              With The World.
            </span>
          </h1>

          <p className="mt-6 max-w-[37rem] text-[1.05rem] leading-[1.75] text-ink-muted sm:text-lg">
            Learn something new, teach what you know, and connect with students who
            believe in growing together.
          </p>

          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">
            <a
              href="#skills"
              className={buttonStyles({
                size: "lg",
                className: "w-full min-[420px]:w-auto",
              })}
            >
              Explore Skills
              <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
            <a
              href="#join"
              className={buttonStyles({
                variant: "secondary",
                size: "lg",
                className: "w-full min-[420px]:w-auto",
              })}
            >
              Share Your Skills
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 text-[0.82rem] font-semibold text-ink-muted">
            {heroHighlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2">
                <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#e9f3d5] text-[#3e5f1f]">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div
          role="group"
          aria-label="Illustration of two sample student profiles with complementary skills"
          className="relative mx-auto h-[35.5rem] w-full max-w-[33rem] animate-rise [animation-delay:120ms] max-[379px]:h-[36.25rem] sm:h-[36rem] lg:mx-0 lg:justify-self-end"
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-4 top-14 bottom-8 rotate-[2.5deg] rounded-[2.75rem] border border-brand/10 bg-lavender sm:inset-x-6"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-9 top-9 bottom-12 -rotate-[2deg] rounded-[2.75rem] border border-ink/6 bg-paper/55"
          />
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 h-[19rem] w-[19rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand/20 sm:h-[23rem] sm:w-[23rem]"
          />

          <div className="absolute top-0 right-0 z-30 inline-flex items-center gap-1.5 rounded-full border border-ink/8 bg-lime px-3 py-1.5 text-[0.7rem] font-extrabold text-ink shadow-[0_10px_24px_-14px_rgba(30,26,51,0.5)]">
            <CircleCheck className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
            Complementary match
          </div>

          <SampleProfileCard
            profile={studentA}
            accent="violet"
            className="absolute top-[4.25rem] left-0 z-10 w-[79%] max-w-[19rem] -rotate-[2.5deg] animate-float-slow sm:left-1"
          />

          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 z-20 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[5px] border-canvas bg-brand text-white shadow-button sm:h-14 sm:w-14"
          >
            <Repeat2 className="h-5 w-5 sm:h-5.5 sm:w-5.5" strokeWidth={2.4} />
          </div>

          <SampleProfileCard
            profile={studentB}
            accent="peach"
            className="absolute right-0 bottom-9 z-10 w-[79%] max-w-[19rem] rotate-[2.25deg] animate-float-slower sm:right-1"
          />

          <p className="absolute bottom-0 left-1/2 z-20 flex w-max max-w-full -translate-x-1/2 items-center justify-center gap-1.5 text-center text-[0.7rem] font-semibold text-ink-muted">
            <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Illustrative sample profiles — not real users
          </p>
        </div>
      </div>
    </section>
  );
}
