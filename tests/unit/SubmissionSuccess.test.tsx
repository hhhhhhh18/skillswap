import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SubmissionSuccess } from "@/components/forms/SubmissionSuccess";
import type { SubmissionReceipt } from "@/types";

const receipt: SubmissionReceipt = {
  id: "demo_1234567890abcdefghij",
  mode: "demo",
  status: "accepted",
  receivedAt: "2026-12-27T10:00:00.000Z",
  teachSkill: "Python Programming",
  learnSkill: "Public Speaking",
};

describe("SubmissionSuccess", () => {
  it("focuses the confirmation heading and summarizes the exchange", () => {
    render(
      <SubmissionSuccess receipt={receipt} fullName="Rohan Verma" onReset={vi.fn()} />,
    );

    const heading = screen.getByRole("heading", {
      name: "You're officially part of SkillSwap!",
    });

    expect(heading).toHaveFocus();
    expect(screen.getByText(/Thanks, Rohan\./)).toBeVisible();
    expect(screen.getByText("Python Programming")).toBeVisible();
    expect(screen.getByText("Public Speaking")).toBeVisible();
    expect(screen.getByText(/Demo note:/)).toBeVisible();
    expect(screen.getByText(/not saved/)).toBeVisible();
  });

  it("calls onReset when the user chooses to submit another response", async () => {
    const user = userEvent.setup();
    const onReset = vi.fn();

    render(
      <SubmissionSuccess receipt={receipt} fullName="Rohan Verma" onReset={onReset} />,
    );

    await user.click(screen.getByRole("button", { name: "Submit another response" }));

    expect(onReset).toHaveBeenCalledTimes(1);
  });
});
