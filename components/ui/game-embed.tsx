"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";

interface GameEmbedProps {
  src: string;
  title: string;
}

const FULLSCREEN_STYLE_ID = "__geek_fullscreen_style__";

/**
 * Injected into each iframe document while the embed is fullscreen so the
 * game paints edge-to-edge instead of sitting in a centered box with black
 * bars around it. Covers the common game-page shapes: a single canvas, a
 * body-level container (for DOM games like chess / 3D scenes), or an
 * explicit `#game` / `.game` wrapper.
 */
const FULLSCREEN_CSS = `
  html, body {
    margin: 0 !important;
    padding: 0 !important;
    width: 100vw !important;
    height: 100vh !important;
    max-width: 100vw !important;
    max-height: 100vh !important;
    overflow: hidden !important;
    background: #000 !important;
  }
  body {
    display: flex !important;
    align-items: stretch !important;
    justify-content: stretch !important;
  }
  body > * {
    flex: 1 1 auto !important;
    width: 100vw !important;
    height: 100vh !important;
    max-width: 100vw !important;
    max-height: 100vh !important;
  }
  canvas,
  #game,
  .game,
  [id*="canvas"],
  [class*="canvas"] {
    width: 100vw !important;
    height: 100vh !important;
    display: block !important;
    max-width: none !important;
    max-height: none !important;
  }
`;

export function GameEmbed({ src, title }: GameEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const applyFullscreenStyles = useCallback(() => {
    const doc = iframeRef.current?.contentDocument;
    const win = iframeRef.current?.contentWindow;
    if (!doc || !doc.head) return;
    if (!doc.getElementById(FULLSCREEN_STYLE_ID)) {
      const style = doc.createElement("style");
      style.id = FULLSCREEN_STYLE_ID;
      style.textContent = FULLSCREEN_CSS;
      doc.head.appendChild(style);
    }
    // Kick any game that listens to its own window resize.
    try {
      win?.dispatchEvent(new Event("resize"));
    } catch {
      /* same-origin only — a cross-origin iframe quietly no-ops */
    }
  }, []);

  const removeFullscreenStyles = useCallback(() => {
    const doc = iframeRef.current?.contentDocument;
    const win = iframeRef.current?.contentWindow;
    if (!doc) return;
    doc.getElementById(FULLSCREEN_STYLE_ID)?.remove();
    try {
      win?.dispatchEvent(new Event("resize"));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const handler = () => {
      const next = !!document.fullscreenElement;
      setIsFullscreen(next);
      if (next) applyFullscreenStyles();
      else removeFullscreenStyles();
    };
    document.addEventListener("fullscreenchange", handler);
    return () => document.removeEventListener("fullscreenchange", handler);
  }, [applyFullscreenStyles, removeFullscreenStyles]);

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
        isFullscreen && "max-w-none rounded-none border-0 shadow-none w-screen h-screen",
      )}
    >
      <iframe
        ref={iframeRef}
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
        <span aria-hidden>⛶</span>
        <span>{isFullscreen ? "Exit" : "Fullscreen"}</span>
      </button>
    </div>
  );
}
