"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { CHAPTER_13_CLOSING } from "@/data/letters";
import { TIMELINE_MOMENTS } from "@/data/memories";
import { getAsset } from "@/data/assets";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { FloatingPetals } from "@/components/animations/FloatingPetals";
import { PolaroidCard } from "@/components/shared/PolaroidCard";
import { BotanicalDivider } from "@/components/shared/BotanicalDivider";
import { WaxSeal } from "@/components/shared/WaxSeal";

export function Chapter13Anniversary() {
  const heartOffering = getAsset("heart-offering");
  const roseProposal = getAsset("rose-proposal");
  const { animationsPaused, sfxEnabled } = useExperience();
  const [finalOpened, setFinalOpened] = useState(false);

  const handleOpenFinal = () => {
    playSoftChime("milestone", sfxEnabled);
    setFinalOpened(true);
  };

  return (
    <div className="space-y-14">
      <FloatingPetals intensity="celebration" />

      {/* Full-Screen Cinematic Anniversary Dedication Banner */}
      <ScrollReveal>
        <section className="glass-romantic rounded-3xl px-6 py-14 sm:px-12 sm:py-20 text-center relative overflow-hidden border border-[#D6B77A]/50">
          <div className="relative z-10 max-w-3xl mx-auto">
            {/* Glowing Pulsing Heart */}
            <motion.div
              animate={animationsPaused ? {} : { scale: [1, 1.1, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto mb-6 w-16 h-16 rounded-full wax-seal flex items-center justify-center border border-[#D6B77A]/60"
            >
              <Heart className="w-7 h-7 text-[#FFF1DC] fill-[#F7DDE5]/35" />
            </motion.div>

            <span className="inline-block border border-[#D6B77A]/60 px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.28em] text-[#D6B77A] mb-6">
              18 December 2024 — 18 December 2026
            </span>

            <h2 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#FFF9F5] gold-glow-text tracking-wide mb-5">
              HAPPY 2 YEARS, MUSKAAN
            </h2>

            <p className="font-editorial italic text-xl sm:text-3xl text-[#F7DDE5] leading-relaxed">
              Two years of memories
              <br />
              A thousand feelings
              <br />
              And a story that will always be special to me.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* Paired Photographs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
        <ScrollReveal>
          <PolaroidCard
            asset={roseProposal}
            caption="Jahan se humari kahani shuru hui..."
            tilt="left"
          />
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <PolaroidCard
            asset={heartOffering}
            caption="...aur aaj 2 saal baad bhi dil se teri kadar."
            tilt="right"
          />
        </ScrollReveal>
      </div>

      {/* Brief Timeline Recap */}
      <ScrollReveal>
        <div className="glass-romantic rounded-3xl p-6 sm:p-8">
          <p className="text-center text-[11px] uppercase tracking-[0.24em] text-[#D6B77A] font-semibold mb-4">
            Our Journey Recap
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {TIMELINE_MOMENTS.slice(0, 3).map((m) => (
              <div
                key={m.id}
                className="rounded-2xl bg-[#1a0815]/70 border border-[#D6B77A]/20 p-4"
              >
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#D88C9A]">
                  {m.dateLabel}
                </span>
                <p className="font-editorial text-xl font-semibold text-[#FFF9F5] mt-1">
                  {m.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <BotanicalDivider label="Final Envelope" />

      {/* Final Animated Envelope */}
      <AnimatePresence mode="wait">
        {!finalOpened ? (
          <motion.div
            key="final-sealed"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass-romantic rounded-3xl p-8 sm:p-12 max-w-2xl mx-auto text-center"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-[#D6B77A] mb-2">
              18 December Finale
            </p>
            <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#FFF9F5] mb-3">
              One Final Letter For You
            </h3>
            <p className="text-sm text-[#F7DDE5]/80 max-w-md mx-auto mb-4">
              Bina kisi expectation ya pressure ke — bas do saalon ke naam aakhiri shabd.
            </p>
            <WaxSeal
              monogram="2 YRS"
              label="Open Final Anniversary Envelope"
              onBreak={handleOpenFinal}
            />
          </motion.div>
        ) : (
          <motion.article
            key="final-opened"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="letter-paper rounded-3xl p-7 sm:p-12 md:p-14 max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#D88C9A]/30">
              <span className="border border-[#571F35]/35 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-[#571F35] font-semibold">
                18 December 2026 • Final Dedication
              </span>
              <Heart className="w-5 h-5 text-[#D88C9A] fill-[#F7DDE5]" />
            </div>

            <div className="space-y-5 text-base sm:text-[17px] leading-[1.9] text-[#30232B]">
              {CHAPTER_13_CLOSING.anniversaryLetter.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <BotanicalDivider />

            <div className="space-y-5 text-base sm:text-[18px] leading-[1.9] text-[#571F35] font-medium">
              {CHAPTER_13_CLOSING.closingMessage.map((line, idx) => {
                const isLast =
                  idx === CHAPTER_13_CLOSING.closingMessage.length - 1;
                return (
                  <p
                    key={idx}
                    className={
                      isLast
                        ? "font-handwriting text-4xl text-[#571F35] whitespace-pre-line pt-4"
                        : ""
                    }
                  >
                    {line}
                  </p>
                );
              })}
            </div>

            <div className="mt-10 pt-6 border-t border-[#D88C9A]/30 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/1001-reasons"
                className="inline-flex items-center gap-2 rounded-full bg-[#571F35] text-[#FFF9F5] px-6 py-3 text-xs sm:text-sm font-medium hover:bg-[#3f1425] transition-colors shadow-md"
              >
                <Sparkles className="w-4 h-4 text-[#D6B77A]" />
                <span>Explore 1001 Reasons (Slide by Slide)</span>
              </Link>

              <Link
                href="/"
                className="text-xs text-[#571F35] underline underline-offset-4"
              >
                Return Home
              </Link>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}
