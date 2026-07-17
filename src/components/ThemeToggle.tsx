import { MoonStar, SunMedium } from "lucide-react";
import { useThemeStore } from "../hooks/useThemeStore";

export const ThemeToggle = () => {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/70 bg-white/80 text-slate-700 backdrop-blur transition hover:scale-105 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <SunMedium size={18} /> : <MoonStar size={18} />}
    </button>
  );
};
