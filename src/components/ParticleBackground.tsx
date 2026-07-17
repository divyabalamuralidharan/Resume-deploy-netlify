import { motion } from "framer-motion";

const particles = Array.from({ length: 14 }).map((_, index) => ({
  id: index,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 2,
  duration: 7 + Math.random() * 8,
  size: 4 + Math.random() * 10,
}));

export const ParticleBackground = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.14),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(37,99,235,0.2),transparent_45%),radial-gradient(circle_at_50%_80%,rgba(15,23,42,0.08),transparent_45%)] dark:bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.14),transparent_40%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.2),transparent_35%),radial-gradient(circle_at_50%_80%,rgba(15,23,42,0.35),transparent_45%)]" />
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-sky-300/35 dark:bg-sky-300/25"
          style={{
            left: particle.left,
            width: particle.size,
            height: particle.size,
            bottom: "-40px",
          }}
          animate={{ y: [-10, -500], opacity: [0, 0.6, 0], x: [0, 18, -12] }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};
