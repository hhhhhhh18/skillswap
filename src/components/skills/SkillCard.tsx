import { Clock, Gauge, Sparkles } from "lucide-react";
import { CATEGORY_STYLES, SKILL_ICON_MAP } from "@/lib/skill-icons";
import { cn } from "@/lib/utils";
import type { Skill } from "@/types";

interface SkillCardProps {
  readonly skill: Skill;
}

export function SkillCard({ skill }: SkillCardProps) {
  const Icon = SKILL_ICON_MAP[skill.icon];
  const categoryStyles = CATEGORY_STYLES[skill.category];
  const titleId = `skill-${skill.id}-title`;

  return (
    <article
      aria-labelledby={titleId}
      data-testid="skill-card"
      className="group flex h-full flex-col rounded-[1.4rem] border border-line/85 bg-paper p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/22 hover:shadow-lift"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden="true"
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-[1rem] transition-transform duration-300 group-hover:-rotate-3",
            categoryStyles.iconSurface,
          )}
        >
          <Icon className="h-[1.35rem] w-[1.35rem]" strokeWidth={2.1} />
        </span>

        <div className="flex flex-col items-end gap-1.5">
          <span
            className={cn(
              "rounded-full border px-2.5 py-1 text-[0.62rem] font-extrabold tracking-[0.08em] uppercase",
              categoryStyles.badge,
            )}
          >
            {skill.category}
          </span>
          {skill.featured ? (
            <span className="inline-flex items-center gap-1 text-[0.62rem] font-bold text-ink-muted/75">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Featured pick
            </span>
          ) : null}
        </div>
      </div>

      <h3
        id={titleId}
        className="mt-5 font-display text-[1.42rem] leading-[1.1] font-semibold tracking-[-0.025em] text-ink"
      >
        {skill.name}
      </h3>
      <p className="mt-2.5 mb-5 text-[0.87rem] leading-[1.65] text-ink-muted">
        {skill.description}
      </p>

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line/75 pt-4 text-[0.74rem] font-bold text-ink-muted">
        <span className="inline-flex items-center gap-1.5">
          <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
          {skill.difficulty}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {skill.duration}
        </span>
      </div>
    </article>
  );
}
