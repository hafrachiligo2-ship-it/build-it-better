import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { birthday } from "@/content/birthday";
import { Fireworks } from "./Fireworks";
import { Particles } from "./Particles";

const DRIPS = [38, 62, 30, 70, 44, 58, 34];

function Tier({ className, children }: { className: string; children?: React.ReactNode }) {
  return (
    <div className={`relative mx-auto overflow-hidden rounded-t-xl ${className}`}>
      <div aria-hidden className="absolute inset-x-0 top-0 flex h-full items-start justify-around">
        {DRIPS.map((h, i) => (
          <span key={i} className="w-[11%] rounded-b-full bg-cream" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div aria-hidden className="absolute inset-x-0 top-0 h-[22%] bg-cream" />
      {children}
    </div>
  );
}

function Cake() {
  return (
    <div role="img" aria-label="A birthday cake with glowing candles" className="relative mx-auto w-64 sm:w-72">
      {/* candles */}
      <div className="relative z-10 flex items-end justify-center gap-5">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-col items-center">
            <motion.span
              className="shadow-glow block h-5 w-3 origin-bottom rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-linear-to-t from-gold to-cream"
              animate={{ scaleY: [1, 1.25, 0.9, 1.15, 1], scaleX: [1, 0.9, 1.08, 0.95, 1], opacity: [0.9, 1, 0.85, 1, 0.9] }}
              transition={{ duration: 1.3 + i * 0.17, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="block h-9 w-1.5 rounded-t-sm bg-linear-to-b from-gold-soft to-gold" />
          </div>
        ))}
      </div>
      <Tier className="h-14 w-[52%] bg-blush" />
      <Tier className="h-16 w-[76%] bg-rose" />
      <Tier className="h-20 w-full bg-burgundy">
        <span aria-hidden className="bg-gold-gradient absolute inset-x-0 bottom-3 h-0.5" />
      </Tier>
      <div aria-hidden className="bg-gold-gradient shadow-glow mx-auto h-2 w-[112%] -translate-x-[5.4%] rounded-full" />
      {/* candle glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-16 left-1/2 size-56 -translate-x-1/2 rounded-full bg-gold/25 blur-3xl"
        animate={{ opacity: [0.5, 0.9, 0.6, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

export function Finale() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.25 });

  return (
    <section ref={ref} className="bg-night relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 pb-32 pt-28 text-center">
      <Particles count={22} />
      <Fireworks active={inView} />

      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, scale: 0.85, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Cake />
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto mt-14 max-w-3xl"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.4 }}
        variants={{ shown: { transition: { staggerChildren: 0.7, delayChildren: 0.6 } } }}
      >
        <motion.h2
          variants={{ hidden: { opacity: 0, y: 30 }, shown: { opacity: 1, y: 0, transition: { duration: 1.2 } } }}
          className="text-glow font-script text-6xl leading-tight text-gold-soft sm:text-7xl md:text-8xl"
        >
          {birthday.finale.heading}
        </motion.h2>
        <motion.p
          variants={{ hidden: { opacity: 0, y: 30 }, shown: { opacity: 1, y: 0, transition: { duration: 1.4 } } }}
          className="mt-8 font-display text-2xl italic leading-relaxed text-cream sm:text-3xl md:text-4xl md:leading-snug"
        >
          “{birthday.finale.message}”
        </motion.p>
        <motion.p
          variants={{ hidden: { opacity: 0, scale: 0.9 }, shown: { opacity: 1, scale: 1, transition: { duration: 1.4 } } }}
          className="mt-10 font-script text-5xl text-gold sm:text-6xl"
        >
          {birthday.finale.signature}
        </motion.p>
      </motion.div>
    </section>
  );
}
