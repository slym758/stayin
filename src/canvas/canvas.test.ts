import { describe, expect, it } from "vitest";
import {
  boundsOf,
  boxFromPoints,
  normAngle,
  rotate,
  simplify,
  snapAngle,
  toRad,
} from "./math";
import { fitBox, stepZoom, toScreen, toWorldPoint, zoomAt } from "./camera";
import { History } from "./history";
import {
  createDoc,
  duplicateNodes,
  fitInside,
  moveToIndex,
  pathNode,
  reorder,
  shapeNode,
} from "./scene";
import {
  hitTest,
  moveEndpoint,
  nodeBounds,
  resizeBox,
  rotateNodes,
  scaleNodes,
} from "./geometry";
import { snapMove } from "./snap";
import { wrapText } from "./text";

const close = (a: number, b: number) => expect(a).toBeCloseTo(b, 6);

describe("math", () => {
  it("rotates and bounds", () => {
    const p = rotate({ x: 1, y: 0 }, Math.PI / 2);
    close(p.x, 0);
    close(p.y, 1);
    expect(
      boundsOf([
        { x: 3, y: 1 },
        { x: -1, y: 5 },
      ]),
    ).toEqual({ x: -1, y: 1, w: 4, h: 4 });
    expect(boxFromPoints({ x: 5, y: 5 }, { x: 1, y: 2 })).toEqual({
      x: 1,
      y: 2,
      w: 4,
      h: 3,
    });
  });
  it("normalises and snaps angles", () => {
    close(normAngle(3 * Math.PI), Math.PI);
    close(snapAngle(toRad(44), toRad(15)), toRad(45));
    close(snapAngle(toRad(1), null), 0);
    close(snapAngle(toRad(20), null), toRad(20));
  });
  it("simplifies a straight run", () => {
    const pts = Array.from({ length: 20 }, (_, i) => ({ x: i, y: 0 }));
    expect(simplify(pts, 0.5)).toHaveLength(2);
  });
});

describe("camera", () => {
  it("round-trips points and keeps the cursor point when zooming", () => {
    const cam = { x: 40, y: -10, zoom: 2 };
    const w = toWorldPoint(cam, toScreen(cam, { x: 7, y: 9 }));
    close(w.x, 7);
    close(w.y, 9);
    const at = { x: 300, y: 200 };
    const before = toWorldPoint(cam, at);
    const after = toWorldPoint(zoomAt(cam, 5, at), at);
    close(after.x, before.x);
    close(after.y, before.y);
  });
  it("fits and steps", () => {
    const c = fitBox({ x: 0, y: 0, w: 1000, h: 500 }, 600, 400, 50);
    close(c.zoom, 0.5);
    close(c.x, 50);
    close(c.y, 75);
    expect(stepZoom(1, 1)).toBe(1.25);
    expect(stepZoom(1, -1)).toBe(0.75);
  });
});

describe("history", () => {
  it("merges same-key changes and undoes in order", () => {
    const h = new History<number>();
    h.push(0, "move", 1000);
    h.push(1, "move", 1200);
    h.push(2, null, 1300);
    expect(h.undo(3)).toBe(2);
    expect(h.undo(2)).toBe(0);
    expect(h.canUndo).toBe(false);
    expect(h.redo(0)).toBe(2);
  });
});

describe("scene", () => {
  const doc = () => {
    const d = createDoc(100, 100);
    const a = { ...shapeNode("rect", { x: 0, y: 0, w: 10, h: 10 }), id: "a" };
    const b = { ...shapeNode("rect", { x: 20, y: 0, w: 10, h: 10 }), id: "b" };
    const c = {
      ...shapeNode("ellipse", { x: 40, y: 0, w: 10, h: 10 }),
      id: "c",
    };
    return { ...d, nodes: [a, b, c] };
  };
  const ids = (d: { nodes: { id: string }[] }) =>
    d.nodes.map((n) => n.id).join("");
  it("reorders", () => {
    expect(ids(reorder(doc(), ["a"], "front"))).toBe("bca");
    expect(ids(reorder(doc(), ["c"], "back"))).toBe("cab");
    expect(ids(reorder(doc(), ["a"], "forward"))).toBe("bac");
    expect(ids(reorder(doc(), ["c"], "backward"))).toBe("acb");
    expect(ids(moveToIndex(doc(), "a", 2))).toBe("bca");
  });
  it("duplicates with an offset and new ids", () => {
    const r = duplicateNodes(doc(), ["a"], 8);
    expect(r.doc.nodes).toHaveLength(4);
    expect(r.ids[0]).not.toBe("a");
    expect(r.doc.nodes[r.doc.nodes.length - 1].x).toBe(8);
  });
  it("fits items inside the artboard", () => {
    expect(fitInside({ width: 1000, height: 1000 }, 2000, 1000)).toEqual({
      x: 100,
      y: 300,
      w: 800,
      h: 400,
    });
  });
  it("builds paths in local space", () => {
    const p = pathNode("line", [10, 20, 50, 80], { color: "#000", width: 2 });
    expect([p.x, p.y, p.w, p.h]).toEqual([10, 20, 40, 60]);
    expect(p.points).toEqual([0, 0, 40, 60]);
  });
});

describe("geometry", () => {
  const box = { x: 0, y: 0, w: 100, h: 50 };
  const free = { keepRatio: false, fromCenter: false };
  it("resizes from a corner keeping the opposite corner", () => {
    expect(resizeBox(box, 0, "se", { x: 150, y: 80 }, free)).toEqual({
      x: 0,
      y: 0,
      w: 150,
      h: 80,
    });
    expect(resizeBox(box, 0, "nw", { x: -20, y: -10 }, free)).toEqual({
      x: -20,
      y: -10,
      w: 120,
      h: 60,
    });
  });
  it("keeps the ratio and resizes from the centre", () => {
    const r = resizeBox(
      box,
      0,
      "se",
      { x: 200, y: 60 },
      { ...free, keepRatio: true },
    );
    close(r.w / r.h, 2);
    expect(r.w).toBe(200);
    const c = resizeBox(
      box,
      0,
      "e",
      { x: 75, y: 25 },
      { ...free, fromCenter: true },
    );
    expect(c).toEqual({ x: 25, y: 0, w: 50, h: 50 });
  });
  it("keeps the anchor fixed on rotated boxes", () => {
    const r = resizeBox(box, Math.PI / 2, "e", { x: 50, y: 125 }, free);
    // Rotated 90°: the west edge's midpoint (50, -25) stays.
    const cx = r.x + r.w / 2;
    const cy = r.y + r.h / 2;
    close(cx, 50);
    close(cy - r.w / 2, -25);
  });
  it("hits the top-most node and honours rotation", () => {
    const a = { ...shapeNode("rect", { x: 0, y: 0, w: 50, h: 50 }), id: "a" };
    const b = { ...shapeNode("rect", { x: 25, y: 25, w: 50, h: 50 }), id: "b" };
    const nodes = [a, b];
    expect(hitTest(nodes, { x: 30, y: 30 }, 0)?.id).toBe("b");
    expect(hitTest(nodes, { x: 5, y: 5 }, 0)?.id).toBe("a");
    expect(hitTest(nodes, { x: 95, y: 95 }, 0)).toBeFalsy();
    const thin = {
      ...shapeNode("rect", { x: 0, y: 45, w: 100, h: 10 }),
      id: "t",
      rotation: Math.PI / 2,
    };
    expect(hitTest([thin], { x: 50, y: 10 }, 0)?.id).toBe("t");
    expect(hitTest([thin], { x: 10, y: 50 }, 0)).toBeFalsy();
  });
  it("scales and rotates groups", () => {
    const a = shapeNode("rect", { x: 0, y: 0, w: 10, h: 10 });
    const b = shapeNode("rect", { x: 90, y: 90, w: 10, h: 10 });
    const [sa, sb] = scaleNodes(
      [a, b],
      { x: 0, y: 0, w: 100, h: 100 },
      { x: 0, y: 0, w: 200, h: 200 },
    );
    expect(nodeBounds(sa)).toEqual({ x: 0, y: 0, w: 20, h: 20 });
    expect(nodeBounds(sb)).toEqual({ x: 180, y: 180, w: 20, h: 20 });
    const [ra] = rotateNodes([a], { x: 50, y: 50 }, Math.PI);
    close(ra.x, 90);
    close(ra.y, 90);
    close(ra.rotation, Math.PI);
  });
  it("moves a line endpoint", () => {
    const l = pathNode("line", [0, 0, 10, 10], { color: "#000", width: 2 });
    const m = moveEndpoint(l, "p1", { x: 30, y: -10 });
    expect([m.x, m.y, m.w, m.h]).toEqual([0, -10, 30, 10]);
    expect(m.points).toEqual([0, 10, 30, 0]);
  });
});

describe("snap", () => {
  it("snaps to the nearest edge or centre within the threshold", () => {
    const r = snapMove(
      { x: 97, y: 0, w: 10, h: 10 },
      [{ x: 0, y: 200, w: 100, h: 100 }],
      5,
    );
    expect(r.dx).toBe(-2); // centre 102 → edge 100
    expect(r.dy).toBe(0);
    expect(r.guides.some((g) => g.axis === "x" && g.at === 100)).toBe(true);
    expect(
      snapMove(
        { x: 120, y: 0, w: 10, h: 10 },
        [{ x: 0, y: 0, w: 100, h: 1000 }],
        5,
      ).dx,
    ).toBe(0);
  });
});

describe("text", () => {
  const m = (s: string) => s.length * 10;
  it("wraps words, keeps line breaks and splits long words", () => {
    expect(wrapText(m, "aa bb cc", 50)).toEqual(["aa bb", "cc"]);
    expect(wrapText(m, "a\n\nb", 100)).toEqual(["a", "", "b"]);
    expect(wrapText(m, "abcdefgh", 30)).toEqual(["abc", "def", "gh"]);
  });
});
