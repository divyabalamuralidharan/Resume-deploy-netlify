import { motion } from "framer-motion";
import { useState } from "react";
import { AnimatedSection } from "../components/AnimatedSection";
import { ProjectModal } from "../components/ProjectModal";
import { SectionHeading } from "../components/SectionHeading";
import { portfolioData } from "../constants/portfolioData";
import type { ProjectItem } from "../types/portfolio";

export const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  return (
    <>
      <AnimatedSection
        id="projects"
        className="px-5 py-20 md:px-8"
        variant="right"
      >
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Projects"
            title="Selected Work"
            description="Production-oriented initiatives built for real users and measurable business outcomes."
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {portfolioData.projects.map((project, index) => {
              const primaryRepoLink =
                project.repoLinks?.[0]?.href ?? project.repoUrl;

              return (
                <motion.article
                  key={project.title}
                  className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/40 transition hover:-translate-y-2 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:shadow-none"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                >
                  <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-sky-300/60 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700 dark:border-sky-500/40 dark:bg-sky-500/10 dark:text-sky-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 text-sm text-slate-700 dark:text-slate-200">
                    {project.impact}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-6 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition group-hover:border-sky-500 group-hover:text-sky-600 dark:border-slate-700 dark:text-slate-100"
                  >
                    View Details
                  </button>

                  {primaryRepoLink ? (
                    <a
                      href={primaryRepoLink}
                      target="_blank"
                      rel="noreferrer"
                      className="ml-3 mt-6 inline-block rounded-full border border-sky-300 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-700 transition hover:border-sky-500 hover:text-sky-800 dark:border-sky-500/40 dark:bg-sky-500/10 dark:text-sky-200"
                    >
                      View Repo
                    </a>
                  ) : null}
                </motion.article>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
};
