"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { CHAPTERS } from "@/data/chapters";
import { useExperience } from "@/context/ExperienceContext";

interface ChapterFooterNavProps {
  currentNumber: number;
}

export function ChapterFooterNav({ currentNumber }: ChapterFooterNavProps) {
  const { setIsDrawerOpen } = useExperience();
  const prevChapter = CHAPTERS.find((c) => c.number === currentNumber - 1);
  const nextChapter = CHAPTERS.find((c) => c.number === currentNumber + 1);

  const prevHref = prevChapter
    ? `/chapters/${prevChapter.slug}`
    : "/";
  const nextHref = nextChapter
    ? `/chapters/${nextChapter.slug}`
    : "/1001-reasons";

  return (
    <nav
      aria-label="Chapter pagination"
      className="mt-16 pt-10 border-t border-[#D6B77A]/25"
    >
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {prevChapter ? (
          <Link
            href={prevHref}
            className="group flex items-center gap-3 rounded-2xl glass-romantic px-5 py-4 hover:border-[#D6B77A]/60 transition-all sm:max-w-[44%]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0 text-[#D6B77A] group-hover:-translate-x-1 transition-transform" />
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#D88C9A] font-semibold">
                Previous • Chapter {String(prevChapter.number).padStart(2, "0")}
              </p>
              <p className="font-editorial text-lg font-semibold text-[#FFF9F5] truncate">
                {prevChapter.shortTitle}
              </p>
            </div>
          </Link>
        ) : (
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-2xl glass-romantic px-5 py-4 hover:border-[#D6B77A]/60 transition-all sm:max-w-[44%]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0 text-[#D6B77A] group-hover:-translate-x-1 transition-transform" />
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#D88C9A] font-semibold">
                Return
              </p>
              <p className="font-editorial text-lg font-semibold text-[#FFF9F5] truncate">
                Opening Invitation
              </p>
            </div>
          </Link>
        )}

        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D6B77A]/40 bg-[#571F35]/60 px-4 py-2.5 text-xs font-medium text-[#FFF1DC] hover:bg-[#571F35] transition-colors cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#D6B77A]" />
          <span>Chapter {String(currentNumber).padStart(2, "0")} of 13</span>
        </button>

        {nextChapter ? (
          <Link
            href={nextHref}
            className="group flex items-center justify-end gap-3 rounded-2xl bg-gradient-to-r from-[#D6B77A] to-[#c79e59] text-[#2A1023] px-5 py-4 hover:brightness-110 transition-all shadow-lg sm:max-w-[44%]"
          >
            <div className="min-w-0 text-right">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#2A1023]/75 font-semibold">
                Next • Chapter {String(nextChapter.number).padStart(2, "0")}
              </p>
              <p className="font-editorial text-lg font-semibold truncate">
                {nextChapter.shortTitle}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
          </Link>
        ) : (
          <Link
            href="/1001-reasons"
            className="group flex items-center justify-end gap-3 rounded-2xl bg-gradient-to-r from-[#D6B77A] to-[#c79e59] text-[#2A1023] px-5 py-4 hover:brightness-110 transition-all shadow-lg sm:max-w-[44%]"
          >
            <div className="min-w-0 text-right">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#2A1023]/75 font-semibold">
                Special Collection
              </p>
              <p className="font-editorial text-lg font-semibold truncate">
                1001 Reasons For You
              </p>
            </div>
            <Sparkles className="w-4 h-4 shrink-0" />
          </Link>
        )}
      </div>
    </nav>
  );
}
