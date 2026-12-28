export const SKILL_CATEGORIES = [
  "Technology",
  "Creative",
  "Communication",
  "Professional",
] as const;

export type SkillCategory = (typeof SKILL_CATEGORIES)[number];

export const SKILL_DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"] as const;

export type SkillDifficulty = (typeof SKILL_DIFFICULTIES)[number];

export type SkillIconName =
  | "code"
  | "braces"
  | "chart"
  | "penTool"
  | "atom"
  | "palette"
  | "clapperboard"
  | "camera"
  | "fileText"
  | "brush"
  | "mic"
  | "languages"
  | "feather"
  | "table"
  | "presentation"
  | "fileUser";

export interface Skill {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly category: SkillCategory;
  readonly icon: SkillIconName;
  readonly difficulty: SkillDifficulty;
  readonly duration: string;
  readonly featured: boolean;
  readonly keywords: readonly string[];
}

export type SkillCategoryFilter = SkillCategory | "All";

export const SKILL_SORTS = ["recommended", "name-asc", "beginner-first"] as const;

export type SkillSort = (typeof SKILL_SORTS)[number];

export interface SkillFilterState {
  readonly query: string;
  readonly category: SkillCategoryFilter;
  readonly sort: SkillSort;
}

export interface SkillSubmission {
  fullName: string;
  email?: string;
  teachSkill: string;
  learnSkill: string;
  introduction?: string;
}

export interface NormalizedSkillSubmission {
  readonly fullName: string;
  readonly email: string | null;
  readonly teachSkill: string;
  readonly learnSkill: string;
  readonly introduction: string | null;
}

export interface SubmissionReceipt {
  readonly id: string;
  readonly mode: "demo";
  readonly status: "accepted";
  readonly receivedAt: string;
  readonly teachSkill: string;
  readonly learnSkill: string;
}

export interface ExchangeProfile {
  readonly id: string;
  readonly name: string;
  readonly initials: string;
  readonly program: string;
  readonly teaches: string;
  readonly wantsToLearn: string;
  readonly teachIcon: SkillIconName;
  readonly learnIcon: SkillIconName;
}
