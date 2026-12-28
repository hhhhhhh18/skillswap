import { describe, expect, it } from "vitest";
import {
  normalizeSkillLabel,
  skillSubmissionSchema,
  SUBMISSION_LIMITS,
} from "@/lib/validations/submission";

const validSubmission = {
  fullName: "Ananya Sharma",
  email: "ananya@college.edu",
  teachSkill: "React Development",
  learnSkill: "UI/UX Design",
  introduction: "I can teach React fundamentals and would love to learn design.",
};

function getIssuePaths(result: ReturnType<typeof skillSubmissionSchema.safeParse>) {
  return result.success ? [] : result.error.issues.map((issue) => issue.path.join("."));
}

describe("skillSubmissionSchema", () => {
  it("accepts a complete valid submission", () => {
    const result = skillSubmissionSchema.safeParse(validSubmission);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.fullName).toBe("Ananya Sharma");
      expect(result.data.teachSkill).toBe("React Development");
    }
  });

  it("accepts a submission without optional fields", () => {
    const result = skillSubmissionSchema.safeParse({
      fullName: "Rohan",
      teachSkill: "Python Programming",
      learnSkill: "Public Speaking",
    });

    expect(result.success).toBe(true);
  });

  it("trims whitespace from text fields", () => {
    const result = skillSubmissionSchema.safeParse({
      ...validSubmission,
      fullName: "  Ananya   Sharma  ",
      teachSkill: "  React Development  ",
      learnSkill: "  UI/UX Design  ",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.fullName).toBe("Ananya   Sharma");
      expect(result.data.teachSkill).toBe("React Development");
      expect(result.data.learnSkill).toBe("UI/UX Design");
    }
  });

  it("rejects empty, whitespace-only, or too-short names", () => {
    for (const fullName of ["", "   ", "A"]) {
      const result = skillSubmissionSchema.safeParse({ ...validSubmission, fullName });
      expect(result.success).toBe(false);
      expect(getIssuePaths(result)).toContain("fullName");
    }
  });

  it("rejects names containing digits or symbols", () => {
    for (const fullName of ["Ananya123", "Ananya @ Campus", "<script>"]) {
      const result = skillSubmissionSchema.safeParse({ ...validSubmission, fullName });
      expect(result.success).toBe(false);
      expect(getIssuePaths(result)).toContain("fullName");
    }
  });

  it("accepts international letters, apostrophes, hyphens, and initials", () => {
    for (const fullName of [
      "Ananyä Rao",
      "O'Connor",
      "A. P. J. Abdul Kalam",
      "Jean-Luc",
    ]) {
      const result = skillSubmissionSchema.safeParse({ ...validSubmission, fullName });
      expect(result.success).toBe(true);
    }
  });

  it("requires teaching and learning skills", () => {
    const missingTeach = skillSubmissionSchema.safeParse({
      ...validSubmission,
      teachSkill: "   ",
    });
    const missingLearn = skillSubmissionSchema.safeParse({
      ...validSubmission,
      learnSkill: "",
    });

    expect(missingTeach.success).toBe(false);
    expect(getIssuePaths(missingTeach)).toContain("teachSkill");
    expect(missingLearn.success).toBe(false);
    expect(getIssuePaths(missingLearn)).toContain("learnSkill");
  });

  it("rejects invalid optional email values but allows an empty value", () => {
    for (const email of ["not-an-email", "student@", "a b@c.com"]) {
      const result = skillSubmissionSchema.safeParse({ ...validSubmission, email });
      expect(result.success).toBe(false);
      expect(getIssuePaths(result)).toContain("email");
    }

    for (const email of ["", undefined]) {
      const result = skillSubmissionSchema.safeParse({ ...validSubmission, email });
      expect(result.success).toBe(true);
    }
  });

  it("rejects identical teaching and learning skills regardless of case or spacing", () => {
    const result = skillSubmissionSchema.safeParse({
      ...validSubmission,
      teachSkill: "React Development",
      learnSkill: "  react   development ",
    });

    expect(result.success).toBe(false);
    expect(getIssuePaths(result)).toContain("learnSkill");
    if (!result.success) {
      expect(result.error.issues[0]?.message).toMatch(/different skill to learn/i);
    }
  });

  it("allows related but distinct teaching and learning skills", () => {
    const result = skillSubmissionSchema.safeParse({
      ...validSubmission,
      teachSkill: "React Development",
      learnSkill: "React Native",
    });

    expect(result.success).toBe(true);
  });

  it("enforces the introduction character limit", () => {
    const atLimit = skillSubmissionSchema.safeParse({
      ...validSubmission,
      introduction: "a".repeat(SUBMISSION_LIMITS.introduction),
    });
    const overLimit = skillSubmissionSchema.safeParse({
      ...validSubmission,
      introduction: "a".repeat(SUBMISSION_LIMITS.introduction + 1),
    });

    expect(atLimit.success).toBe(true);
    expect(overLimit.success).toBe(false);
    expect(getIssuePaths(overLimit)).toContain("introduction");
  });

  it("normalizes skill labels for comparison", () => {
    expect(normalizeSkillLabel("  Public   Speaking ")).toBe("public speaking");
  });
});
