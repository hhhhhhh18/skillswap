import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Logo } from "@/components/layout/Logo";

const exploreLinks = [
  { label: "Home", href: "/#top" },
  { label: "Explore Skills", href: "/#skills" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Join Community", href: "/#join" },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-brand-deep text-white/70">
      <div
        aria-hidden="true"
        className="dot-grid-light pointer-events-none absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-16 h-72 w-72 rounded-full bg-violet/25 blur-3xl"
      />

      <div className="shell relative grid gap-12 py-14 lg:grid-cols-[1.35fr_0.7fr_0.7fr_1.05fr] lg:gap-10 lg:py-16">
        <div>
          <Logo variant="light" />
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-white/68">
            SkillSwap helps students discover skills, share what they know, and find
            learning partners whose goals complement their own — without turning
            learning into a transaction.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/6 px-3.5 py-1.5 text-xs font-bold tracking-wide text-lime">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Learn Something. Teach Something. Grow Together.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-extrabold tracking-[0.16em] text-white uppercase">
            Explore
          </h2>
          <ul className="mt-5 space-y-3 text-[0.925rem]">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-lime">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-extrabold tracking-[0.16em] text-white uppercase">
            Trust
          </h2>
          <ul className="mt-5 space-y-3 text-[0.925rem]">
            <li>
              <Link
                href="/privacy"
                prefetch={false}
                className="transition-colors hover:text-lime"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                prefetch={false}
                className="transition-colors hover:text-lime"
              >
                Terms of Use
              </Link>
            </li>
            <li>
              <Link href="/#join" className="transition-colors hover:text-lime">
                Submission Demo
              </Link>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-white/12 bg-white/6 p-5">
          <h2 className="flex items-center justify-between gap-3 text-xs font-extrabold tracking-[0.16em] text-white uppercase">
            Contact
            <span className="rounded-full bg-lime/15 px-2.5 py-1 text-[0.65rem] tracking-[0.1em] text-lime">
              Coming soon
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/68">
            Official community contact details will be published here when the SkillSwap
            community launches. No contact address is being invented for this demo.
          </p>
          <Link
            href="/#join"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-lime transition-colors hover:text-white"
          >
            Explore the platform
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="shell relative flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© {currentYear} SkillSwap. Built for students who learn by sharing.</p>
        <p>Peer-to-peer learning, designed around reciprocity.</p>
      </div>
    </footer>
  );
}
