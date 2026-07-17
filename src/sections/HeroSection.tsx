import { motion } from "framer-motion";
import { Briefcase, Link, Mail } from "lucide-react";
import { portfolioData } from "../constants/portfolioData";
import { useTypingRole } from "../hooks/useTypingRole";

interface HeroSectionProps {
  onViewProjects: () => void;
  onContact: () => void;
}

export const HeroSection = ({
  onViewProjects,
  onContact,
}: HeroSectionProps) => {
  const { text, cursorVisible } = useTypingRole(portfolioData.typingRoles);
  const heroHeadline = `${portfolioData.fullName}|${portfolioData.designation}|Playwright Developer`;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center px-5 py-24 md:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="mb-3 text-sm font-semibold tracking-[0.08em] text-sky-600 dark:text-sky-300">
            {heroHeadline}
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl">
            {portfolioData.fullName}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
            {portfolioData.intro}
          </p>

          <p className="mt-8 h-9 text-xl font-semibold text-blue-600 dark:text-blue-300 md:text-2xl">
            {text}
            <span
              className={`${cursorVisible ? "opacity-100" : "opacity-0"} transition-opacity`}
            >
              |
            </span>
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onViewProjects}
              className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-blue-600/30 transition hover:-translate-y-1 hover:bg-blue-500"
            >
              View Projects
            </button>
            <a
              href={portfolioData.resumeFile}
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-1 hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-100"
              download
            >
              Download Resume
            </a>
            <button
              type="button"
              onClick={onContact}
              className="rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-1 hover:border-sky-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"
            >
              Contact Me
            </button>
          </div>

          <div className="mt-8 flex items-center gap-3">
            {portfolioData.contact.linkedin ? (
              <a
                href={portfolioData.contact.linkedin}
                className="rounded-full border border-slate-300 p-2 text-slate-700 transition hover:-translate-y-1 hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-100"
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <Briefcase size={18} />
              </a>
            ) : null}
            {portfolioData.contact.github ? (
              <a
                href={portfolioData.contact.github}
                className="rounded-full border border-slate-300 p-2 text-slate-700 transition hover:-translate-y-1 hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-100"
                aria-label="GitHub"
                target="_blank"
                rel="noreferrer"
              >
                <Link size={18} />
              </a>
            ) : null}
            <a
              href={`mailto:${portfolioData.contact.email}`}
              className="rounded-full border border-slate-300 p-2 text-slate-700 transition hover:-translate-y-1 hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-100"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.8 }}
          className="mx-auto w-full max-w-sm"
        >
          <div className="relative rounded-[2rem] border border-white/60 bg-gradient-to-br from-sky-200/80 via-blue-100 to-cyan-50 p-3 shadow-2xl shadow-blue-600/20 dark:border-slate-700 dark:from-sky-900/40 dark:via-blue-900/30 dark:to-slate-900">
            <div className="aspect-[4/5] rounded-[1.7rem] border border-white/70 bg-[linear-gradient(135deg,#0f172a_0%,#1d4ed8_52%,#38bdf8_100%)] p-6">
              <div className="flex h-full flex-col justify-between rounded-[1.2rem] border border-white/30 bg-slate-900/35 p-6 backdrop-blur">
                <p className="font-display text-xl text-white">
                  {portfolioData.fullName}
                </p>
                <p className="max-w-48 text-sm text-sky-100">
                  {portfolioData.designation}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
