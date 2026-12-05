"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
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

  // Automatic rotation every 4 seconds unless hovered, playing, or reduced motion
  useEffect(() => {
    if (shouldReduce || isHovered || isPlaying || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 4000);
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
      className="relative py-4 select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subtle Ambient Blue/Cyan Studio Glow */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto h-96 w-full max-w-2xl rounded-full bg-gradient-to-r from-[#06a3da]/15 via-[#38bdf8]/20 to-[#091e3e]/10 blur-3xl" />

      {/* 3D Fanned Card Deck Stage (Tall Portrait Cards) */}
      <div className="relative mx-auto h-[470px] sm:h-[540px] w-full max-w-5xl overflow-visible flex items-center justify-center">
        {videos.map((video, idx) => {
          const offset = getOffset(idx);
          const abs = Math.abs(offset);
          const isCenter = offset === 0;
          const isVisible = abs <= 2;

          if (!isVisible) return null;

          const stepX = isCompact ? 80 : 185;
          const translateX =
            offset === 0
              ? 0
              : Math.sign(offset) * (abs === 1 ? stepX : stepX * 1.75);
          const scale = isCenter ? 1 : abs === 1 ? (isCompact ? 0.85 : 0.86) : 0.72;
          const rotateZ = isCenter ? 0 : offset * (isCompact ? 3.5 : 4.2);
          const translateY = isCenter ? 0 : abs === 1 ? 14 : 26;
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
                  : { type: "spring", stiffness: 230, damping: 26 }
              }
              style={{ zIndex }}
              onClick={() => {
                if (!isCenter) {
                  setActiveIdx(idx);
                }
              }}
              title={isCenter ? video.title : `Rotate to: ${video.title}`}
              className={`absolute w-[255px] sm:w-[310px] rounded-[26px] border-4 border-white bg-white p-2.5 pb-4 shadow-2xl transition-shadow ${
                isCenter
                  ? "shadow-[#091e3e]/20 ring-1 ring-[#06a3da]/25"
                  : "cursor-pointer shadow-slate-900/15 hover:brightness-105"
              }`}
            >
              {/* Tall Edge-to-Edge Video Frame */}
              <div className="relative h-[340px] sm:h-[410px] overflow-hidden rounded-2xl bg-slate-950">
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

                {/* Top Badge */}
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

                {/* Play/Pause + Mute Controls on Center Card */}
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

      {/* Subtle Progress Indicator Dots (No Carousel Arrow Buttons) */}
      {total > 1 && (
        <div className="mt-3 flex items-center justify-center gap-1.5" role="tablist" aria-label="Video slides">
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
      )}
    </div>
  );
}
