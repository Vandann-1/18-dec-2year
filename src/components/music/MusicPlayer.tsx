"use client";

import React, { useState } from "react";
import { Music, Pause, Play, Volume2, VolumeX, Ban, Sparkles } from "lucide-react";
import { useExperience } from "@/context/ExperienceContext";

export function MusicPlayer() {
  const {
    isMusicPlaying,
    isMusicMuted,
    musicVolume,
    musicDisabled,
    sfxEnabled,
    toggleMusicPlay,
    toggleMusicMute,
    setMusicVolume,
    setMusicDisabled,
    toggleSfx,
  } = useExperience();

  const [expanded, setExpanded] = useState(false);

  return (
    <div className="relative">
      <div className="flex items-center gap-1 rounded-full bg-[#571F35]/70 border border-[#D6B77A]/35 px-2 py-1 shadow-sm">
        <button
          type="button"
          onClick={toggleMusicPlay}
          disabled={musicDisabled}
          aria-label={isMusicPlaying ? "Pause background song" : "Play background song"}
          className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#D6B77A] text-[#2A1023] hover:bg-[#FFF1DC] disabled:opacity-40 transition-colors cursor-pointer"
        >
          {isMusicPlaying ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <Play className="w-3.5 h-3.5 ml-0.5" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="hidden sm:inline-flex items-center gap-1.5 px-1.5 text-xs text-[#FFF9F5]/90 hover:text-[#FFF1DC] cursor-pointer"
        >
          <Music className="w-3.5 h-3.5 text-[#D6B77A]" />
          <span className="max-w-[96px] truncate">
            {musicDisabled
              ? "Audio Off"
              : isMusicPlaying
                ? "Our Song"
                : "Play Song"}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleMusicMute}
          disabled={musicDisabled}
          aria-label={isMusicMuted ? "Unmute audio" : "Mute audio"}
          className="inline-flex items-center justify-center w-7 h-7 rounded-full hover:bg-[#FFF9F5]/10 text-[#F7DDE5] disabled:opacity-40 transition-colors cursor-pointer"
        >
          {isMusicMuted || musicDisabled ? (
            <VolumeX className="w-3.5 h-3.5" />
          ) : (
            <Volume2 className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {expanded && (
        <div className="absolute right-0 mt-2 w-64 rounded-2xl glass-romantic p-4 shadow-2xl z-50 text-[#FFF9F5]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D6B77A]">
              Sound &amp; Ambience
            </span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="text-xs text-[#F7DDE5]/70 hover:text-[#FFF9F5] cursor-pointer"
            >
              Close
            </button>
          </div>
          <p className="text-xs text-[#F7DDE5]/75 mb-3">
            Background song starts automatically and can be paused or muted anytime.
          </p>

          <label className="block text-[11px] text-[#FFF1DC]/80 mb-1">
            Volume: {Math.round(musicVolume * 100)}%
          </label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={musicVolume}
            disabled={musicDisabled}
            onChange={(e) => setMusicVolume(parseFloat(e.target.value))}
            className="w-full accent-[#D6B77A] cursor-pointer mb-3"
          />

          <div className="space-y-2">
            <button
              type="button"
              onClick={toggleSfx}
              className="w-full inline-flex items-center justify-between rounded-lg border border-[#D6B77A]/35 px-3 py-1.5 text-xs text-[#FFF9F5] hover:bg-[#FFF9F5]/10 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D6B77A]" />
                <span>Interaction Chimes</span>
              </span>
              <span className="text-[#D6B77A] font-semibold">
                {sfxEnabled ? "On" : "Off"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMusicDisabled(!musicDisabled)}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D88C9A]/40 px-3 py-1.5 text-xs text-[#F7DDE5] hover:bg-[#FFF9F5]/10 transition-colors cursor-pointer"
            >
              <Ban className="w-3.5 h-3.5" />
              <span>{musicDisabled ? "Enable Music" : "Disable Music"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
