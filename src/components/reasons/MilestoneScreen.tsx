"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { REASON_MILESTONES } from "@/data/reasons";
import { TypewriterText } from "@/components/animations/TypewriterText";

interface MilestoneScreenProps {
  milestoneNumber: number;
  onContinue: () => void;
}

export function MilestoneScreen({
  milestoneNumber,
  onContinue,
}: MilestoneScreenProps) {
  const info = REASON_MILESTONES[milestoneNumber] ?? {
    title: `${milestoneNumber} Reasons Reached`,
    subtitle: "Har ek ehsaas dil se likha gaya hai.",
    note: "Chalo aage badhte hain, Muskaan.",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto glass-romantic rounded-[2rem] p-8 sm:p-12 text-center border-2 border-[#D6B77A]/65 shadow-[0_0_60px_rgba(214,183,122,0.28)]"
    >
      <div className="mx-auto mb-5 w-16 h-16 rounded-full wax-seal flex items-center justify-center border border-[#D6B77A]">
        <Sparkles className="w-7 h-7 text-[#D6B77A]" />
      </div>

      <p className="text-xs uppercase tracking-[0.28em] text-[#D6B77A] font-semibold mb-2">
        Milestone Screen • Bonus Pause
      </p>

      <h2 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#FFF9F5] gold-glow-text">
        {info.title}
      </h2>

      <TypewriterText
        text={info.subtitle}
        speedMs={20}
        className="mt-4 text-base sm:text-lg text-[#F7DDE5] leading-relaxed"
      />

      <TypewriterText
        text={`“${info.note}”`}
        speedMs={22}
        delayMs={700}
        className="mt-3 font-handwriting text-2xl sm:text-3xl text-[#D6B77A]"
      />

      <button
        type="button"
        onClick={onContinue}
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D6B77A] to-[#c79e59] text-[#2A1023] px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] hover:brightness-110 transition-all shadow-lg cursor-pointer"
      >
        <span>Continue Exploring</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
