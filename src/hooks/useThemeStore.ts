import { create } from "zustand";

type Theme = "light" | "dark";

interface ThemeState {
  theme: Theme;
  initialized: boolean;
  initTheme: () => void;
  toggleTheme: () => void;
}

const STORAGE_KEY = "portfolio-theme";

const getPreferredTheme = (): Theme => {
  if (typeof window === "undefined") {
    return "light";
  }

  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") {
    return saved;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: "light",
  initialized: false,
  initTheme: () => {
    const theme = getPreferredTheme();
    document.documentElement.dataset.theme = theme;
    set({ theme, initialized: true });
  },
  toggleTheme: () => {
    const next = get().theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem(STORAGE_KEY, next);
    set({ theme: next });
  },
}));
