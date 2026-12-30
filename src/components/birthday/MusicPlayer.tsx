import { motion } from "framer-motion";
import { Music, Pause, Play } from "lucide-react";
import { useRef, useState } from "react";
import { birthday } from "@/content/birthday";

/** Music never starts on its own — only when she presses play. */
export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 2.5 }}
      className="fixed bottom-4 right-4 z-40 flex items-center gap-3 rounded-full border border-gold/30 bg-wine/80 py-2 pl-2 pr-5 shadow-paper backdrop-blur-md sm:bottom-6 sm:right-6"
    >
      <audio
        ref={audioRef}
        src={birthday.music.src}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="bg-gold-gradient flex size-10 shrink-0 items-center justify-center rounded-full text-accent-foreground outline-hidden transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:ring-cream"
      >
        {playing ? <Pause className="size-4" /> : <Play className="size-4 translate-x-px" />}
      </button>
      <div className="min-w-0 leading-tight">
        <p className="flex items-center gap-1.5 text-[0.65rem] uppercase tracking-[0.25em] text-gold">
          <Music className="size-3" aria-hidden /> {playing ? "Now playing" : "Play music"}
        </p>
        <p className="truncate font-display text-base italic text-cream">{birthday.music.title}</p>
      </div>
    </motion.div>
  );
}
