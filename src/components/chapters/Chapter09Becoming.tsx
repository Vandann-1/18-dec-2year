"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { CHAPTER_9_CONTENT } from "@/data/letters";
import { getAsset } from "@/data/assets";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PolaroidCard } from "@/components/shared/PolaroidCard";
import { HandwrittenNote } from "@/components/shared/HandwrittenNote";
import { ConstellationMap } from "@/components/shared/ConstellationMap";
import { TypewriterText } from "@/components/animations/TypewriterText";

const TRANSFORMATION_STEPS = [
  {
    step: "01",
    title: CHAPTER_9_CONTENT.pillars[0].title,
    realised: "Ego ya argument jeetna kabhi kisi rishte ko nahi jeet sakta.",
    habitToChange: "Defend karne ki jaldbazi aur hurt moments mein argue karna.",
    plan: CHAPTER_9_CONTENT.pillars[0].text,
  },
  {
    step: "02",
    title: CHAPTER_9_CONTENT.pillars[1].title,
    realised: "Apna stress ya din ki tension kabhi kisi pyaar karne wale par nahi nikalni chahiye.",
    habitToChange: "Personal pressure ke waqt irritated reactions dena.",
    plan: CHAPTER_9_CONTENT.pillars[1].text,
  },
  {
    step: "03",
    title: CHAPTER_9_CONTENT.pillars[2].title,
    realised: "Shaant communication se woh har baat sulajh sakti hai jo gusse se bigadti hai.",
    habitToChange: "Tension mein tone tez karna ya baat chhodkar chup ho jaana.",
    plan: CHAPTER_9_CONTENT.pillars[2].text,
  },
  {
    step: "04",
    title: CHAPTER_9_CONTENT.pillars[3].title,
    realised: "Do din ka achha behaviour nahi, roz ki steadiness trust banati hai.",
    habitToChange: "Temporary effort dikhakar purane patterns par wapas chale jaana.",
    plan: CHAPTER_9_CONTENT.pillars[3].text,
  },
];

export function Chapter09Becoming() {
  const foldedHands = getAsset("folded-hands-apology");

  return (
    <div className="space-y-12">
      <ScrollReveal>
        <div className="glass-romantic rounded-3xl p-6 sm:p-10 text-center max-w-3xl mx-auto">
          <TypewriterText
            text={CHAPTER_9_CONTENT.intro}
            speedMs={15}
            className="text-base sm:text-lg leading-[1.9] text-[#FFF9F5]/90"
          />
        </div>
      </ScrollReveal>

      {/* Interactive Constellation */}
      <ScrollReveal>
        <ConstellationMap />
      </ScrollReveal>

      {/* Transformation Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          {TRANSFORMATION_STEPS.map((item, idx) => (
            <ScrollReveal key={item.step} delay={idx * 0.07}>
              <article className="glass-romantic rounded-3xl p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-[#D6B77A] text-[#2A1023] text-xs font-bold flex items-center justify-center">
                    {item.step}
                  </span>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#FFF9F5]">
                    {item.title}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-stretch">
                  <div className="sm:col-span-5 rounded-2xl bg-[#1a0815]/75 p-4 border border-[#D88C9A]/25">
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#D88C9A] mb-1">
                      Habit To Improve
                    </span>
                    <TypewriterText
                      text={item.habitToChange}
                      speedMs={14}
                      className="text-xs sm:text-sm text-[#F7DDE5]/90 leading-relaxed"
                    />
                  </div>
                  <div className="sm:col-span-1 flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-[#D6B77A] rotate-90 sm:rotate-0" />
                  </div>
                  <div className="sm:col-span-5 rounded-2xl bg-[#571F35]/60 p-4 border border-[#D6B77A]/35">
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#D6B77A] mb-1">
                      What I Realised
                    </span>
                    <TypewriterText
                      text={item.realised}
                      speedMs={14}
                      delayMs={300}
                      className="text-xs sm:text-sm text-[#FFF1DC] leading-relaxed"
                    />
                  </div>
                </div>

                <TypewriterText
                  text={item.plan}
                  speedMs={12}
                  delayMs={550}
                  className="text-sm sm:text-base leading-[1.82] text-[#FFF9F5]/88 pt-1"
                />
              </article>
            </ScrollReveal>
          ))}
        </div>

        <div className="lg:col-span-4 space-y-8">
          <ScrollReveal delay={0.1}>
            <PolaroidCard
              asset={foldedHands}
              caption="Apna ego side rakh kar ek behtar insaan banne ki zimmedari."
              tilt="right"
            />
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <HandwrittenNote stamp="Self-Growth" tilt="left">
              {CHAPTER_9_CONTENT.handwrittenNote}
            </HandwrittenNote>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
