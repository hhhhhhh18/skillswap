import Link from "next/link";
import { ArrowRight, Compass, Home } from "lucide-react";
import { buttonStyles } from "@/lib/button-styles";

export default function NotFound() {
  return (
    <div className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="dot-grid pointer-events-none absolute inset-0 -z-10 opacity-45 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-20 -z-10 h-72 w-72 rounded-full bg-lavender blur-3xl"
      />
      <div className="shell flex min-h-[62vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-display text-[5.5rem] leading-none font-semibold tracking-[-0.06em] text-brand/18 sm:text-[7.5rem]">
          404
        </p>
        <span className="mt-2 flex h-14 w-14 items-center justify-center rounded-full bg-lavender text-brand">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 className="mt-6 max-w-2xl font-display text-[2.3rem] leading-[1.06] font-semibold tracking-[-0.035em] text-balance text-ink sm:text-[3rem]">
          This page took a different class.
        </h1>
        <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-ink-muted">
          The page you were looking for does not exist or may have moved. The skills are
          still right where you left them.
        </p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 min-[440px]:w-auto min-[440px]:flex-row">
          <Link
            href="/"
            className={buttonStyles({
              size: "lg",
              className: "w-full min-[440px]:w-auto",
            })}
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
          <Link
            href="/#skills"
            className={buttonStyles({
              variant: "secondary",
              size: "lg",
              className: "w-full min-[440px]:w-auto",
            })}
          >
            Explore skills
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
