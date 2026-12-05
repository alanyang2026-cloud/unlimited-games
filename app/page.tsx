"use client";

import { useEffect, useMemo, useState } from "react";
import Script from "next/script";
import {
  GAMES,
  CLASSIC_IDS,
  NEW_IDS,
  CATEGORIES,
  getGameUrl,
  type Game,
  type GameTag,
} from "@/lib/games";

// Window global exposed by /public/hot.js
declare global {
  interface Window {
    UGHot?: {
      trackClick: (id: string) => Promise<void>;
      getHotGames: (limit?: number) => Promise<Array<{ id: string; count: number }>>;
    };
  }
}

type CategoryId = (typeof CATEGORIES)[number]["id"];

/** The one game that gets the big hero slot above the fold. */
const HERO_ID = "arcade-brawl";

function GameCard({ game, hot }: { game: Game; hot: boolean }) {
  const handleClick = () => {
    if (typeof window !== "undefined" && window.UGHot) {
      window.UGHot.trackClick(game.id);
    }
  };
  return (
    <a
      href={getGameUrl(game.id)}
      onClick={handleClick}
      className="group relative rounded-xl overflow-hidden border border-white/5 hover:border-purple-400/60 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-900/40 aspect-square flex flex-col items-center justify-center bg-slate-900"
    >
      {game.cover ? (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
            style={{ backgroundImage: `url(${game.cover})` }}
          />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
          <div className="relative z-10 mt-auto w-full px-2 pb-2 text-center">
            <span className="text-white font-black text-xs sm:text-sm leading-tight drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
              {game.title}
            </span>
          </div>
        </>
      ) : (
        <>
          <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-90 group-hover:opacity-100`} />
          <div className="relative z-10 flex flex-col items-center gap-1.5 p-3 text-center">
            <span className="text-4xl sm:text-5xl">{game.emoji}</span>
            <span className="text-white font-bold text-xs sm:text-sm leading-tight">{game.title}</span>
          </div>
        </>
      )}
      {hot && (
        <div className="absolute top-1.5 right-1.5 z-20 flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-red-600/90 backdrop-blur-sm border border-red-300/50 shadow-lg hot-badge">
          <span className="text-[10px] leading-none">🔥</span>
          <span className="text-[9px] font-black text-white tracking-wider uppercase">Hot</span>
        </div>
      )}
      {NEW_IDS.has(game.id) && !hot && (
        <div className="absolute top-1.5 right-1.5 z-20 px-1.5 py-0.5 rounded-full bg-emerald-500/90 border border-emerald-200/50 shadow">
          <span className="text-[9px] font-black text-white tracking-wider uppercase">New</span>
        </div>
      )}
    </a>
  );
}

function GameRow({ title, emoji, games, hotIds }: { title: string; emoji: string; games: Game[]; hotIds: Set<string> }) {
  if (games.length === 0) return null;
  return (
    <section className="mb-10">
      <h2 className="flex items-center gap-2 text-lg sm:text-xl font-black text-white mb-4">
        <span>{emoji}</span>
        <span>{title}</span>
        <span className="text-xs font-normal text-slate-500">· {games.length}</span>
      </h2>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
        {games.map((g) => (
          <GameCard key={g.id} game={g} hot={hotIds.has(g.id)} />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const [hotIds, setHotIds] = useState<Set<string>>(new Set());
  const [cat, setCat] = useState<CategoryId>("all");

  useEffect(() => {
    let cancelled = false;
    async function load() {
      for (let i = 0; i < 20 && !window.UGHot; i++) {
        await new Promise((r) => setTimeout(r, 100));
      }
      if (cancelled || !window.UGHot) return;
      const top = await window.UGHot.getHotGames(3);
      if (cancelled) return;
      setHotIds(new Set(top.map((g) => g.id)));
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const hero = GAMES.find((g) => g.id === HERO_ID) ?? GAMES[0];
  const hotGames = useMemo(
    () => GAMES.filter((g) => hotIds.has(g.id)),
    [hotIds],
  );
  const newGames = useMemo(() => GAMES.filter((g) => NEW_IDS.has(g.id)), []);
  const classics = useMemo(() => GAMES.filter((g) => CLASSIC_IDS.has(g.id)), []);

  const filtered = useMemo(() => {
    if (cat === "all") return GAMES;
    if (cat === "new") return GAMES.filter((g) => NEW_IDS.has(g.id));
    return GAMES.filter((g) => g.tags?.includes(cat as GameTag));
  }, [cat]);

  const handleHeroClick = () => {
    if (typeof window !== "undefined" && window.UGHot) {
      window.UGHot.trackClick(hero.id);
    }
  };

  return (
    <div className="min-h-screen">
      <Script src="/hot.js" strategy="afterInteractive" />

      {/* Sticky header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#07070d]/80 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center gap-4">
          <a href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl">🎮</span>
            <span className="font-black text-white text-lg">
              Geek <span className="text-purple-400">Games</span>
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-1 ml-6 flex-1 overflow-x-auto">
            {CATEGORIES.slice(0, 7).map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={
                  "px-3 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors " +
                  (cat === c.id
                    ? "bg-purple-500 text-white"
                    : "text-slate-400 hover:text-white hover:bg-white/5")
                }
              >
                <span className="mr-1">{c.emoji}</span>{c.label}
              </button>
            ))}
          </nav>
          <div className="ml-auto text-xs text-slate-500 hidden sm:block">
            {GAMES.length} free games · no sign-up
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div
          className="absolute inset-0 opacity-30 blur-2xl scale-110"
          style={hero.cover ? { backgroundImage: `url(${hero.cover})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
        />
        <div className={`absolute inset-0 bg-gradient-to-r ${hero.color} opacity-30`} />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07070d]/40 via-[#07070d]/60 to-[#07070d]" />
        <div className="relative max-w-7xl mx-auto px-4 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-5 gap-8 items-center">
          <div className="md:col-span-3 order-2 md:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-400/40 text-red-200 text-xs font-bold mb-4 uppercase tracking-wider">
              <span>🔥</span> Featured
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mb-3">
              {hero.title}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg mb-6 max-w-xl leading-relaxed">
              {hero.longDescription ?? hero.description}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={getGameUrl(hero.id)}
                onClick={handleHeroClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-900 font-black text-base hover:bg-purple-200 transition-colors shadow-lg shadow-purple-900/50"
              >
                ▶ Play Now
              </a>
              <span className="text-xs text-slate-400">Free · No download · Instant</span>
            </div>
          </div>
          <div className="md:col-span-2 order-1 md:order-2">
            <a
              href={getGameUrl(hero.id)}
              onClick={handleHeroClick}
              className="block aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/60 hover:scale-[1.02] transition-transform"
            >
              {hero.cover ? (
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${hero.cover})` }}
                />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${hero.color} flex items-center justify-center text-7xl`}>
                  {hero.emoji}
                </div>
              )}
            </a>
          </div>
        </div>
      </section>

      {/* Category chips (mobile + wider list) */}
      <div className="sticky top-14 z-40 backdrop-blur-xl bg-[#07070d]/85 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-2 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={
                "px-3 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors shrink-0 " +
                (cat === c.id
                  ? "bg-purple-500 text-white"
                  : "bg-white/5 text-slate-300 hover:bg-white/10")
              }
            >
              <span className="mr-1">{c.emoji}</span>{c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {cat === "all" ? (
          <>
            {hotGames.length > 0 && (
              <GameRow title="Hot This Week" emoji="🔥" games={hotGames} hotIds={hotIds} />
            )}
            {newGames.length > 0 && (
              <GameRow title="New" emoji="✨" games={newGames} hotIds={hotIds} />
            )}
            <GameRow title="Classics" emoji="👑" games={classics} hotIds={hotIds} />
            <GameRow title="All Games" emoji="🎮" games={GAMES} hotIds={hotIds} />
          </>
        ) : (
          <GameRow
            title={CATEGORIES.find((c) => c.id === cat)?.label ?? "Games"}
            emoji={CATEGORIES.find((c) => c.id === cat)?.emoji ?? "🎮"}
            games={filtered}
            hotIds={hotIds}
          />
        )}
      </main>

      <footer className="border-t border-white/5 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center text-slate-500 text-xs">
          🇳🇿 Geek Games · Made in New Zealand · {GAMES.length} free games ·{" "}
          <a href="/privacy" className="hover:text-slate-300 underline underline-offset-2">Privacy</a>
        </div>
      </footer>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .hot-badge { animation: hot-pulse 1.4s ease-in-out infinite; }
        @keyframes hot-pulse {
          0%, 100% { transform: scale(1); box-shadow: 0 0 10px rgba(220,38,38,0.6); }
          50% { transform: scale(1.08); box-shadow: 0 0 20px rgba(220,38,38,0.9); }
        }
      `}</style>

      {/* Chrome extension popup — tell parent to swap back to menu when iframe hits `/` */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            if (window.self !== window.top) {
              try { window.parent.postMessage({ type: 'ug-back-to-menu' }, '*'); } catch(_){}
            }
          `,
        }}
      />
    </div>
  );
}
