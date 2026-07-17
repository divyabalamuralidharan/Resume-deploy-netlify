import { motion } from "framer-motion";
import { Award, BadgeCheck, Milestone, Trophy } from "lucide-react";
import { AnimatedSection } from "../components/AnimatedSection";
import { SectionHeading } from "../components/SectionHeading";
import { portfolioData } from "../constants/portfolioData";

const iconMap = {
  Certification: BadgeCheck,
  Award: Award,
  Recognition: Trophy,
  Milestone: Milestone,
};

export const AchievementsSection = () => {
  return (
    <AnimatedSection
      id="achievements"
      className="px-5 py-20 md:px-8"
      variant="zoom"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Achievements"
          title="Recognition and Growth"
          description="Milestones that reflect commitment to quality engineering and continuous improvement."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {portfolioData.achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.type];
            return (
              <motion.article
                key={achievement.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none"
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="inline-flex rounded-xl bg-sky-100 p-3 text-sky-700 dark:bg-sky-500/15 dark:text-sky-200">
                  <Icon size={18} />
                </div>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                  {achievement.type}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-white">
                  {achievement.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  {achievement.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
};
