import { BookOpen, GraduationCap, Lightbulb } from "lucide-react";
import { SKILL_ICON_MAP } from "@/lib/skill-icons";
import { cn } from "@/lib/utils";
import type { ExchangeProfile } from "@/types";

type ProfileAccent = "violet" | "peach" | "mint";

const ACCENT_STYLES: Record<
  ProfileAccent,
  {
    readonly avatar: string;
    readonly teachIcon: string;
    readonly learnIcon: string;
    readonly swapBadge: string;
  }
> = {
  violet: {
    avatar: "bg-brand text-white",
    teachIcon: "bg-lavender text-brand",
    learnIcon: "bg-[#fff1e7] text-[#a4491e]",
    swapBadge: "bg-lime text-ink",
  },
  peach: {
    avatar: "bg-[#ff9364] text-ink",
    teachIcon: "bg-[#fff1e7] text-[#a4491e]",
    learnIcon: "bg-[#e8f7f2] text-[#12685b]",
    swapBadge: "bg-lime text-ink",
  },
  mint: {
    avatar: "bg-[#bfe9dc] text-[#0f5d52]",
    teachIcon: "bg-[#e8f7f2] text-[#12685b]",
    learnIcon: "bg-lavender text-brand",
    swapBadge: "bg-lime text-ink",
  },
};

interface SampleProfileCardProps {
  readonly profile: ExchangeProfile;
  readonly variant?: "compact" | "detailed";
  readonly accent?: ProfileAccent;
  readonly className?: string;
}

export function SampleProfileCard({
  profile,
  variant = "compact",
  accent = "violet",
  className,
}: SampleProfileCardProps) {
  const TeachIcon = SKILL_ICON_MAP[profile.teachIcon];
  const LearnIcon = SKILL_ICON_MAP[profile.learnIcon];
  const styles = ACCENT_STYLES[accent];
  const isDetailed = variant === "detailed";

  return (
    <article
      aria-label={`Sample profile: ${profile.name}`}
      className={cn(
        "rounded-[1.5rem] border border-ink/10 bg-paper shadow-card",
        isDetailed ? "p-5 sm:p-6" : "p-4 sm:p-5",
        className,
      )}
    >
      <header className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold",
            styles.avatar,
          )}
        >
          {profile.initials}
        </span>
        <div className="min-w-0">
          <h3 className="truncate text-[0.95rem] leading-tight font-extrabold text-ink">
            {profile.name}
          </h3>
          <p className="mt-0.5 flex items-center gap-1 truncate text-[0.72rem] font-medium text-ink-muted">
            <GraduationCap className="h-3 w-3 shrink-0" aria-hidden="true" />
            {profile.program}
          </p>
        </div>
        <span className="ml-auto shrink-0 rounded-full border border-ink/8 bg-canvas px-2 py-1 text-[0.58rem] font-extrabold tracking-[0.08em] text-ink-muted uppercase">
          {isDetailed ? "Sample profile" : "Sample"}
        </span>
      </header>

      <div className={cn("mt-4 grid gap-2", isDetailed && "sm:mt-5 sm:gap-2.5")}>
        <div className="flex items-center gap-3 rounded-2xl bg-canvas/85 px-3 py-2.5">
          <span
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
              styles.teachIcon,
            )}
          >
            <TeachIcon className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="flex items-center gap-1 text-[0.6rem] font-extrabold tracking-[0.1em] text-ink-muted uppercase">
              <Lightbulb className="h-3 w-3" aria-hidden="true" />
              Can teach
            </p>
            <p className="mt-0.5 truncate text-[0.82rem] font-extrabold text-ink sm:text-sm">
              {profile.teaches}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-canvas/85 px-3 py-2.5">
          <span
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
              styles.learnIcon,
            )}
          >
            <LearnIcon className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="flex items-center gap-1 text-[0.6rem] font-extrabold tracking-[0.1em] text-ink-muted uppercase">
              <BookOpen className="h-3 w-3" aria-hidden="true" />
              Wants to learn
            </p>
            <p className="mt-0.5 truncate text-[0.82rem] font-extrabold text-ink sm:text-sm">
              {profile.wantsToLearn}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
