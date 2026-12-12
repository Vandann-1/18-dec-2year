"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircleHeart } from "lucide-react";
import { CHAPTER_6_CONTENT } from "@/data/letters";
import { getAsset } from "@/data/assets";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PolaroidCard } from "@/components/shared/PolaroidCard";
import { HandwrittenNote } from "@/components/shared/HandwrittenNote";
import { FunnyMemory } from "@/components/videos/FunnyMemory";
import { BotanicalDivider } from "@/components/shared/BotanicalDivider";
import { AutoTypedLetter, TypewriterText } from "@/components/animations/TypewriterText";

const CONVERSATION_MEMORY_CARDS = [
  {
    id: "c1",
    sheSaid: "“Tum sunte ho par samajhte nahi ho, mujhe baar-baar ek hi baat kyun bolni padti hai?”",
    understoodNow:
      "Tab mujhe lagta tha ki chup rehkar sun lena kaafi hai. Ab samajh aata hai ki sunne ka matlab hai saamne wale ke dard ko mehsoos karna aur uspar kaam karna.",
    lesson: "Listening = Empathy + Action, sirf shabd sunna nahi.",
  },
  {
    id: "c2",
    sheSaid: "“Jab me upset hoti hu tab mujhe explanation nahi, thoda sa sukoon aur samajh chahiye hoti hai.”",
    understoodNow:
      "Jab tu hurt hoti thi toh mera apna defence shuru kar dena teri takleef ko aur badha deta tha. Pehle tera haath aur tera dil sambhalna zaroori tha.",
    lesson: "Emotions pehle aate hain, clarification baad mein.",
  },
  {
    id: "c3",
    sheSaid: "“Meri narazgi isliye hoti hai kyunki mujhe farq padta hai, jis din farq nahi padega, us din bolna hi band kar dungi.”",
    understoodNow:
      "Teri har daant aur shikayat ke peeche ek umeed thi ki me sudhar jaunga. Uss umeed ki izzat rakhna meri sabse badi zimmedari hai.",
    lesson: "Complaints ko 'drama' nahi, ek care ki awaaz samajhna.",
  },
];

export function Chapter06TeriHarBaat() {
  const sorryHug = getAsset("sorry-hug-pout");
  const maffKardeMeme = getAsset("maff-karde-motti");
  const [revealedIds, setRevealedIds] = useState<string[]>(["c1"]);

  const toggleCard = (id: string) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-12">
      {/* Pull Quote */}
      <ScrollReveal>
        <div className="glass-romantic rounded-3xl p-8 sm:p-12 text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#D6B77A] font-semibold mb-3">
            Sunna Aur Samajhna
          </p>
          <TypewriterText
            as="blockquote"
            text={`“${CHAPTER_6_CONTENT.highlightQuote}”`}
            speedMs={17}
            className="font-editorial text-2xl sm:text-4xl font-semibold text-[#FFF9F5] leading-[1.4] max-w-3xl mx-auto gold-glow-text"
          />
        </div>
      </ScrollReveal>

      {/* Interactive Conversation-Style Memory Cards */}
      <section className="space-y-5">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#D6B77A] font-semibold">
            Tap Any Card To See What I Understand Now
          </p>
          <h2 className="font-editorial text-3xl font-semibold text-[#FFF9F5] mt-1">
            Conversations That Changed How I Think
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CONVERSATION_MEMORY_CARDS.map((card, idx) => {
            const isRevealed = revealedIds.includes(card.id);
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                onClick={() => toggleCard(card.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleCard(card.id);
                  }
                }}
                className="glass-romantic rounded-2xl p-6 cursor-pointer hover:border-[#D6B77A]/60 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#D88C9A] font-semibold">
                      <MessageCircleHeart className="w-3.5 h-3.5" />
                      What You Felt
                    </span>
                    <span className="text-[10px] text-[#D6B77A]">
                      {isRevealed ? "Opened" : "Tap to read"}
                    </span>
                  </div>

                  <TypewriterText
                    text={card.sheSaid}
                    speedMs={18}
                    className="font-handwriting text-2xl text-[#FFF1DC] leading-snug"
                  />
                </div>

                {isRevealed && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-5 pt-4 border-t border-[#D6B77A]/25 space-y-3"
                  >
                    <TypewriterText
                      text={`Samajh Aaya: ${card.understoodNow}`}
                      speedMs={14}
                      className="text-sm text-[#FFF9F5]/90 leading-relaxed"
                    />
                    <TypewriterText
                      text={`Lesson: ${card.lesson}`}
                      speedMs={15}
                      delayMs={500}
                      className="text-xs rounded-lg bg-[#571F35]/60 border border-[#D6B77A]/30 px-3 py-2 text-[#F7DDE5]"
                    />
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Main Hinglish Narrative + Illustration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <ScrollReveal className="lg:col-span-5">
          <PolaroidCard
            asset={sorryHug}
            caption="Madam ka gussa aur mera overthinking."
            tilt="left"
            className="max-w-sm mx-auto"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="lg:col-span-7">
          <div className="letter-paper rounded-3xl p-6 sm:p-10">
            <AutoTypedLetter
              paragraphs={CHAPTER_6_CONTENT.paragraphs}
              speedMs={11}
              paragraphClassName="text-base sm:text-[17px] leading-[1.9] text-[#30232B]"
            />
          </div>
        </ScrollReveal>
      </div>

      <BotanicalDivider label="Madam Ki Court" />

      {/* Funny Relief Break */}
      <ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6">
            <FunnyMemory
              asset={maffKardeMeme}
              badge="Madam Ki Court"
              caption="Madam ki court mein Vandan hamesha suspect hota hai."
            />
          </div>
          <div className="md:col-span-6 space-y-6">
            <div className="glass-romantic rounded-2xl p-6 sm:p-8">
              <h3 className="font-editorial text-2xl font-semibold text-[#FFF9F5] mb-3">
                Thodi Hasi, Par Poori Izzat Ke Saath
              </h3>
              <TypewriterText
                text="Hamesha har cheez bhaari nahi rakhni, Muskaan. Hum dono ke beech jab tu gussa hoti hai toh kabhi-kabhi halat bilkul is meme jaisi ho jaati hai, par mazaak se hatkar, aaj mujhe sach mein samajh aata hai ki teri har complaint dil se aati hai, aur uski respect sabse pehle hai."
                speedMs={14}
                className="text-sm sm:text-base leading-relaxed text-[#F7DDE5]/90"
              />
            </div>
            <HandwrittenNote stamp="From Heart" tilt="right">
              {CHAPTER_6_CONTENT.handwrittenNote}
            </HandwrittenNote>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
