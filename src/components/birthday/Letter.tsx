import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { birthday } from "@/content/birthday";
import { SectionHeading } from "./SectionHeading";

/** 0 sealed · 1 flap open · 2 letter sliding out · 3 letter unfolded */
type Stage = 0 | 1 | 2 | 3;

export function Letter() {
  const [stage, setStage] = useState<Stage>(0);
  const reduce = useReducedMotion();
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const open = () => {
    if (stage !== 0) return;
    if (reduce) {
      setStage(3);
      return;
    }
    setStage(1);
    timers.current.push(window.setTimeout(() => setStage(2), 900));
    timers.current.push(window.setTimeout(() => setStage(3), 2300));
  };

  const { greeting, paragraphs, closing } = birthday.letter;

  return (
    <section className="relative overflow-hidden px-6 py-24 sm:py-32">
      <SectionHeading eyebrow="The birthday letter" title="Words From My Heart" text="Sealed with love, written only for you." />

      <div className="mx-auto mt-10 flex min-h-[26rem] max-w-2xl items-center justify-center">
        <AnimatePresence mode="wait">
          {stage < 3 ? (
            <motion.div
              key="envelope"
              className="flex flex-col items-center pt-28"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              exit={{ opacity: 0, y: 60, scale: 0.85 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.button
                type="button"
                onClick={open}
                aria-label="Open the birthday letter"
                whileHover={stage === 0 ? { y: -6 } : {}}
                className="relative block aspect-[3/2] w-[min(84vw,26rem)] rounded-md outline-hidden [perspective:1200px] focus-visible:ring-3 focus-visible:ring-gold"
              >
                {/* inside of the envelope */}
                <span className="absolute inset-0 rounded-md bg-wine shadow-paper" />
                {/* the letter */}
                <motion.span
                  className="absolute inset-x-[6%] top-[8%] z-10 block h-[84%] rounded-sm bg-paper px-5 pt-5 shadow-paper"
                  animate={{ y: stage >= 2 ? "-62%" : "0%" }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="block font-hand text-lg text-ink">{greeting}</span>
                  <span className="mt-3 block h-px bg-ink/20" />
                  <span className="mt-3 block h-px w-4/5 bg-ink/20" />
                  <span className="mt-3 block h-px w-3/5 bg-ink/20" />
                </motion.span>
                {/* front pocket */}
                <span className="bg-envelope absolute inset-0 z-20 rounded-md [clip-path:polygon(0_0,50%_56%,100%_0,100%_100%,0_100%)]" />
                <svg aria-hidden viewBox="0 0 100 66.6" preserveAspectRatio="none" className="absolute inset-0 z-20 size-full text-gold/40">
                  <path d="M0 0 L50 37.3 L100 0" fill="none" stroke="currentColor" strokeWidth="0.4" />
                  <path d="M0 66.6 L42 31 M100 66.6 L58 31" fill="none" stroke="currentColor" strokeWidth="0.3" opacity="0.6" />
                </svg>
                {/* flap */}
                <motion.span
                  className="absolute inset-x-0 top-0 block h-[58%] origin-top bg-envelope brightness-125 [clip-path:polygon(0_0,100%_0,50%_100%)]"
                  style={{ zIndex: stage >= 2 ? 5 : 30 }}
                  animate={{ rotateX: stage >= 1 ? 180 : 0 }}
                  transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
                />
                {/* heart wax seal */}
                <motion.span
                  className="shadow-rose absolute left-1/2 top-[56%] z-40 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-rose/60 bg-rose text-primary-foreground"
                  animate={
                    stage >= 1
                      ? { scale: 0, opacity: 0 }
                      : { scale: [1, 1.07, 1], opacity: 1 }
                  }
                  transition={stage >= 1 ? { duration: 0.4 } : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Heart className="size-7 fill-current" aria-hidden />
                </motion.span>
              </motion.button>
              <p className="mt-8 text-xs uppercase tracking-[0.35em] text-gold">Tap the seal to open</p>
            </motion.div>
          ) : (
            <motion.article
              key="letter"
              className="relative w-full origin-top rounded-sm bg-paper px-7 py-10 shadow-paper [perspective:1200px] sm:px-14 sm:py-14"
              initial={{ opacity: 0, rotateX: -75, y: -30 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* fold creases */}
              <span aria-hidden className="absolute inset-x-0 top-1/3 h-px bg-ink/10" />
              <span aria-hidden className="absolute inset-x-0 top-2/3 h-px bg-ink/10" />
              <motion.div
                initial="hidden"
                animate="shown"
                variants={{ shown: { transition: { staggerChildren: 0.9, delayChildren: 1 } } }}
                className="relative font-hand text-2xl leading-relaxed text-ink sm:text-[1.7rem] sm:leading-[1.7]"
              >
                {[greeting, ...paragraphs].map((text, i) => (
                  <motion.p
                    key={i}
                    className={i === 0 ? "text-3xl font-semibold sm:text-4xl" : "mt-6"}
                    variants={{ hidden: { opacity: 0, y: 12 }, shown: { opacity: 1, y: 0, transition: { duration: 1.1 } } }}
                  >
                    {text}
                  </motion.p>
                ))}
                <motion.div
                  className="mt-10 text-right"
                  variants={{ hidden: { opacity: 0, y: 12 }, shown: { opacity: 1, y: 0, transition: { duration: 1.1 } } }}
                >
                  <p>{closing}</p>
                  <p className="mt-2 font-script text-4xl text-burgundy sm:text-5xl">{birthday.finale.signature}</p>
                </motion.div>
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
