"use client";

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
  return (
    <a
      href={getGameUrl(game.id)}
      onClick={onClick}
      className={cn(
        "group relative overflow-hidden rounded-xl bg-[color:var(--surface)]",
        "border border-[color:var(--border)]",
        "transition-[transform,border-color,box-shadow] duration-200",
        "hover:-translate-y-1 hover:border-[color:var(--neon-magenta)]",
        "hover:shadow-[0_8px_30px_-6px_rgba(255,46,136,0.45)]",
        "aspect-square flex flex-col"
      )}
    >
      {game.cover ? (
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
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
    </a>
  );
}
