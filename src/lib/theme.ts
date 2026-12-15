/**
 * Theme store: light | dark | system.
 * - The inline head script (theme-script.ts) sets the correct theme BEFORE first paint.
 * - This module takes over after hydration and is consumed with useSyncExternalStore.
 */
export type ThemePref = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

const KEY = "theme";
const listeners = new Set<() => void>();
let transitionTimer: ReturnType<typeof setTimeout> | undefined;

const prefersDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

export function readPref(): ThemePref {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
}

export const resolve = (p: ThemePref): ResolvedTheme =>
  p === "system" ? (prefersDark() ? "dark" : "light") : p;

function apply(pref: ThemePref, animate: boolean) {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (animate && !reduce) {
    root.classList.add("theme-transition");
    clearTimeout(transitionTimer);
    transitionTimer = setTimeout(() => root.classList.remove("theme-transition"), 400);
  }
  const theme = resolve(pref);
  root.dataset.theme = theme;
  root.dataset.themePref = pref;
  root.style.colorScheme = theme;
}

export function setPref(pref: ThemePref) {
  try {
    if (pref === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, pref);
  } catch {
    /* storage unavailable — theme still applies for this session */
  }
  apply(pref, true);
  listeners.forEach((l) => l());
}

export function subscribe(onChange: () => void) {
  listeners.add(onChange);
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const onSystem = () => {
    if (readPref() === "system") {
      apply("system", true);
      onChange();
    }
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) {
      apply(readPref(), true);
      onChange();
    }
  };
  mq.addEventListener("change", onSystem);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    mq.removeEventListener("change", onSystem);
    window.removeEventListener("storage", onStorage);
  };
}
