import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";
import { birthday } from "@/content/birthday";
import { Particles } from "./Particles";

export function Reveal() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const letters = Array.from(birthday.wifeName);

  return (
    <section ref={ref} className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6 py-24">
      <motion.img
        src={birthday.reveal.background}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 size-full scale-110 object-cover"
        style={{ y: bgY }}
      />
      <div aria-hidden className="absolute inset-0 bg-wine/20" />
      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-wine/50 via-transparent to-background" />
      <Particles count={18} />

      <motion.div style={{ y: textY }} className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          animate={{ opacity: 1, letterSpacing: "0.45em" }}
          transition={{ duration: 1.6, delay: 0.6 }}
          className="text-xs font-medium uppercase text-gold sm:text-sm"
        >
          {birthday.birthdayDate}
        </motion.p>

        <h1 className="mt-6">
          <motion.span
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-glow block font-display text-3xl font-medium tracking-[0.12em] text-cream sm:text-4xl md:text-5xl"
          >
            {birthday.reveal.heading}
          </motion.span>
          <span className="mt-4 block font-script text-7xl leading-tight sm:text-8xl md:text-9xl" aria-label={birthday.wifeName}>
            {letters.map((letter, i) => (
              <motion.span
                key={i}
                aria-hidden
                className="text-gold-gradient inline-block px-[0.04em] pb-4"
                initial={{ opacity: 0, y: 40, rotate: -8 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 0.9, delay: 1.9 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
              >
                {letter}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 2.2 + letters.length * 0.14 }}
          className="mx-auto mt-6 max-w-2xl font-display text-xl italic leading-relaxed text-cream/90 sm:text-2xl"
        >
          {birthday.reveal.message}
        </motion.p>
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-gold"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 4, duration: 1 }, y: { duration: 2.4, repeat: Infinity, ease: "easeInOut" } }}
      >
        <ChevronDown className="size-6" />
      </motion.div>
    </section>
  );
}
