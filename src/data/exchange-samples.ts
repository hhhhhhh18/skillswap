import type { ExchangeProfile } from "@/types";

/**
 * Clearly illustrative profiles used only to explain how a reciprocal swap
 * works. They are not real users and contain no contact details.
 */
export const HERO_EXCHANGE_SAMPLE: readonly [ExchangeProfile, ExchangeProfile] = [
  {
    id: "sample-aarav",
    name: "Aarav",
    initials: "A",
    program: "Computer science",
    teaches: "React Development",
    wantsToLearn: "UI/UX Design",
    teachIcon: "atom",
    learnIcon: "penTool",
  },
  {
    id: "sample-meera",
    name: "Meera",
    initials: "M",
    program: "Design student",
    teaches: "UI/UX Design",
    wantsToLearn: "React Development",
    teachIcon: "penTool",
    learnIcon: "atom",
  },
];

export const EXCHANGE_STORY_SAMPLE: {
  readonly left: ExchangeProfile;
  readonly right: ExchangeProfile;
} = {
  left: {
    id: "sample-rohan",
    name: "Rohan",
    initials: "R",
    program: "Engineering",
    teaches: "Python Programming",
    wantsToLearn: "Public Speaking",
    teachIcon: "braces",
    learnIcon: "mic",
  },
  right: {
    id: "sample-sana",
    name: "Sana",
    initials: "S",
    program: "Economics",
    teaches: "Public Speaking",
    wantsToLearn: "Python Programming",
    teachIcon: "mic",
    learnIcon: "braces",
  },
};
