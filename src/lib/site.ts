export const siteConfig = {
  name: "SkillSwap",
  tagline: "Learn Something. Teach Something. Grow Together.",
  description:
    "SkillSwap is a peer-to-peer student skill exchange platform. Discover skills, share what you know, and find students whose learning goals complement yours.",
  shortDescription:
    "A peer-to-peer skill exchange for students who would rather learn together than learn alone.",
} as const;

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!configured) {
    return "http://localhost:3000";
  }

  try {
    const parsed = new URL(configured);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return "http://localhost:3000";
    }
    return parsed.origin;
  } catch {
    return "http://localhost:3000";
  }
}

export function absoluteUrl(path = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteUrl()}${normalizedPath}`;
}

export const primaryNavItems = [
  { label: "Home", href: "/#top", sectionId: "top" },
  { label: "Explore Skills", href: "/#skills", sectionId: "skills" },
  { label: "How It Works", href: "/#how-it-works", sectionId: "how-it-works" },
  { label: "Join Community", href: "/#join", sectionId: "join" },
] as const;
