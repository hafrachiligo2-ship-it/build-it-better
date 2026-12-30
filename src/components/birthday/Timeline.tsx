import { motion, useScroll, useSpring } from "framer-motion";
import { Heart } from "lucide-react";
import { useRef } from "react";
import { birthday, type Milestone } from "@/content/birthday";
import { SectionHeading } from "./SectionHeading";

function Item({ milestone, index }: { milestone: Milestone; index: number }) {
  const flip = index % 2 === 1;
  return (
    <li className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 md:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)] md:gap-x-6">
      {/* marker */}
      <motion.div
        aria-hidden
        initial={{ scale: 0.4, opacity: 0.3 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-35% 0px -35% 0px" }}
        transition={{ type: "spring", stiffness: 220, damping: 14 }}
        className="shadow-glow col-start-1 row-start-1 mt-2 flex size-10 items-center justify-center justify-self-center rounded-full border border-gold bg-background text-gold md:col-start-2"
      >
        <Heart className="size-4 fill-current" />
      </motion.div>

      <motion.article
        initial={{ opacity: 0, y: 40, x: flip ? 30 : -30 }}
        whileInView={{ opacity: 1, y: 0, x: 0 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className={`col-start-2 row-start-1 min-w-0 ${flip ? "md:col-start-3 md:text-left" : "md:col-start-1 md:text-right"}`}
      >
        <p className="text-xs font-medium uppercase tracking-[0.35em] text-gold">{milestone.date}</p>
        <h3 className="mt-3 font-display text-3xl font-medium text-cream sm:text-4xl">{milestone.heading}</h3>
        <p className="mt-3 text-base font-light leading-relaxed text-muted-foreground">{milestone.description}</p>
      </motion.article>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={`col-start-2 mt-6 min-w-0 md:row-start-1 md:mt-0 ${flip ? "md:col-start-1" : "md:col-start-3"}`}
      >
        <div className="overflow-hidden rounded-lg border border-gold/25 shadow-paper">
          <img
            src={milestone.photo}
            alt={milestone.photoAlt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover transition-transform duration-[1600ms] ease-out hover:scale-105"
          />
        </div>
      </motion.div>
    </li>
  );
}

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 65%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section className="relative px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Our journey"
        title="The Story of Us"
        text="Every chapter led me closer to you."
      />
      <div ref={ref} className="relative mx-auto mt-20 max-w-5xl">
        {/* the connecting line: dim track + gold light that fills as you scroll */}
        <div aria-hidden className="absolute bottom-0 left-5 top-0 w-px -translate-x-1/2 bg-gold/15 md:left-1/2" />
        <motion.div
          aria-hidden
          style={{ scaleY: progress }}
          className="bg-gold-gradient shadow-glow absolute bottom-0 left-5 top-0 w-0.5 origin-top -translate-x-1/2 md:left-1/2"
        />
        <ol className="relative space-y-20 md:space-y-28">
          {birthday.milestones.map((m, i) => (
            <Item key={m.heading} milestone={m} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
