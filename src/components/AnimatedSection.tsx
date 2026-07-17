import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";
import { useInView } from "react-intersection-observer";

interface AnimatedSectionProps extends PropsWithChildren {
  id?: string;
  className?: string;
  variant?: "up" | "left" | "right" | "zoom";
  delay?: number;
}

const variantMap = {
  up: { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -32 }, visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 32 }, visible: { opacity: 1, x: 0 } },
  zoom: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1 },
  },
};

export const AnimatedSection = ({
  id,
  className,
  variant = "up",
  delay = 0,
  children,
}: AnimatedSectionProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
    rootMargin: "-40px 0px",
  });

  return (
    <motion.section
      id={id}
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variantMap[variant]}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
    >
      {children}
    </motion.section>
  );
};
