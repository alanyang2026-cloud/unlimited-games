"use client";

import { useRef, useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface GameEmbedProps {
  src: string;
  title: string;
}

export function GameEmbed({ src, title }: GameEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handler = () => {
      setIsFullscreen(!!document.fullscreenElement);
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
      // Some browsers / iframes may refuse — nothing to do.
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full max-w-4xl rounded-2xl overflow-hidden",
        "border border-white/10 bg-black shadow-2xl shadow-black/50",
        isFullscreen && "max-w-none rounded-none border-0 shadow-none",
      )}
    >
      <iframe
        src={src}
        title={title}
        className={cn(
          "w-full block bg-black",
          isFullscreen ? "h-screen" : "aspect-[4/3] sm:aspect-video",
        )}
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
        <span aria-hidden>{isFullscreen ? "⛶" : "⛶"}</span>
        <span>{isFullscreen ? "Exit" : "Fullscreen"}</span>
      </button>
    </div>
  );
}
