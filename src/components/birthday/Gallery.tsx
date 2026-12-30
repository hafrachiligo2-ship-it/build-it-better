import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { birthday, type Photo } from "@/content/birthday";
import { SectionHeading } from "./SectionHeading";

const TILTS = [-4, 3, -2, 4, -3, 2];

function Polaroid({ photo, index, onOpen }: { photo: Photo; index: number; onOpen: () => void }) {
  const tilt = TILTS[index % TILTS.length] ?? 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* gentle floating */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6 + (index % 3), repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }}
      >
        <motion.button
          type="button"
          onClick={onOpen}
          aria-label={`Open photo: ${photo.caption}`}
          initial={false}
          style={{ rotate: tilt }}
          whileHover={{ rotate: 0, scale: 1.04, y: -6 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="group block w-full rounded-sm bg-paper p-3 pb-5 text-left shadow-paper outline-hidden focus-visible:ring-3 focus-visible:ring-gold sm:p-4 sm:pb-6"
        >
          <span className="block aspect-[4/5] overflow-hidden bg-blush">
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className="size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
            />
          </span>
          <span className="mt-4 block text-center font-hand text-xl leading-snug text-ink sm:text-2xl">
            {photo.caption}
          </span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

export function Gallery() {
  const [active, setActive] = useState<Photo | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section className="bg-velvet relative px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Celebrating you"
        title="The Woman I Adore"
        text="A few glimpses of the beauty you bring into my every day."
      />
      <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {birthday.photos.map((photo, i) => (
          <Polaroid key={photo.src} photo={photo} index={i} onOpen={() => setActive(photo)} />
        ))}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.caption}
            className="fixed inset-0 z-50 flex items-center justify-center bg-wine/90 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.figure
              initial={{ scale: 0.85, opacity: 0, rotate: -3 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-full w-full max-w-md bg-paper p-4 pb-6 shadow-paper"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={active.src} alt={active.alt} className="max-h-[65dvh] w-full object-cover" />
              <figcaption className="mt-4 text-center font-hand text-2xl text-ink">{active.caption}</figcaption>
              <button
                type="button"
                autoFocus
                onClick={() => setActive(null)}
                aria-label="Close photo"
                className="absolute -right-3 -top-3 flex size-10 items-center justify-center rounded-full bg-burgundy text-cream shadow-paper outline-hidden focus-visible:ring-3 focus-visible:ring-gold"
              >
                <X className="size-4" />
              </button>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
