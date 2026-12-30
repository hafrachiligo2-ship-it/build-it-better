import { motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";
import { birthday } from "@/content/birthday";
import { Particles } from "./Particles";

const WORD_STEP = 0.085;

function Words({ text, delay, className }: { text: string; delay: number; className: string }) {
  const words = text.split(" ");
  return (
    <p className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-pre"
          initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: delay + i * WORD_STEP, ease: "easeOut" }}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </p>
  );
}

export function Intro({ onOpen }: { onOpen: () => void }) {
  const reduce = useReducedMotion();
  const [first = "", second = ""] = birthday.intro.lines;
  const fast = reduce === true;
  const firstDelay = fast ? 0 : 0.8;
  const secondDelay = fast ? 0 : firstDelay + first.split(" ").length * WORD_STEP + 1.4;
  const buttonDelay = fast ? 0 : secondDelay + second.split(" ").length * WORD_STEP + 1;

  // Warm up the next scene's backdrop while the words appear.
  useEffect(() => {
    const img = new Image();
    img.src = birthday.reveal.background;
  }, []);

  return (
    <motion.section
      className="bg-night relative flex min-h-dvh items-center justify-center overflow-hidden px-6 py-20"
      exit={{ opacity: 0, scale: 1.12, filter: "blur(10px)" }}
      transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
    >
      {/* soft ambient light */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 size-[42rem] max-w-none -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose/15 blur-3xl"
        animate={{ opacity: [0.5, 0.9, 0.5], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <Particles />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <Words
          text={first}
          delay={firstDelay}
          className="font-display text-2xl font-normal italic leading-relaxed text-cream sm:text-3xl md:text-4xl md:leading-relaxed"
        />
        <Words
          text={second}
          delay={secondDelay}
          className="text-gold-gradient mt-10 font-display text-2xl font-medium leading-snug sm:text-3xl md:text-4xl"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: buttonDelay, ease: "easeOut" }}
          className="mt-14"
        >
          <motion.button
            type="button"
            onClick={onOpen}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="bg-gold-gradient shadow-glow rounded-full px-8 py-4 text-sm font-medium uppercase tracking-[0.22em] text-accent-foreground outline-hidden transition-shadow focus-visible:ring-3 focus-visible:ring-cream sm:px-10 sm:text-base"
          >
            {birthday.intro.button}
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}
