import { SKILLS } from "@/data/skills";
import { SKILL_CATEGORIES } from "@/types";
import { SkillExplorer } from "@/components/skills/SkillExplorer";

export function ExploreSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative isolate overflow-hidden bg-brand-deep py-20 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="dot-grid-light pointer-events-none absolute inset-0 -z-10 opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -right-24 -z-10 h-96 w-96 rounded-full bg-violet/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-20 -z-10 h-80 w-80 rounded-full bg-[#5f7cff]/15 blur-3xl"
      />

      <div className="shell relative">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12">
          <div className="max-w-2xl">
            <p className="eyebrow text-lime">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" aria-hidden="true" />
              Explore skills
            </p>
            <h2
              id="skills-heading"
              className="mt-4 font-display text-[2.3rem] leading-[1.06] font-semibold tracking-[-0.035em] text-balance text-white sm:text-[3rem] lg:text-[3.4rem]"
            >
              Find your next swap.
            </h2>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-white/70">
              Search the catalogue, narrow it by category, and see what you could teach
              or learn next. Every skill here is something a student could share with a
              peer.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-4 rounded-2xl border border-white/12 bg-white/6 px-4 py-3.5 backdrop-blur-sm sm:gap-5 sm:px-5">
            <div>
              <p className="font-display text-[1.65rem] leading-none font-semibold text-lime">
                {SKILLS.length}
              </p>
              <p className="mt-1 text-[0.68rem] font-extrabold tracking-[0.12em] text-white/60 uppercase">
                Seed skills
              </p>
            </div>
            <span className="h-9 w-px bg-white/12" aria-hidden="true" />
            <div>
              <p className="font-display text-[1.65rem] leading-none font-semibold text-lime">
                {SKILL_CATEGORIES.length}
              </p>
              <p className="mt-1 text-[0.68rem] font-extrabold tracking-[0.12em] text-white/60 uppercase">
                Categories
              </p>
            </div>
            <span className="h-9 w-px bg-white/12" aria-hidden="true" />
            <div>
              <p className="font-display text-[1.65rem] leading-none font-semibold text-lime">
                ₹0
              </p>
              <p className="mt-1 text-[0.68rem] font-extrabold tracking-[0.12em] text-white/60 uppercase">
                To explore
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-12">
          <SkillExplorer />
        </div>
      </div>
    </section>
  );
}
