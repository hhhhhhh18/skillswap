"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { AlertCircle, Info, LoaderCircle, Send } from "lucide-react";
import { SubmissionSuccess } from "@/components/forms/SubmissionSuccess";
import {
  fieldLabelClassName,
  inputClassName,
  textareaClassName,
} from "@/components/forms/form-styles";
import { SKILLS } from "@/data/skills";
import { submitSkillExchange } from "@/lib/services/submission-service";
import { cn } from "@/lib/utils";
import {
  SUBMISSION_LIMITS,
  skillSubmissionSchema,
  type SkillSubmissionValues,
} from "@/lib/validations/submission";
import { buttonStyles } from "@/lib/button-styles";
import type { SubmissionReceipt } from "@/types";

const DEFAULT_VALUES: SkillSubmissionValues = {
  fullName: "",
  email: "",
  teachSkill: "",
  learnSkill: "",
  introduction: "",
};

function FieldError({
  id,
  message,
}: {
  readonly id: string;
  readonly message: string | undefined;
}) {
  if (!message) {
    return null;
  }

  return (
    <p
      id={id}
      role="alert"
      className="flex items-start gap-1.5 text-[0.78rem] leading-snug font-semibold text-danger"
    >
      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export function SkillSubmissionForm() {
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [submittedName, setSubmittedName] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const shouldRefocusFormRef = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SkillSubmissionValues>({
    resolver: zodResolver(skillSubmissionSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onTouched",
  });

  const introductionValue = useWatch({ control, name: "introduction" }) ?? "";
  const introductionLength = introductionValue.length;

  useEffect(() => {
    if (!receipt && shouldRefocusFormRef.current) {
      shouldRefocusFormRef.current = false;
      setFocus("fullName");
    }
  }, [receipt, setFocus]);

  async function onSubmit(values: SkillSubmissionValues) {
    setSubmitError(null);

    try {
      const result = await submitSkillExchange(values);
      setSubmittedName(values.fullName);
      setReceipt(result);
    } catch {
      setSubmitError(
        "We couldn't complete your demo submission just now. Your answers are still here, so please try again.",
      );
    }
  }

  function handleReset() {
    shouldRefocusFormRef.current = true;
    setSubmitError(null);
    setReceipt(null);
    setSubmittedName("");
    reset(DEFAULT_VALUES);
  }

  if (receipt) {
    return (
      <SubmissionSuccess
        receipt={receipt}
        fullName={submittedName}
        onReset={handleReset}
      />
    );
  }

  return (
    <form
      noValidate
      aria-busy={isSubmitting}
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      <div>
        <h3 className="font-display text-[1.7rem] leading-tight font-semibold tracking-[-0.025em] text-ink">
          Your exchange preferences
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
          Fields marked <span className="font-extrabold text-danger">*</span> are
          required. It takes about a minute.
        </p>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-[#edd9ad] bg-[#fff8e8] p-4 text-[0.84rem] leading-relaxed text-[#5f4a1c]">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <p>
          <strong className="font-extrabold text-ink">Demonstration mode.</strong> This
          static site checks your answers and shows a confirmation, but it does not send
          or save them to a database.
        </p>
      </div>

      {submitError ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-[#efc4c4] bg-[#fdf1f1] p-4 text-[0.84rem] leading-relaxed text-danger"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{submitError}</p>
        </div>
      ) : null}

      <div>
        <label htmlFor="fullName" className={fieldLabelClassName}>
          Full name <span className="text-danger">*</span>
        </label>
        <input
          id="fullName"
          type="text"
          autoComplete="name"
          placeholder="e.g. Ananya Sharma"
          required
          aria-required="true"
          aria-invalid={errors.fullName ? true : undefined}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
          className={cn(inputClassName(Boolean(errors.fullName)), "mt-2")}
          {...register("fullName")}
        />
        <div className="mt-2">
          <FieldError id="fullName-error" message={errors.fullName?.message} />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="email" className={fieldLabelClassName}>
            Email address
          </label>
          <span className="text-[0.7rem] font-bold text-ink-muted/75">Optional</span>
        </div>
        <input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          placeholder="you@college.edu"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "email-error" : "email-hint"}
          className={cn(inputClassName(Boolean(errors.email)), "mt-2")}
          {...register("email")}
        />
        <div className="mt-2">
          {errors.email ? (
            <FieldError id="email-error" message={errors.email.message} />
          ) : (
            <p
              id="email-hint"
              className="text-[0.76rem] leading-relaxed text-ink-muted"
            >
              Included only to demonstrate email validation. It is not sent or stored in
              this demo.
            </p>
          )}
        </div>
      </div>

      <datalist id="skill-suggestions">
        {SKILLS.map((skill) => (
          <option key={skill.id} value={skill.name} />
        ))}
      </datalist>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="teachSkill" className={fieldLabelClassName}>
            Skill you can teach <span className="text-danger">*</span>
          </label>
          <input
            id="teachSkill"
            type="text"
            list="skill-suggestions"
            autoComplete="off"
            placeholder="e.g. React Development"
            required
            aria-required="true"
            aria-invalid={errors.teachSkill ? true : undefined}
            aria-describedby={
              errors.teachSkill ? "teachSkill-error" : "teachSkill-hint"
            }
            className={cn(inputClassName(Boolean(errors.teachSkill)), "mt-2")}
            {...register("teachSkill")}
          />
          <div className="mt-2">
            {errors.teachSkill ? (
              <FieldError id="teachSkill-error" message={errors.teachSkill.message} />
            ) : (
              <p
                id="teachSkill-hint"
                className="text-[0.76rem] leading-relaxed text-ink-muted"
              >
                Pick a suggestion or type your own.
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="learnSkill" className={fieldLabelClassName}>
            Skill you want to learn <span className="text-danger">*</span>
          </label>
          <input
            id="learnSkill"
            type="text"
            list="skill-suggestions"
            autoComplete="off"
            placeholder="e.g. UI/UX Design"
            required
            aria-required="true"
            aria-invalid={errors.learnSkill ? true : undefined}
            aria-describedby={
              errors.learnSkill ? "learnSkill-error" : "learnSkill-hint"
            }
            className={cn(inputClassName(Boolean(errors.learnSkill)), "mt-2")}
            {...register("learnSkill")}
          />
          <div className="mt-2">
            {errors.learnSkill ? (
              <FieldError id="learnSkill-error" message={errors.learnSkill.message} />
            ) : (
              <p
                id="learnSkill-hint"
                className="text-[0.76rem] leading-relaxed text-ink-muted"
              >
                Choose something different from what you teach.
              </p>
            )}
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="introduction" className={fieldLabelClassName}>
            Short introduction
          </label>
          <span className="text-[0.7rem] font-bold text-ink-muted/75">Optional</span>
        </div>
        <textarea
          id="introduction"
          rows={3}
          maxLength={SUBMISSION_LIMITS.introduction}
          placeholder="What are you hoping to learn, and how would you like to swap?"
          aria-invalid={errors.introduction ? true : undefined}
          aria-describedby={
            errors.introduction ? "introduction-error" : "introduction-hint"
          }
          className={cn(textareaClassName(Boolean(errors.introduction)), "mt-2")}
          {...register("introduction")}
        />
        <div className="mt-2 flex items-start justify-between gap-4">
          <div className="min-w-0">
            {errors.introduction ? (
              <FieldError
                id="introduction-error"
                message={errors.introduction.message}
              />
            ) : (
              <p
                id="introduction-hint"
                className="text-[0.76rem] leading-relaxed text-ink-muted"
              >
                A sentence about your learning goals is plenty.
              </p>
            )}
          </div>
          <p
            aria-label={`${introductionLength} of ${SUBMISSION_LIMITS.introduction} characters used`}
            className="shrink-0 text-[0.72rem] font-bold text-ink-muted/75"
          >
            {introductionLength}/{SUBMISSION_LIMITS.introduction}
          </p>
        </div>
      </div>

      <div className="border-t border-line/80 pt-6">
        <button
          type="submit"
          disabled={isSubmitting}
          className={buttonStyles({ size: "lg", className: "w-full" })}
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
              Submitting…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit my skills
            </>
          )}
        </button>
        <p className="mt-3 text-center text-[0.75rem] leading-relaxed text-ink-muted">
          By submitting, you agree to our{" "}
          <a
            href="/terms"
            className="font-bold text-brand underline decoration-brand/25 underline-offset-2 hover:decoration-brand"
          >
            Terms of Use
          </a>
          . This demo does not store your response.
        </p>
      </div>
    </form>
  );
}
