/**
 * Stayin canvas engine.
 *
 * Layers:
 * - math, geometry, snap, camera, history, scene, text: pure logic (unit tested)
 * - render, export, assets: drawing with the 2D canvas API
 * - editor: state, tools and input handling, framework-agnostic
 * - react/: hooks and ready-made UI (CanvasView, Toolbar, Inspector, LayersPanel, CanvasWorkspace)
 *
 * Typical use:
 *   const editor = useCanvasEditor(() => createDoc(1080, 1080));
 *   await editor.addImage(file, { asDocument: true });
 *   <CanvasWorkspace editor={editor} />
 *   const blob = await editor.exportImage({ type: "image/png" });
 */

export * from "./types";
export * from "./math";
export * from "./camera";
export * from "./scene";
export * from "./geometry";
export * from "./snap";
export * from "./text";
export { History } from "./history";
export { AssetStore, type Asset } from "./assets";
export { drawDoc, drawNode, filterString } from "./render";
export {
  exportDoc,
  exportName,
  type ExportOpts,
  type ExportType,
} from "./export";
export { Editor, type EditorOptions, type EditorState } from "./editor";
