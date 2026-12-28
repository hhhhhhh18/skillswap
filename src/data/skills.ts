import type { Skill } from "@/types";

/**
 * Illustrative, typed seed catalogue. No real student data lives in this file.
 * The catalogue is intentionally the single source of truth for the homepage,
 * discovery explorer and tests.
 */
export const SKILLS: readonly Skill[] = [
  {
    id: "web-development",
    name: "Web Development",
    description:
      "Build responsive websites from the ground up with semantic HTML, modern CSS, and practical JavaScript foundations.",
    category: "Technology",
    icon: "code",
    difficulty: "Beginner",
    duration: "3–4 sessions",
    featured: true,
    keywords: ["html", "css", "javascript", "frontend", "websites"],
  },
  {
    id: "python-programming",
    name: "Python Programming",
    description:
      "Learn to think in code while building small automation scripts, working with files, and solving everyday problems.",
    category: "Technology",
    icon: "braces",
    difficulty: "Beginner",
    duration: "4–6 sessions",
    featured: true,
    keywords: ["coding", "scripts", "automation", "programming basics"],
  },
  {
    id: "data-analysis",
    name: "Data Analysis",
    description:
      "Turn messy datasets into clear insights using spreadsheets, SQL basics, and visual stories that people understand.",
    category: "Technology",
    icon: "chart",
    difficulty: "Intermediate",
    duration: "4–5 sessions",
    featured: true,
    keywords: ["sql", "spreadsheets", "charts", "insights", "statistics"],
  },
  {
    id: "ui-ux-design",
    name: "UI/UX Design",
    description:
      "Understand user research, wireframes, and interface decisions so you can design digital products that feel effortless.",
    category: "Technology",
    icon: "penTool",
    difficulty: "Beginner",
    duration: "3–5 sessions",
    featured: true,
    keywords: ["figma", "wireframes", "user research", "product design", "prototyping"],
  },
  {
    id: "react-development",
    name: "React Development",
    description:
      "Build interactive interfaces with reusable components, hooks, and thoughtful state management for real projects.",
    category: "Technology",
    icon: "atom",
    difficulty: "Intermediate",
    duration: "5–6 sessions",
    featured: false,
    keywords: ["javascript", "components", "hooks", "frontend", "reactjs"],
  },
  {
    id: "graphic-design",
    name: "Graphic Design",
    description:
      "Explore typography, layout, colour, and brand systems while creating polished posters, social posts, and identities.",
    category: "Creative",
    icon: "palette",
    difficulty: "Beginner",
    duration: "3–4 sessions",
    featured: true,
    keywords: ["canva", "branding", "typography", "posters", "visual design"],
  },
  {
    id: "video-editing",
    name: "Video Editing",
    description:
      "Shape raw footage into engaging stories with confident pacing, clean sound, captions, and purposeful transitions.",
    category: "Creative",
    icon: "clapperboard",
    difficulty: "Beginner",
    duration: "3–4 sessions",
    featured: true,
    keywords: ["premiere", "capcut", "film", "reels", "storytelling"],
  },
  {
    id: "photography",
    name: "Photography",
    description:
      "Understand composition, natural light, and camera settings to take photographs with intention using any camera.",
    category: "Creative",
    icon: "camera",
    difficulty: "Beginner",
    duration: "2–4 sessions",
    featured: false,
    keywords: ["camera", "composition", "lighting", "portraits", "photo walks"],
  },
  {
    id: "content-writing",
    name: "Content Writing",
    description:
      "Write clear, useful articles and social copy by finding sharper angles, tightening sentences, and editing with purpose.",
    category: "Creative",
    icon: "fileText",
    difficulty: "Beginner",
    duration: "3 sessions",
    featured: false,
    keywords: ["blogs", "copywriting", "editing", "social media", "articles"],
  },
  {
    id: "digital-illustration",
    name: "Digital Illustration",
    description:
      "Develop character, poster, and editorial illustration skills while building a distinctive visual voice in a digital workflow.",
    category: "Creative",
    icon: "brush",
    difficulty: "Intermediate",
    duration: "4–5 sessions",
    featured: false,
    keywords: ["drawing", "procreate", "illustration", "poster design", "digital art"],
  },
  {
    id: "public-speaking",
    name: "Public Speaking",
    description:
      "Build confidence on stage and in class with stronger structure, calmer delivery, and practice giving useful feedback.",
    category: "Communication",
    icon: "mic",
    difficulty: "Beginner",
    duration: "3–4 sessions",
    featured: true,
    keywords: ["speaking", "stage fear", "confidence", "debate", "speech"],
  },
  {
    id: "english-communication",
    name: "English Communication",
    description:
      "Practise everyday conversation, pronunciation, and clear expression in a friendly, low-pressure exchange.",
    category: "Communication",
    icon: "languages",
    difficulty: "Beginner",
    duration: "4–6 sessions",
    featured: true,
    keywords: ["spoken english", "conversation", "fluency", "grammar", "pronunciation"],
  },
  {
    id: "creative-writing",
    name: "Creative Writing",
    description:
      "Find your voice through short fiction, poetry, and personal essays with supportive peer feedback and playful prompts.",
    category: "Communication",
    icon: "feather",
    difficulty: "Beginner",
    duration: "3–4 sessions",
    featured: false,
    keywords: ["fiction", "poetry", "essays", "storytelling", "writing prompts"],
  },
  {
    id: "excel-spreadsheets",
    name: "Excel & Spreadsheets",
    description:
      "Master formulas, tables, charts, and time-saving shortcuts for coursework, student clubs, internships, and everyday work.",
    category: "Professional",
    icon: "table",
    difficulty: "Beginner",
    duration: "3–4 sessions",
    featured: false,
    keywords: ["excel", "google sheets", "formulas", "pivot tables", "productivity"],
  },
  {
    id: "presentation-skills",
    name: "Presentation Skills",
    description:
      "Structure a clear narrative, design readable slides, and deliver class or project presentations with presence.",
    category: "Professional",
    icon: "presentation",
    difficulty: "Beginner",
    duration: "2–3 sessions",
    featured: false,
    keywords: ["slides", "powerpoint", "storytelling", "public speaking", "pitch"],
  },
  {
    id: "resume-building",
    name: "Resume Building",
    description:
      "Turn projects, coursework, and campus experience into a concise, honest resume that tells a clear story to recruiters.",
    category: "Professional",
    icon: "fileUser",
    difficulty: "Beginner",
    duration: "2 sessions",
    featured: false,
    keywords: ["cv", "internships", "career", "portfolio", "job applications"],
  },
];

export const FEATURED_SKILLS: readonly Skill[] = SKILLS.filter(
  (skill) => skill.featured,
);
