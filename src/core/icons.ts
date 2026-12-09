import {
  Image, FileText, Sparkles, Table, Code, Type, Palette, Film, Folder, Calculator,
  Briefcase, Share2, ShieldCheck, Home, Clock, Star, Link2, Settings, Lock,
  Minimize2, Scaling, Braces, LetterText, type LucideIcon,
} from "lucide-react";

/**
 * Tool and category metadata refers to icons by name so it stays plain data.
 * Add an entry here when a new tool needs a new icon.
 */
export const icons = {
  image: Image, pdf: FileText, sparkles: Sparkles, table: Table, code: Code,
  type: Type, palette: Palette, film: Film, folder: Folder, calculator: Calculator,
  briefcase: Briefcase, share: Share2, shield: ShieldCheck, home: Home, clock: Clock,
  star: Star, link: Link2, settings: Settings, lock: Lock, minimize: Minimize2,
  scaling: Scaling, braces: Braces, letters: LetterText,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;
