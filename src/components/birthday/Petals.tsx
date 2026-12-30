import { motion, useReducedMotion } from "framer-motion";
import { useMounted } from "@/hooks/use-mounted";
import { seeded } from "@/lib/seed";

/** Rose petals drifting down over the whole page. */
export function Petals({ count = 16 }: { count?: number }) {
  const mounted = useMounted();
  const reduce = useReducedMotion();
  if (!mounted || reduce) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {Array.from({ length: count }, (_, i) => {
        const left = seeded(i, 1) * 100;
        const size = 14 + seeded(i, 2) * 16;
        const duration = 13 + seeded(i, 3) * 11;
        const delay = seeded(i, 4) * 14;
        const drift = 30 + seeded(i, 5) * 70;
        const spin = (seeded(i, 6) > 0.5 ? 1 : -1) * (220 + seeded(i, 7) * 260);
        return (
          <motion.svg
            key={i}
            viewBox="0 0 24 28"
            width={size}
            height={size * 1.15}
            // fewer petals on phones
            className={`absolute -top-10 ${i >= 8 ? "hidden sm:block" : ""}`}
            style={{ left: `${left}%`, opacity: 0.55 + seeded(i, 8) * 0.4, willChange: "transform" }}
            initial={{ y: "-5vh", x: 0, rotate: 0 }}
            animate={{ y: "112vh", x: [0, drift, -drift * 0.5, drift * 0.6], rotate: spin }}
            transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
          >
            <defs>
              <radialGradient id={`petal-${i}`} cx="35%" cy="30%" r="80%">
                <stop offset="0%" style={{ stopColor: "var(--blush)" }} />
                <stop offset="55%" style={{ stopColor: "var(--rose)" }} />
                <stop offset="100%" style={{ stopColor: "var(--burgundy)" }} />
              </radialGradient>
            </defs>
            <path
              d="M12 1 C20 4 24 14 17 24 C15 27 9 27 7 24 C0 14 4 4 12 1 Z"
              fill={`url(#petal-${i})`}
            />
            <path
              d="M12 3 C13 10 13 18 12 25"
              fill="none"
              style={{ stroke: "var(--burgundy)" }}
              strokeOpacity="0.25"
              strokeWidth="0.6"
            />
          </motion.svg>
        );
      })}
    </div>
  );
}
