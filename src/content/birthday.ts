/**
 * ─────────────────────────────────────────────────────────────
 *  EVERYTHING PERSONAL LIVES IN THIS FILE.
 *  Change the words, dates, pictures and music here and the
 *  whole site updates.
 * ─────────────────────────────────────────────────────────────
 */
import floralBg from "@/assets/floral-bg.jpg.asset.json";
import g1 from "@/assets/g1.jpg.asset.json";
import g2 from "@/assets/g2.jpg.asset.json";
import g3 from "@/assets/g3.jpg.asset.json";
import g4 from "@/assets/g4.jpg.asset.json";
import g5 from "@/assets/g5.jpg.asset.json";
import g6 from "@/assets/g6.jpg.asset.json";
import t1 from "@/assets/t1.jpg.asset.json";
import t2 from "@/assets/t2.jpg.asset.json";
import t3 from "@/assets/t3.jpg.asset.json";
import t4 from "@/assets/t4.jpg.asset.json";
import t5 from "@/assets/t5.jpg.asset.json";
import song from "@/assets/love_theme_piano.mp3.asset.json";

export interface Photo {
  src: string;
  alt: string;
  caption: string;
}

export interface Milestone {
  date: string;
  heading: string;
  description: string;
  photo: string;
  photoAlt: string;
}

const wifeName = "Mundie";

export const birthday = {
  wifeName,
  /** Shown under her name on the reveal, e.g. "14 March 2027". */
  birthdayDate: "Today",

  intro: {
    lines: [
      "Some people come into our lives and change everything. Some become our happiness, our peace, and our greatest blessing.",
      "And today, the world celebrates someone incredibly special.",
    ],
    button: "Discover Your Surprise ❤️",
  },

  reveal: {
    heading: "HAPPY BIRTHDAY, MY LOVE!",
    message:
      "Today isn't just another day. It's a celebration of the beautiful soul who makes my world a better place.",
    background: floralBg.url,
  },

  /** REPLACE these stand-in pictures with real photographs of her. */
  photos: [
    { src: g1.url, alt: "A bouquet of roses", caption: "Your smile is my favourite view." },
    {
      src: g2.url,
      alt: "Two coffee cups at sunrise",
      caption: "Your heart is one of the most beautiful things about you.",
    },
    {
      src: g3.url,
      alt: "A candlelit table for two",
      caption: "You make ordinary moments extraordinary.",
    },
    { src: g4.url, alt: "Footprints on a beach at sunset", caption: "Anywhere with you feels like home." },
    { src: g5.url, alt: "Pressed roses in an open book", caption: "Every chapter is better with you in it." },
    { src: g6.url, alt: "A balcony lit with string lights", caption: "My favourite place is next to you." },
  ] satisfies Photo[],

  /** Replace each date, description and photo with your own. */
  milestones: [
    {
      date: "The beginning",
      heading: "When we first met",
      description:
        "I didn't know it yet, but the moment you walked in, my whole life quietly changed direction.",
      photo: t1.url,
      photoAlt: "A café table by a rainy window",
    },
    {
      date: "Along the way",
      heading: "Our special memories",
      description:
        "Long talks, shared laughter and little adventures — every one of them is a treasure I carry with me.",
      photo: t2.url,
      photoAlt: "A coastal road at golden hour",
    },
    {
      date: "The day I said forever",
      heading: "Our wedding day",
      description:
        "Standing beside you, I made the easiest promise of my life: to love you, always.",
      photo: t3.url,
      photoAlt: "Two wedding rings beside roses",
    },
    {
      date: "Every day since",
      heading: "Our journey together",
      description:
        "Through every season, you have been my partner, my comfort and my greatest joy.",
      photo: t4.url,
      photoAlt: "A warm, welcoming front door",
    },
    {
      date: "Today",
      heading: "Your birthday",
      description: `Today is all about you, ${wifeName} — the woman who makes every year more beautiful than the last.`,
      photo: t5.url,
      photoAlt: "A birthday cake with glowing candles",
    },
  ] satisfies Milestone[],

  /** 20 reasons — edit freely. */
  reasons: [
    "I love your smile.",
    "I admire your strength.",
    "I love your beautiful heart.",
    "I love how you make life special.",
    "I am grateful to have you in my life.",
    "I love the sound of your laughter.",
    "I love how you care for the people around you.",
    "I love the way you believe in me.",
    "I love your kindness, even on hard days.",
    "I love how you turn a house into a home.",
    "I love your wisdom and your gentle advice.",
    "I love the peace I feel beside you.",
    "I love how you make me want to be better.",
    "I love your courage.",
    "I love the little things only you do.",
    "I love how you light up every room.",
    "I love your patience with me.",
    "I love dreaming about the future with you.",
    "I love that you are my best friend.",
    "I love you, simply because you are you.",
  ],

  /** ✎ REPLACE THIS with your own birthday letter — one paragraph per line. */
  letter: {
    greeting: `My dearest ${wifeName},`,
    paragraphs: [
      "[Replace this with your own words.] On your birthday I want you to know how deeply you are loved — not only today, but in every ordinary moment in between.",
      "You have filled my life with warmth, laughter and a kind of peace I never knew I was missing. Thank you for your patience, your tenderness and your beautiful heart.",
      "I hope this year brings you everything you have ever wished for. Whatever comes, I will be right here, holding your hand.",
    ],
    closing: "With all my love, always,",
  },

  finale: {
    heading: "Happy Birthday, My Love!",
    message:
      "If I had to choose again, in this lifetime and every lifetime after, I'd still choose you.",
    signature: "Forever yours. ❤️",
  },

  /** Background music — swap `src` for any audio file link. */
  music: {
    title: "Our Song",
    src: song.url,
  },
};
