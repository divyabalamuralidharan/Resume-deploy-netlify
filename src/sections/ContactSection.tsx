import { motion } from "framer-motion";
import { Briefcase, Link, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatedSection } from "../components/AnimatedSection";
import { SectionHeading } from "../components/SectionHeading";
import { portfolioData } from "../constants/portfolioData";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>();

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitted(true);
    reset();
    window.setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <AnimatedSection id="contact" className="px-5 py-20 md:px-8" variant="up">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let us Build Something Valuable"
          description="Open to product-focused engineering opportunities, consulting, and collaboration."
        />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
            <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              Contact Information
            </h3>
            <div className="mt-6 space-y-4 text-sm text-slate-700 dark:text-slate-200">
              <p className="flex items-center gap-3">
                <Mail size={16} /> {portfolioData.contact.email}
              </p>
              <p className="flex items-center gap-3">
                <Phone size={16} /> {portfolioData.contact.phone}
              </p>
              <p className="flex items-center gap-3">
                <MapPin size={16} /> {portfolioData.contact.location}
              </p>
              <a
                href={portfolioData.contact.linkedin}
                className="flex items-center gap-3 hover:text-sky-600"
              >
                <Briefcase size={16} /> LinkedIn
              </a>
              <a
                href={portfolioData.contact.github}
                className="flex items-center gap-3 hover:text-sky-600"
              >
                <Link size={16} /> GitHub
              </a>
            </div>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
            <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              Send a Message
            </h3>
            <form
              className="mt-5 grid gap-4"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
            >
              <input
                type="text"
                placeholder="Your Name"
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900"
                {...register("name", { required: "Name is required." })}
              />
              {errors.name ? (
                <p className="text-xs text-rose-500">{errors.name.message}</p>
              ) : null}

              <input
                type="email"
                placeholder="Your Email"
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900"
                {...register("email", {
                  required: "Email is required.",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email.",
                  },
                })}
              />
              {errors.email ? (
                <p className="text-xs text-rose-500">{errors.email.message}</p>
              ) : null}

              <input
                type="text"
                placeholder="Subject"
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900"
                {...register("subject", { required: "Subject is required." })}
              />
              {errors.subject ? (
                <p className="text-xs text-rose-500">
                  {errors.subject.message}
                </p>
              ) : null}

              <textarea
                rows={5}
                placeholder="Message"
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900"
                {...register("message", {
                  required: "Message is required.",
                  minLength: {
                    value: 20,
                    message: "Message should be at least 20 characters.",
                  },
                })}
              />
              {errors.message ? (
                <p className="text-xs text-rose-500">
                  {errors.message.message}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>

              {submitted ? (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm font-medium text-emerald-600"
                >
                  Message sent successfully.
                </motion.p>
              ) : null}
            </form>
          </article>
        </div>
      </div>
    </AnimatedSection>
  );
};
