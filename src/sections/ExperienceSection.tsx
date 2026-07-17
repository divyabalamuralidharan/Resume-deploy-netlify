import { motion } from "framer-motion";
import { AnimatedSection } from "../components/AnimatedSection";
import { SectionHeading } from "../components/SectionHeading";
import { portfolioData } from "../constants/portfolioData";

export const ExperienceSection = () => {
  return (
    <AnimatedSection
      id="experience"
      className="px-5 py-20 md:px-8"
      variant="left"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience"
          title="Career Timeline"
          description="Impact-driven delivery across software engineering, product collaboration, and cloud-enabled platforms."
        />

        <div className="relative mx-auto max-w-4xl border-l border-sky-300/70 pl-8 dark:border-sky-500/40">
          {portfolioData.experience.map((item, index) => (
            <motion.article
              key={`${item.company}-${item.role}`}
              className="relative mb-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/35 dark:border-slate-800 dark:bg-slate-900"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <span className="absolute -left-[41px] top-8 h-4 w-4 rounded-full border-4 border-white bg-blue-600 dark:border-slate-950" />
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-sky-600 dark:text-sky-300">
                {item.duration}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900 dark:text-white">
                {item.role}
              </h3>
              <p className="text-slate-500 dark:text-slate-300">
                {item.company}
              </p>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                    Responsibilities
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                    {item.responsibilities.map((responsibility) => (
                      <li
                        key={responsibility}
                        className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70"
                      >
                        {responsibility}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                    Key Achievements
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                    {item.achievements.map((achievement) => (
                      <li
                        key={achievement}
                        className="rounded-xl bg-sky-50 p-3 dark:bg-sky-500/10"
                      >
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};
