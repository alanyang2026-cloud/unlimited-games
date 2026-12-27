"use client";

import { useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface GameEmbedProps {
  src: string;
  title: string;
}

/**
 * Fullscreen behavior: the container fills the screen with a black backdrop,
 * and the iframe is centered at the game's own 16:9 aspect ratio. We do NOT
 * inject CSS into the game document — that reliably broke fixed-grid games
 * (2048 cells became oblong, Memory Match's NEW GAME bar stretched to a
 * giant yellow strip, Blocks went blank). Letterboxing with the game's
 * native size is boring but it is never wrong.
 */
export function GameEmbed({ src, title }: GameEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handler = () => {
      setIsFullscreen(!!document.fullscreenElement);
      // Kick games that redraw on window resize (same-origin only).
      try {
        iframeRef.current?.contentWindow?.dispatchEvent(new Event("resize"));
      } catch {
        /* cross-origin — no-op */
      }
    };
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, []);

  const toggleFullscreen = async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await el.requestFullscreen();
      }
    } catch {
      /* some browsers refuse — nothing to do */
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative rounded-2xl overflow-hidden",
        "border border-white/10 bg-black shadow-2xl shadow-black/50",
        isFullscreen
          ? "w-screen h-screen rounded-none border-0 shadow-none flex items-center justify-center"
          : "w-full max-w-4xl",
      )}
    >
      <iframe
        ref={iframeRef}
        src={src}
        title={title}
        className={cn(
          "block bg-black",
          isFullscreen
            ? // Native aspect ratio, filling whichever dimension is tighter.
              // min(100vw, 100vh * 16/9) for width, then aspect-video for height.
              "aspect-video max-w-[100vw] max-h-[100vh]"
            : "w-full aspect-[4/3] sm:aspect-video",
        )}
        style={
          isFullscreen
            ? { width: "min(100vw, calc(100vh * 16 / 9))", height: "auto" }
            : undefined
        }
        allow="autoplay; gamepad; fullscreen"
        loading="eager"
      />

      <button
        type="button"
        onClick={toggleFullscreen}
        aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
        className={cn(
          "absolute top-3 right-3 z-10",
          "flex items-center gap-1.5 px-3 py-1.5 rounded-lg",
          "bg-black/70 hover:bg-black/90 backdrop-blur-sm",
          "border border-white/15 hover:border-[color:var(--neon-cyan)]",
          "text-white text-xs font-display font-bold tracking-wide",
          "transition-colors duration-150",
          "opacity-70 hover:opacity-100",
        )}
      >
        <span aria-hidden>⛶</span>
        <span>{isFullscreen ? "Exit" : "Fullscreen"}</span>
      </button>
    </div>
  );
}
