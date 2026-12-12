"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Sparkles } from "lucide-react";
import { CHAPTER_3_LETTER } from "@/data/letters";
import { getAsset } from "@/data/assets";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PolaroidCard } from "@/components/shared/PolaroidCard";
import { HandwrittenNote } from "@/components/shared/HandwrittenNote";

export function Chapter03Understand() {
  const watercolorArt = getAsset("listen-to-me-watercolor");
  const totalParagraphs = CHAPTER_3_LETTER.paragraphs.length;
  const [revealedCount, setRevealedCount] = useState(2);

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Candlelit Parchment Letter Card with Slow Paragraph Reveals */}
        <ScrollReveal className="lg:col-span-8">
          <article className="letter-paper rounded-3xl p-6 sm:p-11 relative">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-4 border-b border-[#D88C9A]/30">
              <span className="border border-[#571F35]/35 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-[#571F35] font-semibold">
                {CHAPTER_3_LETTER.dateStamp}
              </span>
              <button
                type="button"
                onClick={() =>
                  setRevealedCount(
                    revealedCount < totalParagraphs ? totalParagraphs : 1
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#571F35] hover:underline cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-[#D88C9A]" />
                <span>
                  {revealedCount < totalParagraphs
                    ? "Reveal Full Letter"
                    : "Read Paragraph by Paragraph"}
                </span>
              </button>
            </div>

            <h2 className="font-handwriting text-4xl sm:text-5xl text-[#571F35] mb-6">
              {CHAPTER_3_LETTER.salutation}
            </h2>

            <div className="space-y-6 text-base sm:text-[17.5px] leading-[1.92] text-[#30232B]">
              {CHAPTER_3_LETTER.paragraphs
                .slice(0, revealedCount)
                .map((para, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                  >
                    {para}
                  </motion.p>
                ))}
            </div>

            {revealedCount < totalParagraphs ? (
              <div className="mt-8 pt-6 border-t border-[#D88C9A]/25 text-center">
                <button
                  type="button"
                  onClick={() => setRevealedCount((c) => Math.min(totalParagraphs, c + 1))}
                  className="inline-flex items-center gap-2 rounded-full bg-[#571F35] text-[#FFF9F5] px-6 py-3 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#3f1425] transition-colors shadow-md cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#D6B77A]" />
                  <span>
                    Read Next Paragraph ({revealedCount}/{totalParagraphs})
                  </span>
                </button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-10 pt-6 border-t border-[#D88C9A]/30 flex items-center justify-between"
              >
                <p className="font-handwriting text-3xl text-[#571F35]">
                  — Vandan
                </p>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#30232B]/55">
                  Accountability without excuses
                </span>
              </motion.div>
            )}
          </article>
        </ScrollReveal>

        {/* Side Visual & Note */}
        <div className="lg:col-span-4 space-y-8">
          <ScrollReveal delay={0.1}>
            <PolaroidCard
              asset={watercolorArt}
              caption="“Please naaa... is baar bina defend kiye sun lena chahta hu.”"
              tilt="right"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <HandwrittenNote stamp="Realization" tilt="left">
              {CHAPTER_3_LETTER.handwrittenNote}
            </HandwrittenNote>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
