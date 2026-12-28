import { describe, expect, it } from "vitest";
import {
  DemoSubmissionService,
  submissionService,
} from "@/lib/services/submission-service";
import type { SkillSubmission } from "@/types";

const validSubmission: SkillSubmission = {
  fullName: "  Ananya   Sharma ",
  email: " Ananya@College.edu ",
  teachSkill: "  React Development ",
  learnSkill: " UI/UX Design  ",
  introduction: "  Excited to swap skills.  ",
};

describe("DemoSubmissionService", () => {
  it("returns a typed, transparent demonstration receipt", async () => {
    const fixedDate = new Date("2026-12-27T10:00:00.000Z");
    const service = new DemoSubmissionService({
      latencyMs: 0,
      now: () => fixedDate,
    });

    const receipt = await service.submit(validSubmission);

    expect(service.mode).toBe("demo");
    expect(receipt.mode).toBe("demo");
    expect(receipt.status).toBe("accepted");
    expect(receipt.id).toMatch(/^demo_/);
    expect(receipt.receivedAt).toBe(fixedDate.toISOString());
    expect(receipt.teachSkill).toBe("React Development");
    expect(receipt.learnSkill).toBe("UI/UX Design");
    expect(Object.keys(receipt)).not.toContain("email");
    expect(Object.keys(receipt)).not.toContain("fullName");
  });

  it("re-validates input at the service boundary", async () => {
    const service = new DemoSubmissionService({ latencyMs: 0 });

    await expect(
      service.submit({ ...validSubmission, fullName: " " }),
    ).rejects.toThrow();
    await expect(
      service.submit({
        ...validSubmission,
        teachSkill: "React Development",
        learnSkill: "react development",
      }),
    ).rejects.toThrow();
  });

  it("coalesces concurrent identical submissions into one receipt", async () => {
    const service = new DemoSubmissionService({ latencyMs: 15 });

    const [first, second, third] = await Promise.all([
      service.submit(validSubmission),
      service.submit({ ...validSubmission }),
      service.submit({ ...validSubmission, email: "ananya@college.edu" }),
    ]);

    expect(second.id).toBe(first.id);
    expect(third.id).toBe(first.id);
  });

  it("suppresses sequential duplicates inside the dedupe window", async () => {
    let currentTime = new Date("2026-12-27T10:00:00.000Z").getTime();
    const service = new DemoSubmissionService({
      latencyMs: 0,
      now: () => new Date(currentTime),
    });

    const first = await service.submit(validSubmission);
    currentTime += 4_000;
    const duplicate = await service.submit(validSubmission);

    expect(duplicate.id).toBe(first.id);

    currentTime += 10_000;
    const next = await service.submit(validSubmission);
    expect(next.id).not.toBe(first.id);
  });

  it("gives different submissions distinct receipts", async () => {
    const service = new DemoSubmissionService({ latencyMs: 0 });

    const first = await service.submit(validSubmission);
    const second = await service.submit({
      ...validSubmission,
      teachSkill: "Python Programming",
      learnSkill: "Public Speaking",
    });

    expect(second.id).not.toBe(first.id);
    expect(second.teachSkill).toBe("Python Programming");
  });

  it("exposes a singleton service in demonstration mode", () => {
    expect(submissionService.mode).toBe("demo");
  });
});
