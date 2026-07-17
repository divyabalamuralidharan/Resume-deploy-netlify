import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  sections: string[];
}

export const Navbar = ({ sections }: NavbarProps) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.4 },
    );

    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [sections]);

  const handleNavigate = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/75 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/70">
      <nav className="mx-auto flex h-18 w-full max-w-6xl items-center justify-between px-5 md:px-8">
        <button
          type="button"
          onClick={() => handleNavigate("hero")}
          className="font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-white"
        >
          Divya Portfolio
        </button>

        <div className="hidden items-center gap-2 md:flex">
          {sections.map((sectionId) => (
            <button
              key={sectionId}
              type="button"
              onClick={() => handleNavigate(sectionId)}
              className={`rounded-full px-3 py-2 text-sm font-medium capitalize transition ${
                active === sectionId
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              {sectionId === "hero" ? "Home" : sectionId}
            </button>
          ))}
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="rounded-full border border-slate-300 p-2 text-slate-700 dark:border-slate-700 dark:text-slate-100"
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white px-5 py-3 dark:border-slate-800 dark:bg-slate-950 md:hidden"
          >
            <div className="grid gap-2">
              {sections.map((sectionId) => (
                <button
                  key={sectionId}
                  type="button"
                  onClick={() => handleNavigate(sectionId)}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-left text-sm capitalize text-slate-700 dark:border-slate-800 dark:text-slate-200"
                >
                  {sectionId === "hero" ? "Home" : sectionId}
                </button>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
};
