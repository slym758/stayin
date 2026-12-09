import type { FormatKind } from "@/core/formats";
import type { IconName } from "@/core/icons";

/** Everything a tool tile needs, already in the page's language. Plain data for the client. */
export interface TileData {
  id: string;
  name: string;
  summary: string;
  icon: IconName;
  href: string;
  featured: boolean;
  chainable: boolean;
  kind: FormatKind;
  from: string[];
  to: string[];
}
