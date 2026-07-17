import { FileDown } from "lucide-react";
import { AnimatedSection } from "../components/AnimatedSection";
import { SectionHeading } from "../components/SectionHeading";
import { portfolioData } from "../constants/portfolioData";

export const ResumeSection = () => {
  return (
    <AnimatedSection id="resume" className="px-5 py-20 md:px-8" variant="up">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Resume"
          title="Professional Snapshot"
          description="Preview the resume directly and download the latest version for detailed review."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
            <iframe
              title="Resume Preview"
              src={portfolioData.resumePreviewFile}
              className="h-[480px] w-full rounded-2xl bg-slate-50 dark:bg-slate-800"
            />
          </div>

          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
            <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              Quick Summary
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {portfolioData.summary}
            </p>
            <p className="mt-5 text-sm text-slate-600 dark:text-slate-300">
              This portfolio is auto-generated from structured resume data and
              can be updated centrally.
            </p>
            <a
              href={portfolioData.resumeFile}
              download
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-1 hover:bg-blue-500"
            >
              <FileDown size={16} />
              Download Resume
            </a>
          </article>
        </div>
      </div>
    </AnimatedSection>
  );
};
