"use client";

import { createContext, useContext } from "react";

export interface ShellState {
  openSearch: () => void;
  openDrawer: () => void;
}

export const ShellContext = createContext<ShellState>({
  openSearch: () => {},
  openDrawer: () => {},
});
export const useShell = () => useContext(ShellContext);
