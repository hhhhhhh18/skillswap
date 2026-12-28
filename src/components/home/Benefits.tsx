import {
  BookOpen,
  Layers,
  Lightbulb,
  MessageCircle,
  Target,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Benefit {
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
}

const benefits: readonly Benefit[] = [
  {
    title: "Teach what you know",
    description:
      "Reading notes back is easy. Explaining an idea clearly makes your own understanding sharper.",
    icon: Lightbulb,
  },
  {
    title: "Learn without expensive courses",
    description:
      "Trade the knowledge you already have for guidance on the next skill you want to build.",
    icon: BookOpen,
  },
  {
    title: "Improve practical skills",
    description:
      "Work through small exercises, real examples, and feedback instead of collecting unfinished bookmarks.",
    icon: Target,
  },
  {
    title: "Build connections",
    description:
      "Meet students outside your usual circle who share your curiosity and want to see you improve.",
    icon: Users,
  },
  {
    title: "Strengthen your portfolio",
    description:
      "Turn what you teach and build into projects, explanations, and proof that you can communicate your craft.",
    icon: Layers,
  },
  {
    title: "Practise communication",
    description:
      "Break down complex topics, ask better questions, and give feedback that helps someone else grow.",
    icon: MessageCircle,
  },
];

export function Benefits() {
  return (
    <section aria-labelledby="benefits-heading" className="section-pad bg-paper">
      <div className="shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 xl:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden="true" />
            Why SkillSwap
          </p>
          <h2
            id="benefits-heading"
            className="mt-4 font-display text-[2.15rem] leading-[1.08] font-semibold tracking-[-0.035em] text-balance text-ink sm:text-[2.75rem] lg:text-[3.05rem]"
          >
            Learning works better as a two-way street.
          </h2>
          <p className="mt-5 max-w-lg text-[1rem] leading-relaxed text-ink-muted">
            When you teach a skill, you see it from the outside. When you learn one, you
            get to ask the questions you were afraid to ask in class.
          </p>

          <figure className="relative mt-8 overflow-hidden rounded-[1.75rem] bg-brand p-6 text-white shadow-lift sm:p-7">
            <div
              aria-hidden="true"
              className="dot-grid-light pointer-events-none absolute inset-0 opacity-30"
            />
            <span
              aria-hidden="true"
              className="absolute -top-5 right-5 font-display text-[7rem] leading-none text-lime/15"
            >
              “
            </span>
            <blockquote className="relative">
              <p className="font-display text-[1.55rem] leading-[1.25] font-medium tracking-[-0.02em] text-balance sm:text-[1.75rem]">
                Nobody has to know everything. Someone just has to know the next step.
              </p>
            </blockquote>
            <figcaption className="relative mt-5 flex items-center gap-2 text-[0.72rem] font-extrabold tracking-[0.13em] text-lime uppercase">
              <span className="h-px w-6 bg-lime/70" aria-hidden="true" />
              The idea behind SkillSwap
            </figcaption>
          </figure>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <li
                key={benefit.title}
                className="group bg-paper p-6 transition-colors hover:bg-white sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-canvas text-brand transition-colors group-hover:bg-lavender">
                    <Icon className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-medium text-ink-muted/55">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-[1.05rem] font-extrabold tracking-[-0.015em] text-ink">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-muted">
                  {benefit.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
