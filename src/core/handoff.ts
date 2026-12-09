"use client";

/**
 * Passes files from one tool to the next when the user picks "Send to…".
 * Kept in memory only: it survives client-side navigation, never touches
 * storage and disappears on reload.
 */
let pending: { toolId: string; files: File[] } | null = null;

export function handOff(toolId: string, files: File[]) {
  pending = { toolId, files };
}

/** Take the files waiting for this tool, if any (only once). */
export function takeHandoff(toolId: string): File[] | null {
  if (pending?.toolId !== toolId) return null;
  const files = pending.files;
  pending = null;
  return files;
}
