"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "./badge";
import { cn } from "@/lib/utils";
import type { Game } from "@/lib/games";
import { getGameUrl, NEW_IDS } from "@/lib/games";

interface GameCardProps {
  game: Game;
  hot?: boolean;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
}

export function GameCard({ game, hot = false, onClick, size = "md" }: GameCardProps) {
  const isNew = NEW_IDS.has(game.id);
  const router = useRouter();
  const href = getGameUrl(game.id);
  const [selected, setSelected] = useState(false);
  const rootRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!selected) return;
    // Prefetch so the second click lands instantly.
    router.prefetch(href);
  }, [selected, router, href]);

  useEffect(() => {
    const onOtherSelect = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail !== game.id) setSelected(false);
    };
    const onDocClick = (e: MouseEvent) => {
      if (!selected) return;
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setSelected(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(false);
    };
    window.addEventListener("geek-card-select", onOtherSelect);
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      window.removeEventListener("geek-card-select", onOtherSelect);
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, [game.id, selected]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Honor modifier keys (cmd/ctrl-click → new tab).
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    onClick?.();
    if (!selected) {
      e.preventDefault();
      setSelected(true);
      window.dispatchEvent(
        new CustomEvent("geek-card-select", { detail: game.id }),
      );
    }
    // If already selected, let the <a> navigate naturally.
  };

  const handleDoubleClick = () => {
    // Fast-track: double-click always navigates immediately.
    router.push(href);
  };

  return (
    <a
      ref={rootRef}
      href={href}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      aria-pressed={selected}
      className={cn(
        "group relative overflow-hidden rounded-xl bg-[color:var(--surface)]",
        "border border-[color:var(--border)]",
        "transition-[transform,border-color,box-shadow] duration-200",
        "hover:-translate-y-1 hover:border-[color:var(--neon-magenta)]",
        "hover:shadow-[0_8px_30px_-6px_rgba(255,46,136,0.45)]",
        "aspect-square flex flex-col",
        selected &&
          "z-20 scale-[1.18] border-[color:var(--neon-magenta)] shadow-[0_18px_60px_-10px_rgba(255,46,136,0.75)]",
      )}
    >
      {game.cover ? (
        <div
          className={cn(
            "absolute inset-0 bg-cover bg-center transition-transform duration-500",
            selected ? "scale-110" : "group-hover:scale-110",
          )}
          style={{ backgroundImage: `url(${game.cover})` }}
        />
      ) : (
        <div className={cn("absolute inset-0 bg-gradient-to-br", game.color, "opacity-90")} />
      )}

      {/* Dark title strip — flat, not a soft gradient wash */}
      <div className="absolute inset-x-0 bottom-0 bg-black/80 backdrop-blur-sm border-t border-white/10 px-2.5 py-1.5">
        <div className="flex items-center justify-between gap-2 min-w-0">
          <span
            className={cn(
              "font-display font-bold text-white truncate tracking-tight",
              size === "sm" && "text-xs",
              size === "md" && "text-sm",
              size === "lg" && "text-base"
            )}
          >
            {!game.cover && <span className="mr-1">{game.emoji}</span>}
            {game.title}
          </span>
          <span className="text-[10px] text-[color:var(--neon-cyan)] font-mono opacity-80 shrink-0">
            ▶
          </span>
        </div>
      </div>

      {/* Corner meta badges */}
      <div className="absolute top-1.5 left-1.5 right-1.5 flex items-start justify-between gap-1 z-10">
        {hot ? (
          <Badge variant="hot">🔥 Hot</Badge>
        ) : isNew ? (
          <Badge variant="new">New</Badge>
        ) : (
          <span />
        )}
      </div>

      {/* "Click again to play" overlay when selected */}
      {selected && (
        <div
          className={cn(
            "pointer-events-none absolute inset-0 z-10",
            "flex items-center justify-center",
            "bg-black/40 backdrop-blur-[1px]",
            "animate-[fadeIn_120ms_ease-out]",
          )}
        >
          <div
            className={cn(
              "flex items-center gap-2 rounded-full px-3 py-1.5",
              "bg-[color:var(--neon-magenta)] text-white font-display font-bold text-xs tracking-wide",
              "shadow-[0_6px_24px_-4px_rgba(255,46,136,0.9)]",
            )}
          >
            <span>▶</span>
            <span>Click again to play</span>
          </div>
        </div>
      )}
    </a>
  );
}
