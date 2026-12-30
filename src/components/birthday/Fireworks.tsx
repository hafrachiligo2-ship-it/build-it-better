import { motion, useReducedMotion } from "framer-motion";
import { seeded } from "@/lib/seed";

const BURSTS = [
  { x: 18, y: 22, delay: 0, radius: 110 },
  { x: 80, y: 18, delay: 0.9, radius: 130 },
  { x: 50, y: 12, delay: 1.8, radius: 150 },
  { x: 30, y: 40, delay: 2.6, radius: 90 },
  { x: 72, y: 42, delay: 3.4, radius: 100 },
];
const SPARKS = 16;

/** Golden fireworks; only rendered while `active` so they don't run off-screen. */
export function Fireworks({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  if (!active || reduce) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {BURSTS.map((burst, b) => (
        <div
          key={b}
          className={`absolute ${b >= 3 ? "hidden sm:block" : ""}`}
          style={{ left: `${burst.x}%`, top: `${burst.y}%` }}
        >
          {Array.from({ length: SPARKS }, (_, i) => {
            const angle = (i / SPARKS) * Math.PI * 2;
            const reach = burst.radius * (0.7 + seeded(i + b * 20, 21) * 0.5);
            return (
              <motion.span
                key={i}
                className={`shadow-glow absolute size-1.5 rounded-full ${i % 3 === 0 ? "bg-blush" : "bg-gold"}`}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.3 }}
                animate={{
                  x: Math.cos(angle) * reach,
                  y: Math.sin(angle) * reach + 40,
                  opacity: [0, 1, 1, 0],
                  scale: [0.3, 1.2, 0.8, 0.2],
                }}
                transition={{
                  duration: 2,
                  delay: burst.delay,
                  repeat: Infinity,
                  repeatDelay: 2.4,
                  ease: [0.1, 0.7, 0.3, 1],
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
