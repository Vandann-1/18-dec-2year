"use client";

import React, { useEffect, useRef, useState } from "react";
import { useExperience } from "@/context/ExperienceContext";

interface TypewriterTextProps {
  text: string;
  speedMs?: number;
  delayMs?: number;
  showCursor?: boolean;
  className?: string;
  as?: "p" | "span" | "h1" | "h2" | "h3" | "blockquote" | "div";
  onComplete?: () => void;
}

export function TypewriterText({
  text,
  speedMs = 18,
  delayMs = 0,
  showCursor = true,
  className = "",
  as = "p",
  onComplete,
}: TypewriterTextProps) {
  const { animationsPaused, skipAnimations } = useExperience();
  const [visibleCount, setVisibleCount] = useState<number>(
    animationsPaused || skipAnimations ? text.length : 0
  );
  const completedRef = useRef(false);

  useEffect(() => {
    if (animationsPaused || skipAnimations) {
      setVisibleCount(text.length);
      if (!completedRef.current) {
        completedRef.current = true;
        onComplete?.();
      }
      return;
    }

    setVisibleCount(0);
    completedRef.current = false;

    let intervalId: ReturnType<typeof setInterval> | null = null;
    const startTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        setVisibleCount((prev) => {
          const next = prev + 1;
          if (next >= text.length) {
            if (intervalId) clearInterval(intervalId);
            if (!completedRef.current) {
              completedRef.current = true;
              onComplete?.();
            }
            return text.length;
          }
          return next;
        });
      }, speedMs);
    }, delayMs);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speedMs, delayMs, animationsPaused, skipAnimations]);

  const isTyping = visibleCount < text.length && !animationsPaused && !skipAnimations;
  const Tag = as;

  return (
    <Tag className={`whitespace-pre-line ${className}`}>
      {text.slice(0, visibleCount)}
      {showCursor && isTyping && (
        <span
          aria-hidden="true"
          className="inline-block w-[2px] h-[1em] align-middle ml-0.5 bg-[#D6B77A] animate-pulse"
        />
      )}
    </Tag>
  );
}

interface AutoTypedLetterProps {
  paragraphs: string[];
  speedMs?: number;
  className?: string;
  paragraphClassName?: string;
  signature?: string;
  signatureClassName?: string;
  onAllComplete?: () => void;
}

function formatStanzaLines(text: string): string {
  // Break long paragraphs cleanly after sentence punctuation for airy, letter-like lining
  return text.replace(/([.?!])\s+(?=[A-Z])/g, "$1\n");
}

export function AutoTypedLetter({
  paragraphs,
  speedMs = 13,
  className = "",
  paragraphClassName = "",
  signature,
  signatureClassName = "",
  onAllComplete,
}: AutoTypedLetterProps) {
  const { animationsPaused, skipAnimations } = useExperience();
  const [activeParaIndex, setActiveParaIndex] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [forceInstant, setForceInstant] = useState(false);

  const formattedParagraphs = React.useMemo(
    () => paragraphs.map((p) => formatStanzaLines(p)),
    [paragraphs]
  );

  const showAll = animationsPaused || skipAnimations || forceInstant;

  useEffect(() => {
    setActiveParaIndex(0);
    setTypedChars(0);
    setForceInstant(false);
  }, [paragraphs]);

  useEffect(() => {
    if (showAll) {
      setActiveParaIndex(formattedParagraphs.length);
      onAllComplete?.();
      return;
    }

    if (activeParaIndex >= formattedParagraphs.length) {
      onAllComplete?.();
      return;
    }

    const currentText = formattedParagraphs[activeParaIndex];
    const timer = setInterval(() => {
      setTypedChars((prev) => {
        const next = prev + 2; // smooth 2-char tick for natural reading speed
        if (next >= currentText.length) {
          clearInterval(timer);
          setTimeout(() => {
            setTypedChars(0);
            setActiveParaIndex((idx) => idx + 1);
          }, 160);
          return currentText.length;
        }
        return next;
      });
    }, speedMs);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeParaIndex, formattedParagraphs, speedMs, showAll]);

  const isFinished = showAll || activeParaIndex >= formattedParagraphs.length;

  return (
    <div className={className}>
      <div className="flex items-center justify-end gap-3 mb-4">
        {!isFinished ? (
          <button
            type="button"
            onClick={() => setForceInstant(true)}
            className="text-[11px] uppercase tracking-[0.18em] text-[#D88C9A] hover:text-[#571F35] underline underline-offset-4 cursor-pointer"
          >
            Show Full Text
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setForceInstant(false);
              setActiveParaIndex(0);
              setTypedChars(0);
            }}
            className="text-[11px] uppercase tracking-[0.18em] text-[#D88C9A] hover:text-[#571F35] underline underline-offset-4 cursor-pointer"
          >
            Replay Typing
          </button>
        )}
      </div>

      <div className="space-y-5">
        {formattedParagraphs.map((para, idx) => {
          if (!showAll && idx > activeParaIndex) return null;
          const display =
            showAll || idx < activeParaIndex
              ? para
              : para.slice(0, typedChars);
          const isCurrent = !showAll && idx === activeParaIndex;

          return (
            <p
              key={idx}
              className={`whitespace-pre-line ${paragraphClassName}`}
            >
              {display}
              {isCurrent && (
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-[1em] align-middle ml-0.5 bg-[#D88C9A] animate-pulse"
                />
              )}
            </p>
          );
        })}
      </div>

      {signature && isFinished && (
        <p className={`whitespace-pre-line ${signatureClassName}`}>
          {signature}
        </p>
      )}
    </div>
  );
}
