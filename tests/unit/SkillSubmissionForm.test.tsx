import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SkillSubmissionForm } from "@/components/forms/SkillSubmissionForm";
import { submitSkillExchange } from "@/lib/services/submission-service";
import type { SubmissionReceipt } from "@/types";

vi.mock("@/lib/services/submission-service", () => ({
  submitSkillExchange: vi.fn(),
}));

const submitMock = vi.mocked(submitSkillExchange);

const mockReceipt: SubmissionReceipt = {
  id: "demo_test_receipt_1234567890",
  mode: "demo",
  status: "accepted",
  receivedAt: "2026-12-27T10:00:00.000Z",
  teachSkill: "React Development",
  learnSkill: "UI/UX Design",
};

type User = ReturnType<typeof userEvent.setup>;

async function fillRequiredFields(user: User) {
  await user.type(screen.getByLabelText(/Full name/), "Ananya Sharma");
  await user.type(screen.getByLabelText(/Skill you can teach/), "React Development");
  await user.type(screen.getByLabelText(/Skill you want to learn/), "UI/UX Design");
}

beforeEach(() => {
  submitMock.mockReset();
  submitMock.mockResolvedValue(mockReceipt);
});

describe("SkillSubmissionForm", () => {
  it("shows inline validation errors and does not call the service for invalid input", async () => {
    const user = userEvent.setup();
    render(<SkillSubmissionForm />);

    expect(screen.getByText(/Demonstration mode\./)).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Submit my skills" }));

    expect(await screen.findByText("Please enter your full name.")).toBeVisible();
    expect(screen.getByText("Tell us which skill you can teach.")).toBeVisible();
    expect(screen.getByText("Tell us which skill you want to learn.")).toBeVisible();
    expect(screen.getByLabelText(/Full name/)).toHaveAttribute("aria-invalid", "true");
    expect(submitMock).not.toHaveBeenCalled();
  });

  it("validates email format when an email is provided", async () => {
    const user = userEvent.setup();
    render(<SkillSubmissionForm />);

    await fillRequiredFields(user);
    await user.type(screen.getByLabelText(/Email address/), "not-an-email");
    await user.click(screen.getByRole("button", { name: "Submit my skills" }));

    expect(
      await screen.findByText("Enter a valid email address, like name@college.edu."),
    ).toBeVisible();
    expect(submitMock).not.toHaveBeenCalled();

    await user.clear(screen.getByLabelText(/Email address/));
    await user.type(screen.getByLabelText(/Email address/), "ananya@college.edu");
    await user.click(screen.getByRole("button", { name: "Submit my skills" }));

    expect(await screen.findByTestId("submission-success")).toBeVisible();
    expect(submitMock).toHaveBeenCalledTimes(1);
  });

  it("rejects identical teaching and learning skills", async () => {
    const user = userEvent.setup();
    render(<SkillSubmissionForm />);

    await user.type(screen.getByLabelText(/Full name/), "Ananya Sharma");
    await user.type(screen.getByLabelText(/Skill you can teach/), "React Development");
    await user.type(
      screen.getByLabelText(/Skill you want to learn/),
      "  react development ",
    );
    await user.click(screen.getByRole("button", { name: "Submit my skills" }));

    expect(await screen.findByText(/Choose a different skill to learn/)).toBeVisible();
    expect(submitMock).not.toHaveBeenCalled();

    const learnInput = screen.getByLabelText(/Skill you want to learn/);
    await user.clear(learnInput);
    await user.type(learnInput, "UI/UX Design");
    await user.click(screen.getByRole("button", { name: "Submit my skills" }));

    expect(await screen.findByTestId("submission-success")).toBeVisible();
    expect(submitMock).toHaveBeenCalledTimes(1);
  });

  it("submits valid values, shows the confirmation, and resets cleanly", async () => {
    const user = userEvent.setup();
    render(<SkillSubmissionForm />);

    await user.type(screen.getByLabelText(/Full name/), "Ananya Sharma");
    await user.type(screen.getByLabelText(/Email address/), "ananya@college.edu");
    await user.type(screen.getByLabelText(/Skill you can teach/), "React Development");
    await user.type(screen.getByLabelText(/Skill you want to learn/), "UI/UX Design");
    await user.type(
      screen.getByLabelText(/Short introduction/),
      "I would love to trade frontend lessons for design feedback.",
    );

    await user.click(screen.getByRole("button", { name: "Submit my skills" }));

    expect(await screen.findByTestId("submission-success")).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "You're officially part of SkillSwap!" }),
    ).toBeVisible();
    expect(
      screen.getByText(
        /Your skills have been submitted successfully\. Keep learning and sharing!/,
      ),
    ).toBeVisible();
    expect(screen.getByText(/Nothing was sent or saved/)).toBeVisible();
    expect(submitMock).toHaveBeenCalledTimes(1);
    expect(submitMock).toHaveBeenCalledWith({
      fullName: "Ananya Sharma",
      email: "ananya@college.edu",
      teachSkill: "React Development",
      learnSkill: "UI/UX Design",
      introduction: "I would love to trade frontend lessons for design feedback.",
    });

    await user.click(screen.getByRole("button", { name: "Submit another response" }));

    await waitFor(() => {
      expect(screen.getByLabelText(/Full name/)).toHaveFocus();
    });
    expect(screen.getByLabelText(/Full name/)).toHaveValue("");
    expect(screen.getByLabelText(/Skill you can teach/)).toHaveValue("");
    expect(screen.getByRole("button", { name: "Submit my skills" })).toBeEnabled();
  });

  it("accepts the form without optional email or introduction", async () => {
    const user = userEvent.setup();
    render(<SkillSubmissionForm />);

    await fillRequiredFields(user);
    await user.click(screen.getByRole("button", { name: "Submit my skills" }));

    expect(await screen.findByTestId("submission-success")).toBeVisible();
    expect(submitMock).toHaveBeenCalledWith(
      expect.objectContaining({
        fullName: "Ananya Sharma",
        teachSkill: "React Development",
        learnSkill: "UI/UX Design",
      }),
    );
  });

  it("shows a loading state and prevents a duplicate click while submitting", async () => {
    const user = userEvent.setup();
    let resolveSubmission: ((receipt: SubmissionReceipt) => void) | undefined;

    submitMock.mockImplementationOnce(
      () =>
        new Promise<SubmissionReceipt>((resolve) => {
          resolveSubmission = resolve;
        }),
    );

    render(<SkillSubmissionForm />);
    await fillRequiredFields(user);

    await user.click(screen.getByRole("button", { name: "Submit my skills" }));

    const loadingButton = await screen.findByRole("button", { name: /Submitting/ });
    expect(loadingButton).toBeDisabled();
    expect(loadingButton.closest("form")).toHaveAttribute("aria-busy", "true");
    expect(submitMock).toHaveBeenCalledTimes(1);

    await user.click(loadingButton);
    expect(submitMock).toHaveBeenCalledTimes(1);

    await act(async () => {
      resolveSubmission?.(mockReceipt);
    });

    expect(await screen.findByTestId("submission-success")).toBeVisible();
    expect(submitMock).toHaveBeenCalledTimes(1);
  });

  it("shows an error state, preserves entered values, and allows a retry", async () => {
    const user = userEvent.setup();
    submitMock.mockRejectedValueOnce(new Error("Simulated network failure"));

    render(<SkillSubmissionForm />);
    await fillRequiredFields(user);
    await user.type(
      screen.getByLabelText(/Short introduction/),
      "Keep my answers safe.",
    );

    await user.click(screen.getByRole("button", { name: "Submit my skills" }));

    expect(
      await screen.findByText(
        /We couldn't complete your demo submission just now\. Your answers are still here/,
      ),
    ).toBeVisible();
    expect(screen.getByLabelText(/Full name/)).toHaveValue("Ananya Sharma");
    expect(screen.getByLabelText(/Skill you can teach/)).toHaveValue(
      "React Development",
    );
    expect(screen.getByLabelText(/Skill you want to learn/)).toHaveValue(
      "UI/UX Design",
    );
    expect(screen.getByLabelText(/Short introduction/)).toHaveValue(
      "Keep my answers safe.",
    );

    const retryButton = screen.getByRole("button", { name: "Submit my skills" });
    expect(retryButton).toBeEnabled();

    submitMock.mockResolvedValueOnce(mockReceipt);
    await user.click(retryButton);

    expect(await screen.findByTestId("submission-success")).toBeVisible();
    expect(submitMock).toHaveBeenCalledTimes(2);
  });
});
