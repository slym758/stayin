"use client";

import { get, set } from "idb-keyval";
import { useSyncExternalStore } from "react";

/**
 * Small per-browser store for favorites, recent tools and preferences.
 * Lives in IndexedDB; if that is blocked (private mode, disabled storage)
 * everything still works in memory for the current visit.
 */
type Shape = {
  favorites: string[];
  recent: { id: string; at: number }[];
};

const defaults: Shape = { favorites: [], recent: [] };
const state: Shape = { ...defaults };
const listeners = new Set<() => void>();
let loaded: Promise<void> | null = null;

function emit() {
  for (const l of listeners) l();
}

function load(): Promise<void> {
  loaded ??= (async () => {
    try {
      for (const key of Object.keys(defaults) as (keyof Shape)[]) {
        const value = await get(`stayin:${key}`);
        if (value !== undefined) (state as Record<string, unknown>)[key] = value;
      }
    } catch {
      /* storage unavailable: keep in-memory defaults */
    }
    emit();
  })();
  return loaded;
}

async function save<K extends keyof Shape>(key: K, value: Shape[K]) {
  state[key] = value;
  emit();
  try {
    await set(`stayin:${key}`, value);
  } catch {
    /* ignore: value still lives in memory */
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  void load();
  return () => listeners.delete(listener);
}

export function useStore<K extends keyof Shape>(key: K): Shape[K] {
  return useSyncExternalStore(
    subscribe,
    () => state[key],
    () => defaults[key],
  );
}

export async function toggleFavorite(id: string) {
  await load();
  const has = state.favorites.includes(id);
  await save("favorites", has ? state.favorites.filter((f) => f !== id) : [id, ...state.favorites]);
}

const RECENT_LIMIT = 30;

export async function markRecent(id: string) {
  await load();
  const rest = state.recent.filter((r) => r.id !== id);
  await save("recent", [{ id, at: Date.now() }, ...rest].slice(0, RECENT_LIMIT));
}

export async function clearRecent() {
  await save("recent", []);
}
