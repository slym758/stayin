import type { Localized } from "@/i18n/config";
import type { IconName } from "./icons";

export type CategoryId =
  | "image" | "pdf" | "ai" | "data" | "developer" | "text" | "design"
  | "media" | "files" | "utilities" | "business" | "social" | "security";

export interface CategoryMeta {
  id: CategoryId;
  /** Pastel accent of the category; dark ink text must stay readable on it. */
  color: string;
  icon: IconName;
  slug: Localized;
  name: Localized;
  description: Localized;
}

/**
 * MIME patterns a tool accepts or produces, e.g. "image/*", "application/pdf",
 * "text/plain". Chains are only offered where a producer's output matches the
 * next tool's input.
 */
export type MimePattern = string;

/**
 * Everything the site needs to know about a tool WITHOUT loading its code:
 * menus, search, SEO pages, sitemap and chain suggestions all read this.
 * It must stay plain data (no functions, no JSX) so it can be passed from
 * server to client components and shipped cheaply for 500+ tools.
 */
export interface ToolMeta {
  id: string;
  category: CategoryId;
  icon: IconName;
  slug: Localized;
  name: Localized;
  /** One line shown in menus and cards. */
  summary: Localized;
  /** Words people type when looking for this tool (synonyms, file types). */
  keywords: Localized<string[]>;
  /** Short paragraphs for the "how it works" section, good for SEO. */
  howItWorks: Localized;
  io: {
    accepts: MimePattern[];
    /** Empty when the tool shows a result instead of making files. */
    produces: MimePattern[];
    multiple?: boolean;
  };
  /** Has a headless `run` in run.ts, so it can be used inside a chain. */
  chainable: boolean;
  /** Run `run` inside a Web Worker so the page never freezes. */
  worker?: boolean;
  featured?: boolean;
  /** Tools that use on-device AI models. */
  ai?: boolean;
}

export interface RunContext {
  onProgress?: (fraction: number) => void;
  signal?: AbortSignal;
}

/**
 * Headless tool logic. Takes files, returns files: text is just a
 * text/plain File, so every tool can feed every compatible next tool.
 */
export type ToolRun<O> = (files: File[], options: O, ctx?: RunContext) => Promise<File[]>;

export interface ToolRunModule<O = Record<string, unknown>> {
  defaults: O;
  run: ToolRun<O>;
}
