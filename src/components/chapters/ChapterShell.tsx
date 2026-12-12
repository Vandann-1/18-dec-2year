"use client";

import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ChapterMeta } from "@/types";
import { CHAPTERS } from "@/data/chapters";
import { useExperience } from "@/context/ExperienceContext";
import { ChapterFooterNav } from "@/components/navigation/ChapterFooterNav";
import { TypewriterText } from "@/components/animations/TypewriterText";

interface ChapterShellProps {
  chapter: ChapterMeta;
  children: React.ReactNode;
  hideHeader?: boolean;
  fullBleed?: boolean;
}

const JOURNEY_STAGES = [
  "OUR STORY",
  "MY REALIZATION",
  "MY MISTAKES",
  "YOUR PAIN",
  "MY RESPONSIBILITY",
  "MY CHANGES",
  "OUR MEMORIES",
  "OUR FUTURE",
];

export function ChapterShell({
  chapter,
  children,
  hideHeader = false,
  fullBleed = false,
}: ChapterShellProps) {
  const router = useRouter();
  const { markChapterVisited, animationsPaused, skipAnimations } = useExperience();
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    markChapterVisited(chapter.number);
  }, [chapter.number, markChapterVisited]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) < 90 || Math.abs(dx) < Math.abs(dy) * 1.8) return;

    if (dx < 0) {
      const next = CHAPTERS.find((c) => c.number === chapter.number + 1);
      if (next) router.push(`/chapters/${next.slug}`);
    } else {
      const prev = CHAPTERS.find((c) => c.number === chapter.number - 1);
      if (prev) router.push(`/chapters/${prev.slug}`);
    }
  };

  const content = (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="min-h-[calc(100vh-3.5rem)] pb-24"
    >
      <div
        className={
          fullBleed
            ? "w-full"
            : "max-w-5xl mx-auto px-4 sm:px-8 pt-10 sm:pt-14"
        }
      >
        {!hideHeader && (
          <header className="text-center mb-12 max-w-3xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 mb-5">
              {JOURNEY_STAGES.map((stage, idx) => {
                const isActive = stage === chapter.emotionalStage;
                return (
                  <React.Fragment key={stage}>
                    <span
                      className={`text-[10px] tracking-[0.18em] uppercase transition-colors ${
                        isActive
                          ? "text-[#2A1023] font-bold bg-[#D6B77A] px-2.5 py-0.5 rounded-full shadow-[0_0_14px_rgba(214,183,122,0.45)]"
                          : "text-[#F7DDE5]/40"
                      }`}
                    >
                      {stage}
                    </span>
                    {idx < JOURNEY_STAGES.length - 1 && (
                      <span className="text-[#D6B77A]/40 text-[10px]">→</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-[#D6B77A]/70" />
              <span className="text-xs uppercase tracking-[0.28em] text-[#D6B77A] font-medium">
                Chapter {String(chapter.number).padStart(2, "0")} of 13 •{" "}
                {chapter.readingTime}
              </span>
              <span className="h-px w-8 bg-[#D6B77A]/70" />
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl md:text-[56px] font-semibold text-[#FFF9F5] leading-[1.1] tracking-tight gold-glow-text">
              {chapter.title}
            </h1>

            <TypewriterText
              text={chapter.subtitle}
              speedMs={24}
              className="mt-3 font-handwriting text-2xl sm:text-3xl text-[#F7DDE5]"
            />
          </header>
        )}

        <main>{children}</main>

        {!fullBleed && <ChapterFooterNav currentNumber={chapter.number} />}
      </div>
    </div>
  );

  if (animationsPaused || skipAnimations) {
    return content;
  }

  return (
    <motion.div
      initial={{ opacity: 1, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {content}
    </motion.div>
  );
}
