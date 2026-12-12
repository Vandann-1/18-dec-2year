"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Heart,
  Home,
  PauseCircle,
  PlayCircle,
  Sparkles,
  X,
  Check,
  KeyRound,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CHAPTERS } from "@/data/chapters";
import { useExperience } from "@/context/ExperienceContext";
import { MusicPlayer } from "@/components/music/MusicPlayer";

export function BookNavigation() {
  const pathname = usePathname();
  const {
    visitedChapters,
    progressPercent,
    animationsPaused,
    toggleAnimationsPaused,
    isDrawerOpen,
    setIsDrawerOpen,
    resetIntro,
  } = useExperience();

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#2A1023]/82 border-b border-[#D6B77A]/25">
        {/* Progress ribbon */}
        <div className="h-[3px] w-full bg-[#571F35]/60">
          <div
            className="h-full bg-gradient-to-r from-[#D88C9A] via-[#D6B77A] to-[#F7DDE5] transition-all duration-500"
            style={{ width: `${Math.max(8, progressPercent)}%` }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          {/* Left: Home & Brand */}
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href="/"
              aria-label="Go to Home"
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-[#FFF1DC] hover:bg-[#571F35]/60 transition-colors"
            >
              <Home className="w-3.5 h-3.5 text-[#D6B77A]" />
              <span className="hidden md:inline">Home</span>
            </Link>

            <span className="text-[#D6B77A]/40 hidden sm:inline">|</span>

            <Link
              href="/"
              className="truncate font-editorial text-lg sm:text-xl font-semibold text-[#FFF9F5] tracking-wide"
            >
              Muskaan <span className="text-[#D6B77A] font-normal">• 2 Years</span>
            </Link>
          </div>

          {/* Right: Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href="/1001-reasons"
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border transition-all ${
                pathname === "/1001-reasons" || pathname === "/1001-things"
                  ? "bg-[#D6B77A] text-[#2A1023] border-[#D6B77A] shadow-[0_0_20px_rgba(214,183,122,0.4)]"
                  : "bg-[#571F35]/65 text-[#FFF1DC] border-[#D6B77A]/40 hover:bg-[#571F35]"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D6B77A] shrink-0" />
              <span className="hidden xs:inline sm:inline">1001 Reasons</span>
            </Link>

            <button
              type="button"
              onClick={toggleAnimationsPaused}
              title={animationsPaused ? "Resume animations" : "Pause animations"}
              aria-label={animationsPaused ? "Resume animations" : "Pause animations"}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs text-[#F7DDE5]/85 hover:bg-[#571F35]/60 border border-transparent hover:border-[#D6B77A]/30 transition-colors cursor-pointer"
            >
              {animationsPaused ? (
                <PlayCircle className="w-3.5 h-3.5 text-[#D6B77A]" />
              ) : (
                <PauseCircle className="w-3.5 h-3.5 text-[#D6B77A]/80" />
              )}
              <span className="hidden lg:inline">
                {animationsPaused ? "Resume FX" : "Pause FX"}
              </span>
            </button>

            <MusicPlayer />

            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D6B77A] to-[#c79e59] text-[#2A1023] px-3.5 py-1.5 text-xs font-semibold hover:brightness-110 transition-all shadow-sm cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Chapters</span>
              <span className="hidden sm:inline opacity-80 text-[11px]">
                ({visitedChapters.length}/{CHAPTERS.length})
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Chapter Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-[#12040e]/75 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="relative z-10 w-full max-w-md bg-[#2A1023] h-full shadow-2xl border-l border-[#D6B77A]/30 flex flex-col text-[#FFF9F5]"
            >
              <div className="px-6 py-5 border-b border-[#D6B77A]/25 flex items-center justify-between bg-[#571F35]/45">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#D6B77A] font-semibold">
                    Our Little Universe
                  </p>
                  <h2 className="font-editorial text-2xl font-semibold text-[#FFF9F5]">
                    13 Chapters &amp; Keepsakes
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  aria-label="Close chapter list"
                  className="p-2 rounded-full hover:bg-[#FFF9F5]/10 text-[#F7DDE5] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-6 py-3 bg-[#1c0917] border-b border-[#D6B77A]/20 flex items-center justify-between text-xs text-[#F7DDE5]">
                <span>Reading Progress: {progressPercent}%</span>
                <span>
                  {visitedChapters.length} of {CHAPTERS.length} chapters
                </span>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
                {CHAPTERS.map((chapter) => {
                  const href =
                    chapter.number === 1
                      ? "/chapters/before-you-leave"
                      : `/chapters/${chapter.slug}`;
                  const isCurrent =
                    pathname === `/chapters/${chapter.slug}` ||
                    (chapter.number === 1 && pathname === "/");
                  const isVisited = visitedChapters.includes(chapter.number);

                  return (
                    <Link
                      key={chapter.slug}
                      href={href}
                      onClick={() => setIsDrawerOpen(false)}
                      className={`group flex items-start gap-3 p-3 rounded-xl border transition-all ${
                        isCurrent
                          ? "bg-[#571F35] text-[#FFF9F5] border-[#D6B77A]/60 shadow-[0_0_24px_rgba(214,183,122,0.2)]"
                          : "bg-[#1e0a19]/80 hover:bg-[#571F35]/55 text-[#FFF9F5]/90 border-[#D6B77A]/20"
                      }`}
                    >
                      <span
                        className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${
                          isCurrent
                            ? "bg-[#D6B77A] text-[#2A1023]"
                            : isVisited
                              ? "bg-[#D88C9A]/30 text-[#F7DDE5] border border-[#D88C9A]/50"
                              : "bg-[#2A1023] text-[#D6B77A]/80 border border-[#D6B77A]/25"
                        }`}
                      >
                        {isVisited && !isCurrent ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          String(chapter.number).padStart(2, "0")
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] uppercase tracking-[0.18em] text-[#D6B77A]">
                            {chapter.emotionalStage}
                          </span>
                          <span className="text-[10px] text-[#F7DDE5]/60">
                            {chapter.readingTime}
                          </span>
                        </div>
                        <p className="font-editorial text-lg font-semibold leading-snug mt-0.5">
                          {chapter.title}
                        </p>
                      </div>
                    </Link>
                  );
                })}

                <div className="pt-2 space-y-2">
                  <Link
                    href="/1001-reasons"
                    onClick={() => setIsDrawerOpen(false)}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all ${
                      pathname === "/1001-reasons" || pathname === "/1001-things"
                        ? "bg-[#D6B77A] text-[#2A1023] border-[#D6B77A]"
                        : "bg-gradient-to-r from-[#571F35] to-[#3a1227] hover:brightness-110 text-[#FFF9F5] border-[#D6B77A]/50"
                    }`}
                  >
                    <Heart className="w-5 h-5 shrink-0 text-[#D88C9A] fill-[#D88C9A]/30" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] opacity-80">
                        Special Slide-by-Slide Collection
                      </p>
                      <p className="font-editorial text-lg font-semibold">
                        1001 Reasons Why You&apos;re My Favourite
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/"
                    onClick={() => {
                      resetIntro();
                      setIsDrawerOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 p-2.5 rounded-xl border border-[#D6B77A]/25 text-xs text-[#D6B77A] hover:bg-[#571F35]/40 transition-colors"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>Replay 3D Heart Lock Intro</span>
                  </Link>
                </div>
              </nav>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
