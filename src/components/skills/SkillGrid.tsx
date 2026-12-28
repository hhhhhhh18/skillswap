import { SkillCard } from "@/components/skills/SkillCard";
import type { Skill } from "@/types";

interface SkillGridProps {
  readonly skills: readonly Skill[];
}

export function SkillGrid({ skills }: SkillGridProps) {
  return (
    <div
      data-testid="skill-grid"
      className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5"
    >
      {skills.map((skill) => (
        <SkillCard key={skill.id} skill={skill} />
      ))}
    </div>
  );
}
