import { motion } from "framer-motion";

export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-2xl text-center"
    >
      <p className="text-xs font-medium uppercase tracking-[0.4em] text-gold">{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl font-medium text-cream sm:text-5xl md:text-6xl">{title}</h2>
      <div className="mx-auto mt-6 flex items-center justify-center gap-3" aria-hidden>
        <span className="h-px w-14 bg-gold/50" />
        <span className="size-1.5 rotate-45 bg-gold" />
        <span className="h-px w-14 bg-gold/50" />
      </div>
      {text ? <p className="mt-6 text-base font-light leading-relaxed text-muted-foreground sm:text-lg">{text}</p> : null}
    </motion.div>
  );
}
