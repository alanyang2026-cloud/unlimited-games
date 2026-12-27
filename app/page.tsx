"use client";

import { useEffect, useMemo, useState } from "react";
import Script from "next/script";
import {
  GAMES,
  CLASSIC_IDS,
  NEW_IDS,
  CATEGORIES,
  getGameUrl,
  type GameTag,
} from "@/lib/games";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GameCard } from "@/components/ui/game-card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

declare global {
  interface Window {
    UGHot?: {
      trackClick: (id: string) => Promise<void>;
      getHotGames: (limit?: number) => Promise<Array<{ id: string; count: number }>>;
    };
  }
}

type CategoryId = (typeof CATEGORIES)[number]["id"];

const DEFAULT_HERO_ID = "arcade-brawl";

function Section({
  eyebrow,
  title,
  count,
  children,
}: {
  eyebrow: string;
  title: string;
  count?: number;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-14">
      <div className="flex items-baseline gap-4 mb-5">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
          {title}
        </h2>
        <span className="text-[color:var(--neon-cyan)] font-mono text-xs tracking-widest">
          {eyebrow}
          {count !== undefined && ` · ${count.toString().padStart(2, "0")}`}
        </span>
      </div>
      {children}
    </section>
  );
}

export default function HomePage() {
  const [hotIds, setHotIds] = useState<Set<string>>(new Set());
  const [cat, setCat] = useState<CategoryId>("all");
  const [heroId, setHeroId] = useState<string>(DEFAULT_HERO_ID);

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

  // When a card is first-click-selected, mirror it into the hero so the
  // big preview at the top updates. Smoothly scroll up so the user sees it.
  useEffect(() => {
    const onCardSelect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (!id || !GAMES.some((g) => g.id === id)) return;
      setHeroId(id);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    window.addEventListener("geek-card-select", onCardSelect);
    return () => window.removeEventListener("geek-card-select", onCardSelect);
  }, []);

  const hero = GAMES.find((g) => g.id === heroId) ?? GAMES[0];
  const hotGames = useMemo(() => GAMES.filter((g) => hotIds.has(g.id)), [hotIds]);
  const newGames = useMemo(() => GAMES.filter((g) => NEW_IDS.has(g.id)), []);
  const classics = useMemo(() => GAMES.filter((g) => CLASSIC_IDS.has(g.id)), []);

  const filtered = useMemo(() => {
    if (cat === "all") return GAMES;
    if (cat === "new") return GAMES.filter((g) => NEW_IDS.has(g.id));
    return GAMES.filter((g) => g.tags?.includes(cat as GameTag));
  }, [cat]);

  const handleClick = (id: string) => {
    if (typeof window !== "undefined" && window.UGHot) {
      window.UGHot.trackClick(id);
    }
  };

  return (
    <div className="relative min-h-screen">
      <Script src="/hot.js" strategy="afterInteractive" />

      {/* --- Top bar: brand + live stats --------------------------------- */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[color:var(--bg)]/85 border-b border-[color:var(--border)]">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center gap-6">
          <a href="/" className="flex items-center gap-2.5 shrink-0 group">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[color:var(--neon-magenta)] text-black font-black text-sm transition-transform group-hover:-rotate-6">
              GG
            </span>
            <span
              className="font-brand text-[10px] text-white tracking-widest hidden sm:inline"
              style={{ textShadow: "0 0 10px rgba(255,46,136,0.6)" }}
            >
              GEEK GAMES
            </span>
          </a>

          {/* Right rail — live ticker */}
          <div className="ml-auto flex items-center gap-4 text-xs font-mono text-[color:var(--text-muted)]">
            <span className="hidden md:inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--neon-cyan)] animate-pulse" />
              {GAMES.length} cabinets online
            </span>
            <a
              href="/privacy"
              className="hidden sm:inline hover:text-[color:var(--neon-cyan)]"
            >
              privacy
            </a>
          </div>
        </div>
      </header>

      {/* --- Hero: a CRT cabinet showing the featured game ---------------- */}
      <section className="relative overflow-hidden border-b border-[color:var(--border)]">
        {/* Diagonal magenta glow */}
        <div className="absolute -top-32 -left-32 w-[640px] h-[640px] rounded-full bg-[color:var(--neon-magenta)] opacity-[0.12] blur-[120px]" />
        <div className="absolute -bottom-40 -right-32 w-[560px] h-[560px] rounded-full bg-[color:var(--neon-cyan)] opacity-[0.10] blur-[120px]" />

        <div className="relative max-w-7xl mx-auto px-4 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: headline block */}
          <div className="lg:col-span-6 relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-[2px] bg-[color:var(--neon-magenta)]" />
              <span className="font-mono text-xs text-[color:var(--neon-cyan)] tracking-widest">
                NOW PLAYING / 001
              </span>
            </div>

            <h1
              className="font-display font-bold text-white tracking-[-0.03em] leading-[0.92] mb-6"
              style={{ fontSize: "clamp(3rem, 7.5vw, 6rem)" }}
            >
              {hero.title.split(" ").map((w, i) => (
                <span key={i} className="block">
                  {w}
                </span>
              ))}
            </h1>

            <p className="text-[color:var(--text-muted)] text-lg leading-relaxed max-w-md mb-8">
              {hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button
                asChild
                variant="primary"
                size="xl"
                className="font-display font-bold tracking-wide"
              >
                <a href={getGameUrl(hero.id)} onClick={() => handleClick(hero.id)}>
                  Play {hero.title}
                </a>
              </Button>
              <div className="flex items-center gap-2 text-xs font-mono text-[color:var(--text-muted)]">
                <span className="w-1 h-1 bg-[color:var(--neon-cyan)]" />
                free
                <span className="w-1 h-1 bg-[color:var(--neon-cyan)]" />
                no sign-up
                <span className="w-1 h-1 bg-[color:var(--neon-cyan)]" />
                instant
              </div>
            </div>
          </div>

          {/* Right: CRT monitor */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[5/4] max-w-[560px] mx-auto">
              {/* Monitor bezel */}
              <div className="absolute inset-0 rounded-[28px] bg-gradient-to-b from-[#1a1340] to-[#07040f] shadow-[0_30px_80px_-20px_rgba(255,46,136,0.45)] p-3">
                {/* Inner screen */}
                <div className="relative w-full h-full rounded-[18px] overflow-hidden border border-white/10 bg-black">
                  {hero.cover ? (
                    <div
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url(${hero.cover})` }}
                    />
                  ) : (
                    <div className={`absolute inset-0 bg-gradient-to-br ${hero.color} flex items-center justify-center`}>
                      <span className="text-[14rem] leading-none drop-shadow-[0_0_30px_rgba(0,0,0,0.5)]">
                        {hero.emoji}
                      </span>
                    </div>
                  )}
                  {/* Faint scanline texture */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 2px, transparent 2px 4px)",
                    }}
                  />
                  {/* One-shot animated scanline */}
                  <div className="scanline" />
                  {/* HUD readout */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-[color:var(--neon-cyan)]/90">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--neon-cyan)] animate-pulse" />
                      READY
                    </span>
                    <span>CAB #{String(GAMES.indexOf(hero) + 1).padStart(3, "0")}</span>
                  </div>
                </div>
              </div>
              {/* Monitor base */}
              <div className="absolute left-1/2 -translate-x-1/2 -bottom-6 w-2/3 h-6 rounded-b-[24px] bg-gradient-to-b from-[#1a1340] to-[#07040f]" />
            </div>
          </div>
        </div>
      </section>

      {/* --- Sticky category filter --------------------------------------- */}
      <div className="sticky top-14 z-40 backdrop-blur-xl bg-[color:var(--bg)]/90 border-b border-[color:var(--border)]">
        <div className="max-w-7xl mx-auto px-4">
          <Tabs value={cat} onValueChange={(v) => setCat(v as CategoryId)}>
            <TabsList className="w-full">
              {CATEGORIES.map((c) => (
                <TabsTrigger key={c.id} value={c.id}>
                  <span className="mr-1.5 text-base">{c.emoji}</span>
                  {c.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* --- Grid sections ----------------------------------------------- */}
      <main className="relative max-w-7xl mx-auto px-4 py-10">
        {cat === "all" ? (
          <>
            {hotGames.length > 0 && (
              <Section eyebrow="playing this week" title="Hot right now" count={hotGames.length}>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                  {hotGames.map((g) => (
                    <GameCard
                      key={g.id}
                      game={g}
                      hot
                      onClick={() => handleClick(g.id)}
                    />
                  ))}
                </div>
              </Section>
            )}

            <Section eyebrow="fresh out the arcade" title="New arrivals" count={newGames.length}>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {newGames.map((g) => (
                  <GameCard
                    key={g.id}
                    game={g}
                    hot={hotIds.has(g.id)}
                    onClick={() => handleClick(g.id)}
                  />
                ))}
              </div>
            </Section>

            <Section eyebrow="wall of fame" title="All-time classics" count={classics.length}>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {classics.map((g) => (
                  <GameCard
                    key={g.id}
                    game={g}
                    hot={hotIds.has(g.id)}
                    onClick={() => handleClick(g.id)}
                  />
                ))}
              </div>
            </Section>

            <Section eyebrow="the full shelf" title="Every game" count={GAMES.length}>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {GAMES.map((g) => (
                  <GameCard
                    key={g.id}
                    game={g}
                    hot={hotIds.has(g.id)}
                    onClick={() => handleClick(g.id)}
                  />
                ))}
              </div>
            </Section>
          </>
        ) : (
          <Section
            eyebrow={CATEGORIES.find((c) => c.id === cat)?.id ?? ""}
            title={CATEGORIES.find((c) => c.id === cat)?.label ?? "Games"}
            count={filtered.length}
          >
            {filtered.length > 0 ? (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                {filtered.map((g) => (
                  <GameCard
                    key={g.id}
                    game={g}
                    hot={hotIds.has(g.id)}
                    onClick={() => handleClick(g.id)}
                  />
                ))}
              </div>
            ) : (
              <p className="text-[color:var(--text-muted)] font-mono text-sm">
                Nothing here yet. More cabinets rolling in soon.
              </p>
            )}
          </Section>
        )}
      </main>

      {/* --- Footer ------------------------------------------------------- */}
      <footer className="relative border-t border-[color:var(--border)] mt-6">
        <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-[color:var(--neon-magenta)] text-black font-black text-xs">
              GG
            </span>
            <span className="font-mono text-xs text-[color:var(--text-muted)]">
              geekgames · built in nz · {new Date().getFullYear()}
            </span>
          </div>
          <div className="flex items-center gap-5 text-xs font-mono text-[color:var(--text-muted)]">
            <a href="/privacy" className="hover:text-[color:var(--neon-cyan)]">privacy</a>
            <span>{GAMES.length} games</span>
            <Badge variant="live">open</Badge>
          </div>
        </div>
      </footer>

      {/* Chrome extension popup — tell parent to swap back to menu */}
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
