import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { portfolioData } from "../constants/portfolioData";
import { AnimatedSection } from "../components/AnimatedSection";
import { SectionHeading } from "../components/SectionHeading";

interface CounterProps {
  value: number;
  suffix?: string;
}

const Counter = ({ value, suffix = "" }: CounterProps) => {
  const motionValue = useMotionValue(0);
  const rounded = useTransform(() => Math.round(motionValue.get()));
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.6 });

  useEffect(() => {
    if (!inView) {
      return;
    }

    const controls = animate(motionValue, value, {
      duration: 1.2,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [inView, motionValue, value]);

  return (
    <span
      ref={ref}
      className="font-display text-4xl font-semibold text-slate-900 dark:text-white"
    >
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
};

export const AboutSection = () => {
  return (
    <AnimatedSection id="about" className="px-5 py-20 md:px-8" variant="up">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About"
          title="Engineering with Product Thinking"
          description={portfolioData.summary}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {portfolioData.metrics.map((metric) => (
            <article
              key={metric.label}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/45 transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 dark:shadow-none"
            >
              <Counter value={metric.value} suffix={metric.suffix} />
              <p className="mt-3 text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                {metric.label}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {portfolioData.strengths.map((strength) => (
            <div
              key={strength}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
            >
              {strength}
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};
