import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { ProjectItem } from "../types/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const repoLinks =
    project?.repoLinks ??
    (project?.repoUrl ? [{ label: "Repository", href: project.repoUrl }] : []);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center bg-slate-900/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
        >
          <motion.article
            className="relative w-full max-w-2xl rounded-2xl border border-sky-200/40 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full border border-slate-300 p-2 text-slate-600 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-300"
              aria-label="Close project details"
            >
              <X size={16} />
            </button>

            <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              {project.title}
            </h3>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-sky-300/60 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 dark:border-sky-500/40 dark:bg-sky-500/10 dark:text-sky-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              Business Impact
            </p>
            <p className="mt-2 text-slate-700 dark:text-slate-200">
              {project.impact}
            </p>

            {repoLinks.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {repoLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block rounded-full border border-sky-300 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 transition hover:border-sky-500 hover:text-sky-800 dark:border-sky-500/40 dark:bg-sky-500/10 dark:text-sky-200"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ) : null}

            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {project.responsibilities.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.article>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
