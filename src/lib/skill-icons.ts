import {
  Atom,
  Braces,
  Brush,
  Camera,
  ChartNoAxesCombined,
  Clapperboard,
  Code2,
  Feather,
  FileText,
  FileUser,
  Languages,
  Mic2,
  Palette,
  PenTool,
  Presentation,
  Table2,
  type LucideIcon,
} from "lucide-react";
import type { SkillCategory, SkillDifficulty, SkillIconName } from "@/types";

export const SKILL_ICON_MAP: Record<SkillIconName, LucideIcon> = {
  code: Code2,
  braces: Braces,
  chart: ChartNoAxesCombined,
  penTool: PenTool,
  atom: Atom,
  palette: Palette,
  clapperboard: Clapperboard,
  camera: Camera,
  fileText: FileText,
  brush: Brush,
  mic: Mic2,
  languages: Languages,
  feather: Feather,
  table: Table2,
  presentation: Presentation,
  fileUser: FileUser,
};

export const CATEGORY_STYLES: Record<
  SkillCategory,
  {
    readonly badge: string;
    readonly iconSurface: string;
    readonly accentText: string;
    readonly dot: string;
  }
> = {
  Technology: {
    badge: "border-[#d9d3ff] bg-[#efedff] text-[#372d8f]",
    iconSurface: "bg-[#efedff] text-[#4a3dc4]",
    accentText: "text-[#4a3dc4]",
    dot: "bg-[#6a5cf0]",
  },
  Creative: {
    badge: "border-[#ffd9c4] bg-[#fff2e9] text-[#92431d]",
    iconSurface: "bg-[#fff2e9] text-[#b55323]",
    accentText: "text-[#a4491e]",
    dot: "bg-[#ef7a45]",
  },
  Communication: {
    badge: "border-[#c3e8dd] bg-[#e8f7f2] text-[#0f6357]",
    iconSurface: "bg-[#e8f7f2] text-[#157568]",
    accentText: "text-[#12685b]",
    dot: "bg-[#239b8b]",
  },
  Professional: {
    badge: "border-[#d4defa] bg-[#edf2ff] text-[#25438c]",
    iconSurface: "bg-[#edf2ff] text-[#3154b3]",
    accentText: "text-[#2a4a9d]",
    dot: "bg-[#4c6ed1]",
  },
};

export const DIFFICULTY_STYLES: Record<SkillDifficulty, string> = {
  Beginner: "bg-[#eef8e6] text-[#35651d]",
  Intermediate: "bg-[#fff4db] text-[#80530b]",
  Advanced: "bg-[#fdeaea] text-[#8c2c2c]",
};
