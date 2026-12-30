import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useState } from "react";
import { birthday } from "@/content/birthday";
import { SectionHeading } from "./SectionHeading";

function ReasonCard({ message, index, open, onToggle }: { message: string; index: number; open: boolean; onToggle: () => void }) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: (index % 5) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-label={open ? `Reason ${index + 1}: ${message}` : `Open reason ${index + 1}`}
        whileHover={{ y: -6 }}
        whileTap={{ scale: 0.97 }}
        className="relative block aspect-[4/5] w-full rounded-xl outline-hidden [perspective:1000px] focus-visible:ring-3 focus-visible:ring-gold"
      >
        <motion.span
          className="relative block size-full [transform-style:preserve-3d]"
          initial={false}
          animate={{ rotateY: open ? 180 : 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* sealed envelope */}
          <span className="bg-envelope absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-xl border border-gold/35 shadow-paper [backface-visibility:hidden]">
            <svg aria-hidden viewBox="0 0 100 125" preserveAspectRatio="none" className="absolute inset-0 size-full text-gold/40">
              <path d="M0 0 L50 62 L100 0" fill="none" stroke="currentColor" strokeWidth="0.6" />
              <path d="M0 125 L50 62 L100 125" fill="none" stroke="currentColor" strokeWidth="0.4" opacity="0.5" />
            </svg>
            <span className="shadow-rose relative flex size-11 items-center justify-center rounded-full bg-rose text-primary-foreground sm:size-12">
              <Heart className="size-5 fill-current" aria-hidden />
            </span>
            <span className="relative mt-3 font-display text-sm italic tracking-widest text-gold-soft">No. {number}</span>
          </span>
          {/* the message inside */}
          <span className="absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-gold/50 bg-paper p-3 text-center shadow-paper [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-4">
            <Heart className="size-4 fill-current text-rose" aria-hidden />
            <span className="mt-2 font-display text-base font-medium italic leading-snug text-ink sm:text-lg">
              {message}
            </span>
          </span>
        </motion.span>
      </motion.button>
    </motion.div>
  );
}

export function Reasons() {
  const [opened, setOpened] = useState<ReadonlySet<number>>(new Set());
  const [seen, setSeen] = useState<ReadonlySet<number>>(new Set());

  const toggle = (i: number) => {
    setOpened((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
    setSeen((prev) => new Set(prev).add(i));
  };

  return (
    <section className="bg-velvet relative px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Reasons I love you"
        title={`${birthday.reasons.length} Little Love Notes`}
        text="Open each one. Every single word is true."
      />
      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5 lg:grid-cols-5">
        {birthday.reasons.map((message, i) => (
          <ReasonCard key={i} message={message} index={i} open={opened.has(i)} onToggle={() => toggle(i)} />
        ))}
      </div>
      <p className="mt-10 text-center text-sm uppercase tracking-[0.3em] text-gold" aria-live="polite">
        {seen.size} of {birthday.reasons.length} opened
      </p>
    </section>
  );
}
