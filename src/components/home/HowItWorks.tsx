import { ArrowRight, Repeat2, Search, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Step {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly detail: string;
  readonly icon: LucideIcon;
  readonly iconClassName: string;
}

const steps: readonly Step[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Explore skills students can teach, from programming and design to public speaking and spreadsheets.",
    detail: "Search by skill or browse four focused categories.",
    icon: Search,
    iconClassName: "bg-lavender text-brand",
  },
  {
    number: "02",
    title: "Connect",
    description:
      "Find someone whose learning goals complement yours — they want to learn what you can teach.",
    detail: "Look for a two-way fit, not just a one-sided lesson.",
    icon: Users,
    iconClassName: "bg-[#fff1e7] text-[#a4491e]",
  },
  {
    number: "03",
    title: "Exchange",
    description:
      "Share knowledge, practise together, and keep each other accountable as you both level up.",
    detail: "Agree on a simple rhythm that works for both students.",
    icon: Repeat2,
    iconClassName: "bg-[#e8f7f2] text-[#12685b]",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="section-pad"
    >
      <div className="shell">
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden="true" />
              How it works
            </p>
            <h2
              id="how-it-works-heading"
              className="mt-4 font-display text-[2.15rem] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-ink sm:text-[2.75rem] lg:text-[3.1rem]"
            >
              Three steps. One shared exchange.
            </h2>
          </div>
          <p className="max-w-xl text-[1.02rem] leading-relaxed text-ink-muted lg:justify-self-end lg:pb-1.5">
            SkillSwap keeps the process intentionally simple. You bring one skill you
            can share, name one you want to learn, and look for a student whose goals
            mirror yours in the opposite direction.
          </p>
        </div>

        <ol className="relative mt-12 grid gap-5 lg:grid-cols-3 lg:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLastStep = index === steps.length - 1;

            return (
              <li key={step.number} className="relative">
                <article className="group flex h-full flex-col rounded-[1.75rem] border border-line/90 bg-paper p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-brand/20 hover:shadow-lift sm:p-7">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-[2.6rem] leading-none font-medium tracking-[-0.04em] text-brand/22">
                      {step.number}
                    </span>
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${step.iconClassName}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-[1.75rem] leading-none font-semibold tracking-[-0.025em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3.5 text-[0.95rem] leading-relaxed text-ink-muted">
                    {step.description}
                  </p>

                  <div className="mt-auto pt-6">
                    <p className="flex items-start gap-2 border-t border-line/80 pt-4 text-[0.8rem] leading-relaxed font-semibold text-ink/75">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet"
                      />
                      {step.detail}
                    </p>
                  </div>
                </article>

                {!isLastStep ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-12 -right-[1.6rem] z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-line bg-canvas text-brand shadow-sm lg:flex"
                  >
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.7} />
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
