import { ArrowUp } from "lucide-react";
import { portfolioData } from "../constants/portfolioData";

export const FooterSection = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white/85 px-5 py-10 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70 md:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <div>
          <p className="font-display text-lg text-slate-900 dark:text-white">
            {portfolioData.fullName}
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {year} All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={portfolioData.contact.linkedin}
            className="text-sm text-slate-600 hover:text-sky-600 dark:text-slate-300"
          >
            LinkedIn
          </a>
          <a
            href={portfolioData.contact.github}
            className="text-sm text-slate-600 hover:text-sky-600 dark:text-slate-300"
          >
            GitHub
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1 rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-200"
          >
            Top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};
