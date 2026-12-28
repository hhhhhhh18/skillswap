import type { Metadata } from "next";
import { Benefits } from "@/components/home/Benefits";
import { ExchangeStory } from "@/components/home/ExchangeStory";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { JoinSection } from "@/components/home/JoinSection";
import { ValueProposition } from "@/components/home/ValueProposition";
import { ExploreSection } from "@/components/skills/ExploreSection";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueProposition />
      <HowItWorks />
      <ExploreSection />
      <Benefits />
      <ExchangeStory />
      <JoinSection />
    </>
  );
}
