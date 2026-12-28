import { CircleCheck, ShieldCheck } from "lucide-react";
import { SkillSubmissionForm } from "@/components/forms/SkillSubmissionForm";

const joinPrinciples = [
  {
    number: "01",
    title: "Name a skill you can teach",
    description:
      "You do not need to be an expert. Being one step ahead is enough to help another student.",
  },
  {
    number: "02",
    title: "Name a skill you want to learn",
    description:
      "Choose something you are genuinely curious about and ready to practise with someone.",
  },
  {
    number: "03",
    title: "Keep the two sides different",
    description:
      "A healthy swap works best when there is something new to learn on the other side.",
  },
] as const;

export function JoinSection() {
  return (
    <section
      id="join"
      aria-labelledby="join-heading"
      className="relative isolate overflow-hidden section-pad"
    >
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-28 -z-10 h-80 w-80 rounded-full bg-lavender blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-96 w-96 rounded-full bg-[#ffe8d9] blur-3xl"
      />

      <div className="shell relative grid gap-10 lg:grid-cols-[0.84fr_1.16fr] lg:gap-14 xl:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden="true" />
            Join the community
          </p>
          <h2
            id="join-heading"
            className="mt-4 font-display text-[2.25rem] leading-[1.07] font-semibold tracking-[-0.035em] text-balance text-ink sm:text-[2.85rem] lg:text-[3.15rem]"
          >
            Become Part of SkillSwap
          </h2>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-ink-muted">
            Tell us what you can teach and what you want to learn.
          </p>
          <p className="mt-3.5 max-w-lg text-[0.95rem] leading-relaxed text-ink-muted">
            A good exchange starts with a clear, honest trade. Your two answers are the
            first step toward finding a student whose goals complement yours.
          </p>

          <ol className="mt-8 space-y-5">
            {joinPrinciples.map((principle) => (
              <li key={principle.number} className="flex gap-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand/15 bg-paper font-display text-[0.78rem] font-semibold text-brand">
                  {principle.number}
                </span>
                <div>
                  <h3 className="text-[0.95rem] font-extrabold tracking-[-0.01em] text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-1 max-w-md text-[0.85rem] leading-relaxed text-ink-muted">
                    {principle.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-brand/10 bg-lavender/70 p-4 sm:p-5">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-brand"
              aria-hidden="true"
            />
            <div>
              <p className="text-[0.85rem] font-extrabold text-ink">
                Built for mutual growth, not transactions
              </p>
              <p className="mt-1 text-[0.82rem] leading-relaxed text-ink-muted">
                SkillSwap is a peer-learning concept, not a paid course marketplace. In
                a full community rollout, preferences like these would help surface
                complementary matches.
              </p>
              <p className="mt-2.5 inline-flex items-center gap-1.5 text-[0.72rem] font-bold text-brand">
                <CircleCheck className="h-3.5 w-3.5" aria-hidden="true" />
                This build uses demonstration-mode submissions
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-2 -z-10 rotate-[1.2deg] rounded-[2.35rem] border border-brand/10 bg-lavender/55 sm:-inset-3"
          />
          <div className="relative rounded-[2rem] border border-line/90 bg-paper p-5 shadow-lift sm:p-8 lg:p-9">
            <SkillSubmissionForm />
          </div>
        </div>
      </div>
    </section>
  );
}
