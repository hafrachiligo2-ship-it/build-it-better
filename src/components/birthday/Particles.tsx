import { motion, useReducedMotion } from "framer-motion";
import { useMounted } from "@/hooks/use-mounted";
import { seeded } from "@/lib/seed";

/** Slow golden dust that fills its parent (parent must be `relative`). */
export function Particles({ count = 26 }: { count?: number }) {
  const mounted = useMounted();
  const reduce = useReducedMotion();
  if (!mounted || reduce) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => {
        const size = 2 + seeded(i, 11) * 4;
        const duration = 9 + seeded(i, 12) * 10;
        return (
          <motion.span
            key={i}
            className={`absolute rounded-full bg-gold shadow-glow ${i >= 14 ? "hidden sm:block" : ""}`}
            style={{
              left: `${seeded(i, 13) * 100}%`,
              top: `${seeded(i, 14) * 100}%`,
              width: size,
              height: size,
            }}
            initial={{ opacity: 0 }}
            animate={{
              y: [0, -60 - seeded(i, 15) * 80],
              x: [0, (seeded(i, 16) - 0.5) * 60],
              opacity: [0, 0.9, 0],
            }}
            transition={{
              duration,
              delay: seeded(i, 17) * 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}
