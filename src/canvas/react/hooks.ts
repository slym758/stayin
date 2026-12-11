"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Editor, type EditorOptions, type EditorState } from "../editor";
import { createDoc } from "../scene";
import type { CanvasDoc } from "../types";

/** One editor for the component's lifetime; disposed on unmount. */
export function useCanvasEditor(
  init?: () => CanvasDoc,
  options?: EditorOptions,
): Editor {
  const [editor] = useState(
    () => new Editor(init ? init() : createDoc(), options),
  );
  useEffect(() => () => editor.dispose(), [editor]);
  return editor;
}

/** Subscribes to the editor and returns its current state. */
export function useEditorState(editor: Editor): EditorState {
  return useSyncExternalStore(
    editor.subscribe,
    editor.getState,
    editor.getState,
  );
}
