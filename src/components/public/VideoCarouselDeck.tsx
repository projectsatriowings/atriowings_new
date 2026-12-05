"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { VideoShowcaseItem } from "@/data/serviceShowcaseData";

export default function VideoCarouselDeck({
  videos,
}: {
  videos: VideoShowcaseItem[];
}) {
  const shouldReduce = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isCompact, setIsCompact] = useState(false);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const total = videos.length;
  const safeActive = total > 0 ? ((activeIdx % total) + total) % total : 0;

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIdx((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIdx((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Reset active index when filtered list shrinks
  useEffect(() => {
    setActiveIdx(0);
    setIsPlaying(false);
  }, [total]);

  // Automatic rotation unless hovered, actively playing unpaused video, or reduced motion
  useEffect(() => {
    if (shouldReduce || isHovered || isPlaying || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 3400);
    return () => clearInterval(timer);
  }, [shouldReduce, isHovered, isPlaying, total]);

  // Pause background videos whenever active card changes
  useEffect(() => {
    setIsPlaying(false);
    videoRefs.current.forEach((el, idx) => {
      if (!el) return;
      if (idx !== safeActive) {
        el.pause();
        el.currentTime = 0.1;
      }
    });
  }, [safeActive]);

  const togglePlayActive = () => {
    const vid = videoRefs.current[safeActive];
    if (!vid) return;
    if (vid.paused) {
      vid.muted = isMuted;
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMuteActive = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    const vid = videoRefs.current[safeActive];
    if (vid) {
      vid.muted = nextMuted;
    }
  };

  if (total === 0) return null;

  const getOffset = (idx: number) => {
    let diff = idx - safeActive;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <div
      className="relative py-6 select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subtle Ambient Blue/Cyan Studio Glow */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto h-80 w-full max-w-2xl rounded-full bg-gradient-to-r from-[#06a3da]/15 via-[#38bdf8]/20 to-[#091e3e]/10 blur-3xl" />

      {/* 3D Fanned Card Deck Stage */}
      <div className="relative mx-auto h-[420px] sm:h-[460px] w-full max-w-5xl overflow-visible flex items-center justify-center">
        {videos.map((video, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const isVisible = abs <= 2;

          if (!isVisible) return null;

          const isPortrait = video.orientation === "portrait";
          const stepX = isCompact ? 76 : 195;
          const translateX =
            offset === 0
              ? 0
              : Math.sign(offset) * (abs === 1 ? stepX : stepX * 1.72);
          const scale = isCenter ? 1 : abs === 1 ? (isCompact ? 0.84 : 0.86) : 0.72;
          const rotateZ = isCenter ? 0 : offset * (isCompact ? 3.5 : 4.2);
          const translateY = isCenter ? 0 : abs === 1 ? 12 : 24;
          const opacity = isCenter ? 1 : abs === 1 ? 0.94 : 0.72;
          const zIndex = 30 - abs * 10;

          return (
            <motion.div
              key={video.id}
              initial={false}
              animate={{
                x: translateX,
                y: translateY,
                scale,
                rotate: rotateZ,
                opacity,
              }}
              transition={
                shouldReduce
                  ? { duration: 0.1 }
                  : { type: "spring", stiffness: 240, damping: 26 }
              }
              style={{ zIndex }}
              onClick={() => {
                if (!isCenter) {
                  setActiveIdx(idx);
                }
              }}
              title={isCenter ? video.title : `Rotate to: ${video.title}`}
              className={`absolute rounded-[26px] border-4 border-white bg-white p-2.5 pb-4 shadow-2xl transition-shadow ${
                isPortrait ? "w-[225px] sm:w-[270px]" : "w-[285px] sm:w-[440px]"
              } ${
                isCenter
                  ? "shadow-[#091e3e]/20 ring-1 ring-[#06a3da]/25"
                  : "cursor-pointer shadow-slate-900/15 hover:brightness-105"
              }`}
            >
              {/* Video Frame */}
              <div
                className={`relative overflow-hidden rounded-2xl bg-slate-950 ${
                  isPortrait ? "aspect-[9/14]" : "aspect-[16/10]"
                }`}
              >
                <video
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={`${video.src}#t=0.1`}
                  playsInline
                  muted={isCenter ? isMuted : true}
                  preload="metadata"
                  onEnded={() => {
                    if (isCenter) setIsPlaying(false);
                  }}
                  onClick={(e) => {
                    if (isCenter) {
                      e.stopPropagation();
                      togglePlayActive();
                    }
                  }}
                  className="h-full w-full object-cover"
                />

                {/* Top Badge on Active Card */}
                <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#091e3e]/80 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold text-white">
                    {video.category}
                  </span>
                  {isCenter && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#06a3da]/90 px-2.5 py-1 text-[10px] font-bold text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                      {isPlaying ? "Playing" : "Reel"}
                    </span>
                  )}
                </div>

                {/* Center Play/Pause + Mute Controls on Active Card */}
                {isCenter && (
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePlayActive();
                      }}
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#091e3e]/85 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-white shadow-lg hover:bg-[#06a3da] transition cursor-pointer"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="h-3.5 w-3.5" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5 fill-white" />
                          Play Reel
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleMuteActive();
                      }}
                      aria-label={isMuted ? "Unmute video" : "Mute video"}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#091e3e]/85 backdrop-blur-md text-white shadow-lg hover:bg-[#06a3da] transition cursor-pointer"
                    >
                      {isMuted ? (
                        <VolumeX className="h-3.5 w-3.5" />
                      ) : (
                        <Volume2 className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                )}
              </div>

              {/* Card Caption */}
              <div className="pt-3 px-1.5 text-center space-y-0.5">
                <h3 className="text-sm sm:text-base font-extrabold text-[#091e3e] truncate">
                  {video.title}
                </h3>
                <p className="text-xs font-semibold text-[#06a3da] truncate">
                  {video.format}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Carousel Controls & Pill Dots */}
      {total > 1 && (
        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous video"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#091e3e] shadow-sm hover:border-[#06a3da] hover:text-[#06a3da] transition cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Video slides">
            {videos.map((v, idx) => {
              const active = idx === safeActive;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Rotate to: ${v.title}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    active
                      ? "w-7 bg-[#091e3e]"
                      : "w-2 bg-slate-300 hover:bg-[#06a3da]"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next video"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#091e3e] shadow-sm hover:border-[#06a3da] hover:text-[#06a3da] transition cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
