import type {
  NormalizedSkillSubmission,
  SkillSubmission,
  SubmissionReceipt,
} from "@/types";
import { skillSubmissionSchema } from "@/lib/validations/submission";

export interface SubmissionService {
  readonly mode: "demo";
  submit(input: SkillSubmission): Promise<SubmissionReceipt>;
}

export interface DemoSubmissionServiceOptions {
  readonly latencyMs?: number;
  readonly now?: () => Date;
}

const DUPLICATE_WINDOW_MS = 8_000;
const MAX_TRACKED_SUBMISSIONS = 40;

function normalizeSubmission(input: SkillSubmission): NormalizedSkillSubmission {
  return {
    fullName: input.fullName.trim().replace(/\s+/g, " "),
    email: input.email?.trim() ? input.email.trim().toLowerCase() : null,
    teachSkill: input.teachSkill.trim().replace(/\s+/g, " "),
    learnSkill: input.learnSkill.trim().replace(/\s+/g, " "),
    introduction: input.introduction?.trim() ? input.introduction.trim() : null,
  };
}

function fingerprintSubmission(submission: NormalizedSkillSubmission): string {
  return [
    submission.fullName,
    submission.email ?? "",
    submission.teachSkill,
    submission.learnSkill,
    submission.introduction ?? "",
  ]
    .join("|")
    .toLocaleLowerCase();
}

function createReceiptId(date: Date): string {
  if (typeof globalThis.crypto?.randomUUID === "function") {
    return `demo_${globalThis.crypto.randomUUID()}`;
  }

  const randomPart = Math.random().toString(36).slice(2, 10);
  return `demo_${date.getTime().toString(36)}_${randomPart}`;
}

function wait(milliseconds: number): Promise<void> {
  if (milliseconds <= 0) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    globalThis.setTimeout(resolve, milliseconds);
  });
}

/**
 * Demonstration adapter.
 *
 * It validates the payload with the same schema as the form, simulates a short
 * network round-trip so loading states are exercised, and returns a receipt.
 * Nothing is sent over the network or written to persistent storage.
 */
export class DemoSubmissionService implements SubmissionService {
  readonly mode = "demo" as const;
  private readonly latencyMs: number;
  private readonly now: () => Date;
  private readonly recentSubmissions = new Map<
    string,
    {
      readonly fingerprint: string;
      readonly receipt: SubmissionReceipt;
      readonly expiresAt: number;
    }
  >();
  private readonly inFlightSubmissions = new Map<string, Promise<SubmissionReceipt>>();

  constructor(options: DemoSubmissionServiceOptions = {}) {
    this.latencyMs = options.latencyMs ?? 650;
    this.now = options.now ?? (() => new Date());
  }

  async submit(input: SkillSubmission): Promise<SubmissionReceipt> {
    const parsed = skillSubmissionSchema.parse(input);
    const normalized = normalizeSubmission(parsed);
    const fingerprint = fingerprintSubmission(normalized);
    const existing = this.recentSubmissions.get(fingerprint);

    if (existing && existing.expiresAt > this.now().getTime()) {
      return existing.receipt;
    }

    const pendingRequest = this.inFlightSubmissions.get(fingerprint);
    if (pendingRequest) {
      return pendingRequest;
    }

    const request = this.performSubmission(fingerprint, normalized);
    this.inFlightSubmissions.set(fingerprint, request);

    try {
      return await request;
    } finally {
      this.inFlightSubmissions.delete(fingerprint);
    }
  }

  private async performSubmission(
    fingerprint: string,
    normalized: NormalizedSkillSubmission,
  ): Promise<SubmissionReceipt> {
    await wait(this.latencyMs);

    const completedAt = this.now();
    const receipt: SubmissionReceipt = {
      id: createReceiptId(completedAt),
      mode: "demo",
      status: "accepted",
      receivedAt: completedAt.toISOString(),
      teachSkill: normalized.teachSkill,
      learnSkill: normalized.learnSkill,
    };

    this.trackSubmission(fingerprint, receipt, completedAt.getTime());
    return receipt;
  }

  private trackSubmission(
    fingerprint: string,
    receipt: SubmissionReceipt,
    nowMs: number,
  ): void {
    if (this.recentSubmissions.size >= MAX_TRACKED_SUBMISSIONS) {
      const oldestKey = this.recentSubmissions.keys().next().value;
      if (oldestKey) {
        this.recentSubmissions.delete(oldestKey);
      }
    }

    this.recentSubmissions.set(fingerprint, {
      fingerprint,
      receipt,
      expiresAt: nowMs + DUPLICATE_WINDOW_MS,
    });
  }
}

/**
 * The rest of the application depends on this function, not on a concrete
 * storage implementation. A persistent adapter can replace the demo adapter
 * without touching form components.
 */
export const submissionService: SubmissionService = new DemoSubmissionService();

export function submitSkillExchange(
  input: SkillSubmission,
): Promise<SubmissionReceipt> {
  return submissionService.submit(input);
}
