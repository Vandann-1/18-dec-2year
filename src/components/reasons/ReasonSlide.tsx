"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  Heart,
  Share2,
  Sparkles,
} from "lucide-react";
import { ReasonItem } from "@/data/reasons";
import { TypewriterText } from "@/components/animations/TypewriterText";

interface ReasonSlideProps {
  reason: ReasonItem;
  isFavourite: boolean;
  onToggleFavourite: (id: number) => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  direction: number;
}

export function ReasonSlide({
  reason,
  isFavourite,
  onToggleFavourite,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  direction,
}: ReasonSlideProps) {
  const [copied, setCopied] = useState(false);
  const [sharedMsg, setSharedMsg] = useState(false);
  const [concealed, setConcealed] = useState(false);

  const paddedId = String(reason.id).padStart(3, "0");
  const isTenMilestone = reason.id % 10 === 0;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`Reason #${paddedId}: ${reason.text}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleShare = async () => {
    const shareText = `Reason #${paddedId} for Muskaan: "${reason.text}"`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `Reason #${paddedId} • Muskaan`,
          text: shareText,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setSharedMsg(true);
      setTimeout(() => setSharedMsg(false), 1800);
    } catch {
      // Ignore
    }
  };

  return (
    <motion.div
      key={reason.id}
      initial={{ opacity: 0, x: direction >= 0 ? 55 : -55, scale: 0.97 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: direction >= 0 ? -55 : 55, scale: 0.97 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className={`relative w-full max-w-2xl mx-auto rounded-[2rem] glass-romantic p-7 sm:p-12 border ${
        isTenMilestone
          ? "border-[#D6B77A] shadow-[0_0_55px_rgba(214,183,122,0.35)]"
          : "border-[#D6B77A]/45"
      }`}
    >
      {/* Subtle 10-reason accent badge */}
      {isTenMilestone && (
        <div className="mb-4 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D6B77A]/20 border border-[#D6B77A]/60 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#D6B77A]">
            <Sparkles className="w-3 h-3" />
            Every 10th Note Shimmer
          </span>
        </div>
      )}

      {/* Top row: Reason Number + Heart */}
      <div className="flex items-center justify-between gap-3 mb-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#2A1023]/70 border border-[#D6B77A]/40 px-4 py-1.5 text-xs uppercase tracking-[0.26em] text-[#D6B77A] font-semibold">
          REASON {paddedId}
        </span>

        <motion.button
          type="button"
          onClick={() => onToggleFavourite(reason.id)}
          whileTap={{ scale: 0.85 }}
          aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs border transition-all cursor-pointer ${
            isFavourite
              ? "bg-[#D88C9A]/25 border-[#D88C9A] text-[#F7DDE5] shadow-[0_0_18px_rgba(216,140,154,0.4)]"
              : "bg-[#2A1023]/60 border-[#D6B77A]/30 text-[#F7DDE5]/75 hover:border-[#D88C9A]"
          }`}
        >
          <motion.span
            animate={isFavourite ? { scale: [1, 1.35, 1] } : {}}
            transition={{ duration: 0.35 }}
          >
            <Heart
              className={`w-4 h-4 ${
                isFavourite ? "fill-[#D88C9A] text-[#D88C9A]" : "text-[#D6B77A]"
              }`}
            />
          </motion.span>
          <span>{isFavourite ? "Favourited" : "Favourite"}</span>
        </motion.button>
      </div>

      {/* Main Reason Text */}
      <div className="min-h-[150px] sm:min-h-[175px] flex flex-col items-center justify-center text-center px-2">
        {concealed ? (
          <button
            type="button"
            onClick={() => setConcealed(false)}
            className="inline-flex items-center gap-2 rounded-full bg-[#D6B77A] text-[#2A1023] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>Tap To Reveal Reason #{paddedId}</span>
          </button>
        ) : (
          <TypewriterText
            as="h2"
            text={`“${reason.text}”`}
            speedMs={14}
            className="font-editorial text-3xl sm:text-5xl font-semibold text-[#FFF9F5] leading-[1.24] gold-glow-text"
          />
        )}
      </div>

      {/* Delicate Divider */}
      <div className="my-7 flex items-center justify-center gap-3">
        <span className="h-px w-14 bg-[#D6B77A]/35" />
        <Heart className="w-3.5 h-3.5 text-[#D88C9A] fill-[#D88C9A]/40" />
        <span className="h-px w-14 bg-[#D6B77A]/35" />
      </div>

      {/* Card Actions + Prev / Next */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full glass-soft px-3.5 py-1.5 text-xs text-[#F7DDE5] hover:border-[#D6B77A] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#D6B77A]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#D6B77A]" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 rounded-full glass-soft px-3.5 py-1.5 text-xs text-[#F7DDE5] hover:border-[#D6B77A] transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-[#D6B77A]" />
            <span>{sharedMsg ? "Copied To Share" : "Share"}</span>
          </button>

          <button
            type="button"
            onClick={() => setConcealed((c) => !c)}
            className="inline-flex items-center gap-1.5 rounded-full glass-soft px-3.5 py-1.5 text-xs text-[#F7DDE5]/80 hover:border-[#D6B77A] transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#D6B77A]" />
            <span>{concealed ? "Show" : "Hide"}</span>
          </button>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-center">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={onPrev}
            aria-label="Previous reason"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-full glass-soft px-5 py-2.5 text-xs font-semibold text-[#FFF1DC] hover:border-[#D6B77A] disabled:opacity-35 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            disabled={!hasNext}
            onClick={onNext}
            aria-label="Next reason"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#D6B77A] to-[#c79e59] text-[#2A1023] px-5 py-2.5 text-xs font-bold hover:brightness-110 disabled:opacity-35 transition-all shadow-md cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
