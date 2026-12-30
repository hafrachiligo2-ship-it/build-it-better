import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useState } from "react";
import { Finale } from "@/components/birthday/Finale";
import { Gallery } from "@/components/birthday/Gallery";
import { Intro } from "@/components/birthday/Intro";
import { Letter } from "@/components/birthday/Letter";
import { MusicPlayer } from "@/components/birthday/MusicPlayer";
import { Petals } from "@/components/birthday/Petals";
import { Reasons } from "@/components/birthday/Reasons";
import { Reveal } from "@/components/birthday/Reveal";
import { Timeline } from "@/components/birthday/Timeline";
import { birthday } from "@/content/birthday";

const title = `Happy Birthday, ${birthday.wifeName} — A Love Story`;
const description = "A cinematic birthday love story, made with all my heart.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [opened, setOpened] = useState(false);

  const open = () => {
    window.scrollTo(0, 0);
    setOpened(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-dvh overflow-x-clip bg-background">
        <Petals />
        <AnimatePresence mode="wait">
          {opened ? (
            <motion.div
              key="story"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Reveal />
              <Gallery />
              <Timeline />
              <Reasons />
              <Letter />
              <Finale />
            </motion.div>
          ) : (
            <Intro key="intro" onOpen={open} />
          )}
        </AnimatePresence>
        {opened ? <MusicPlayer /> : null}
      </main>
    </MotionConfig>
  );
}
