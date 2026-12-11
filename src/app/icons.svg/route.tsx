import { isValidElement, type ReactNode } from "react";
import { icons, type IconName } from "@/core/icons";
import { GLYPHS } from "@/components/ui/glyphs";

/** Every tool and category icon as one cacheable SVG sprite (see components/ui/Icon). */
export const dynamic = "force-static";

type Node = [string, Record<string, string | number>];

const kebab = (k: string) => k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const esc = (v: string | number) =>
  String(v)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");

function tag([name, attrs]: Node) {
  const a = Object.entries(attrs)
    .filter(([k]) => k !== "key" && k !== "children")
    .map(([k, v]) => ` ${kebab(k)}="${esc(v)}"`)
    .join("");
  return `<${name}${a}/>`;
}

/** The plain shapes inside a JSX glyph (fragments of <path>, <circle>…). */
function glyphNodes(node: ReactNode): Node[] {
  if (Array.isArray(node)) return node.flatMap(glyphNodes);
  if (!isValidElement(node)) return [];
  const props = node.props as Record<string, unknown> & {
    children?: ReactNode;
  };
  if (typeof node.type === "string") return [[node.type, props as Node[1]]];
  return glyphNodes(props.children);
}

/** The shapes of a library icon, read from the data it was built from. */
function libraryNodes(name: IconName): Node[] {
  const component = icons[name] as unknown as {
    render: (p: object, ref: null) => { props: { icon: { node: Node[] } } };
  };
  return component.render({}, null).props.icon.node;
}

export function GET() {
  const symbols = (Object.keys(icons) as IconName[]).map((name) => {
    const nodes = GLYPHS[name] ? glyphNodes(GLYPHS[name]) : libraryNodes(name);
    return `<symbol id="${name}" viewBox="0 0 24 24">${nodes.map(tag).join("")}</symbol>`;
  });
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join("")}</svg>`,
    {
      headers: { "Content-Type": "image/svg+xml" },
    },
  );
}
