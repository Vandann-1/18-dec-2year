"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { CHAPTER_10_APOLOGY } from "@/data/letters";
import { getAsset } from "@/data/assets";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PolaroidCard } from "@/components/shared/PolaroidCard";
import { WaxSeal } from "@/components/shared/WaxSeal";

export function Chapter10Apology() {
  const watercolorArt = getAsset("listen-to-me-watercolor");
  const { sfxEnabled } = useExperience();
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    playSoftChime("envelope", sfxEnabled);
    setOpened(true);
  };

  return (
    <div className="space-y-12">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="sealed-apology"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            className="glass-romantic rounded-3xl p-8 sm:p-14 max-w-2xl mx-auto text-center"
          >
            <p className="text-xs uppercase tracking-[0.26em] text-[#D6B77A] mb-3">
              Chapter 10 • Sealed Letter
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#FFF9F5] gold-glow-text mb-4">
              One Apology Without Excuses
            </h2>
            <p className="text-sm sm:text-base text-[#F7DDE5]/85 leading-relaxed max-w-lg mx-auto mb-6">
              Is khat mein koi condition nahi hai, koi bahana nahi hai, aur tumhare faisle par kisi tarah ka pressure nahi hai. Sirf poori accountability aur dil se maafi.
            </p>

            <WaxSeal
              monogram="V"
              label="Break Wax Seal To Open Apology Letter"
              onBreak={handleOpen}
            />
          </motion.div>
        ) : (
          <motion.article
            key="opened-apology"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="letter-paper rounded-3xl p-7 sm:p-12 md:p-14 max-w-3xl mx-auto relative"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-5 border-b border-[#D88C9A]/30">
              <span className="border border-[#571F35]/35 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-[#571F35] font-semibold">
                {CHAPTER_10_APOLOGY.dateStamp}
              </span>
              <button
                type="button"
                onClick={() => setOpened(false)}
                className="text-xs text-[#571F35]/70 underline cursor-pointer"
              >
                Fold Envelope
              </button>
            </div>

            <h2 className="font-handwriting text-4xl sm:text-5xl text-[#571F35] mb-6">
              {CHAPTER_10_APOLOGY.salutation}
            </h2>

            <div className="space-y-6 text-base sm:text-[17.5px] leading-[1.92] text-[#30232B]">
              {CHAPTER_10_APOLOGY.paragraphs.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.12 }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-[#D88C9A]/30 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <p className="font-handwriting text-3xl sm:text-4xl text-[#571F35] whitespace-pre-line leading-snug">
                {CHAPTER_10_APOLOGY.signature}
              </p>

              <Link
                href="/1001-reasons"
                className="inline-flex items-center gap-2 rounded-full bg-[#571F35] text-[#FFF9F5] px-5 py-3 text-xs font-semibold hover:bg-[#3f1425] transition-colors shadow-md"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D6B77A]" />
                <span>Explore 1001 Reasons</span>
              </Link>
            </div>
          </motion.article>
        )}
      </AnimatePresence>

      <ScrollReveal>
        <div className="max-w-xs mx-auto">
          <PolaroidCard
            asset={watercolorArt}
            caption="Bina kisi pressure ke, bas dil se ek sachcha khat."
            tilt="left"
          />
        </div>
      </ScrollReveal>
    </div>
  );
}
