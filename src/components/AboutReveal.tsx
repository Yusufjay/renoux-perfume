"use client";

import { useRef } from "react";
import { useScroll, motion, useTransform, MotionValue } from "framer-motion";

const embraceWords = [
  { word: "Embrace" },
  { word: "the" },
  { word: "essence", highlight: true },
  { word: "of" },
  { word: "nature's" },
  { word: "finest." },
];

const legacyText =
  "A legacy of elegance. We believe fragrance is the ultimate accessory, crafted with the rarest ingredients to evoke memories and inspire confidence.";

export default function AboutReveal() {
  const embraceRef = useRef<HTMLDivElement>(null);
  const legacyRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: embraceProgress } = useScroll({
    target: embraceRef,
    offset: ["start 85%", "end 45%"],
  });

  const { scrollYProgress: legacyProgress } = useScroll({
    target: legacyRef,
    offset: ["start 80%", "end 50%"],
  });

  const legacyWords = legacyText.split(" ");

  return (
    <div className="bg-black text-white">
      {/* Statement Header with Character-by-Character Scroll Reveal */}
      <section
        ref={embraceRef}
        className="relative py-36 md:py-52 px-8 md:px-16 max-w-7xl mx-auto overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center font-brand font-semibold text-[15vw] md:text-[11vw] tracking-[0.25em] uppercase text-white/[0.06] select-none whitespace-nowrap"
        >
          RENOUX.CO
        </div>
        <div className="relative z-10 flex flex-wrap text-4xl sm:text-5xl md:text-7xl max-w-3xl font-light leading-tight">
          {embraceWords.map((item, i) => {
            const start = i / embraceWords.length;
            const end = start + 1 / embraceWords.length;
            return (
              <Word
                key={i}
                word={item.word}
                progress={embraceProgress}
                start={start}
                end={end}
                className={
                  item.highlight
                    ? "italic font-normal text-[#C4A482]"
                    : undefined
                }
              />
            );
          })}
        </div>
      </section>

      {/* Scroll-driven character-by-character opacity reveal */}
      <section
        id="story"
        ref={legacyRef}
        className="py-24 md:py-48 px-8 md:px-16 max-w-7xl mx-auto"
      >
        <div className="flex flex-wrap text-4xl md:text-6xl lg:text-7xl font-light leading-snug tracking-tight">
          {legacyWords.map((word, i) => {
            const start = i / legacyWords.length;
            const end = start + 1 / legacyWords.length;
            return (
              <Word
                key={i}
                word={word}
                progress={legacyProgress}
                start={start}
                end={end}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}

function Word({
  word,
  progress,
  start,
  end,
  className,
}: {
  word: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  className?: string;
}) {
  const characters = word.split("");
  const amount = end - start;
  const step = amount / characters.length;

  return (
    <span className={`relative mr-3 md:mr-5 lg:mr-6 mt-2 ${className ?? ""}`}>
      {characters.map((char: string, i: number) => {
        const charStart = start + step * i;
        const charEnd = charStart + step;
        return (
          <Character
            key={i}
            char={char}
            progress={progress}
            start={charStart}
            end={charEnd}
          />
        );
      })}
    </span>
  );
}

function Character({
  char,
  progress,
  start,
  end,
}: {
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.1, 1]);
  return (
    <span className="relative inline-block">
      <span className="absolute opacity-0">{char}</span>
      <motion.span style={{ opacity }}>{char}</motion.span>
    </span>
  );
}
