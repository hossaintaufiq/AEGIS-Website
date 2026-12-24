"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY, type Theme } from "@/config/theme";

const subscribe = (notify: () => void) => {
  const watcher = new MutationObserver(notify);
  watcher.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => watcher.disconnect();
};
const current = (): Theme => (document.documentElement.dataset.theme === "matrix" ? "matrix" : "amber");

/** The theme in use, read from <html data-theme>. Works inside the 3D canvas too. */
export const useTheme = () => useSyncExternalStore<Theme>(subscribe, current, () => "amber");

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem(THEME_KEY, theme); } catch { /* storage blocked: the choice lasts for this page */ }
}
