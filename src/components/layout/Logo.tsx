import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  readonly variant?: "dark" | "light";
  readonly className?: string;
  readonly onClick?: () => void;
}

export function Logo({ variant = "dark", className, onClick }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="SkillSwap home"
      onClick={onClick}
      className={cn("inline-flex items-center gap-2.5 rounded-xl", className)}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="h-9 w-9 shrink-0"
        fill="none"
      >
        <rect width="40" height="40" rx="12" fill="#342B86" />
        <path
          d="M10.5 16.25h18.25m-5.25-5 5.25 5-5.25 5"
          stroke="#FFFDF8"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M29.5 23.75H11.25m5.25 5-5.25-5 5.25-5"
          stroke="#DFF36F"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={cn(
          "text-[1.35rem] leading-none font-extrabold tracking-[-0.045em]",
          variant === "light" ? "text-white" : "text-ink",
        )}
      >
        Skill
        <span className={variant === "light" ? "text-lime" : "text-brand"}>Swap</span>
      </span>
    </Link>
  );
}
