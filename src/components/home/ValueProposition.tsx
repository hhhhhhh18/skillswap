import { BookOpenCheck, HeartHandshake, Repeat2, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ValueItem {
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
  readonly iconClassName: string;
}

const values: readonly ValueItem[] = [
  {
    title: "Student-powered learning",
    description:
      "Real skills, shared by students who remember what it is like to start.",
    icon: Users,
    iconClassName: "bg-lavender text-brand",
  },
  {
    title: "Mutual knowledge exchange",
    description:
      "Everyone teaches something and learns something. No one is only a consumer.",
    icon: Repeat2,
    iconClassName: "bg-[#fff1e7] text-[#a4491e]",
  },
  {
    title: "Community connections",
    description:
      "Meet people across departments who care about the same things you do.",
    icon: HeartHandshake,
    iconClassName: "bg-[#e8f7f2] text-[#12685b]",
  },
  {
    title: "Accessible learning",
    description:
      "Start with curiosity, not a budget. Growth should not depend on expensive courses.",
    icon: BookOpenCheck,
    iconClassName: "bg-[#eff4df] text-[#496120]",
  },
];

export function ValueProposition() {
  return (
    <section aria-label="Why SkillSwap" className="border-y border-line/80 bg-paper">
      <div className="shell grid gap-x-9 gap-y-7 py-9 sm:grid-cols-2 lg:grid-cols-4 lg:py-10">
        {values.map((value) => {
          const Icon = value.icon;
          return (
            <div key={value.title} className="flex items-start gap-3.5">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${value.iconClassName}`}
              >
                <Icon className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-[0.9rem] leading-snug font-extrabold tracking-[-0.01em] text-ink">
                  {value.title}
                </h2>
                <p className="mt-1 text-[0.82rem] leading-relaxed text-ink-muted">
                  {value.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
