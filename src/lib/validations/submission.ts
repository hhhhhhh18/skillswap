import { z } from "zod";

export const SUBMISSION_LIMITS = {
  fullName: 80,
  email: 254,
  skill: 80,
  introduction: 320,
} as const;

const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M}'’ .-]*$/u;
const EMAIL_PATTERN = z.email();

export function normalizeSkillLabel(value: string): string {
  return value.normalize("NFKC").toLocaleLowerCase().replace(/\s+/g, " ").trim();
}

const fullNameSchema = z
  .string()
  .trim()
  .min(2, "Please enter your full name.")
  .max(SUBMISSION_LIMITS.fullName, "Keep your name under 80 characters.")
  .regex(NAME_PATTERN, "Use letters, spaces, hyphens, apostrophes, or periods only.");

const emailSchema = z
  .string()
  .trim()
  .max(SUBMISSION_LIMITS.email, "That email address is too long.")
  .refine((value) => value === "" || EMAIL_PATTERN.safeParse(value).success, {
    message: "Enter a valid email address, like name@college.edu.",
  })
  .optional();

const skillSchema = (fieldLabel: string) =>
  z
    .string()
    .trim()
    .min(2, `Tell us which skill you ${fieldLabel}.`)
    .max(SUBMISSION_LIMITS.skill, "Keep the skill name under 80 characters.");

/**
 * Shared by the React Hook Form resolver and the submission service, so the
 * same rules guard both the UI and the data-access boundary.
 */
export const skillSubmissionSchema = z
  .object({
    fullName: fullNameSchema,
    email: emailSchema,
    teachSkill: skillSchema("can teach"),
    learnSkill: skillSchema("want to learn"),
    introduction: z
      .string()
      .trim()
      .max(
        SUBMISSION_LIMITS.introduction,
        "Keep your introduction under 320 characters.",
      )
      .optional(),
  })
  .superRefine((values, context) => {
    if (
      values.teachSkill &&
      values.learnSkill &&
      normalizeSkillLabel(values.teachSkill) === normalizeSkillLabel(values.learnSkill)
    ) {
      context.addIssue({
        code: "custom",
        path: ["learnSkill"],
        message:
          "Choose a different skill to learn — a swap works best when you learn something new.",
      });
    }
  });

export type SkillSubmissionValues = z.infer<typeof skillSubmissionSchema>;
