import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import {
  GAMES,
  getGameById,
  getGameEmbedUrl,
  getGameUrl,
} from "@/lib/games";

const SITE_URL = "https://unlimitedgames.vercel.app";

/** Pre-render every /play/[id] at build time so Google sees pure HTML. */
export function generateStaticParams() {
  return GAMES.map((g) => ({ id: g.id }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params;
  const game = getGameById(id);
  if (!game) return {};

  const title = `${game.title} — play free in your browser`;
  const description =
    game.longDescription ?? `${game.description} Free, instant, in your browser.`;
  const ogImage = game.cover ?? "/icons/icon.svg";
  const url = SITE_URL + getGameUrl(id);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: "Geek Games",
      title: `${game.title} · Geek Games`,
      description,
      images: [{ url: ogImage, width: 1024, height: 1024, alt: game.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${game.title} · Geek Games`,
      description,
      images: [ogImage],
    },
  };
}

export default async function PlayPage(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const game = getGameById(id);
  if (!game) notFound();

  const embed = getGameEmbedUrl(id);
  const body = game.longDescription ?? game.description;

  // Related games: other classics first, then the rest, same order as GAMES.
  const related = GAMES.filter((g) => g.id !== id).slice(0, 6);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: game.title,
    description: body,
    url: SITE_URL + getGameUrl(id),
    image: game.cover ? SITE_URL + game.cover : undefined,
    applicationCategory: "Game",
    operatingSystem: "Web Browser",
    genre: game.classic ? "Arcade" : undefined,
    gamePlatform: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: { "@type": "Organization", name: "Geek Games" },
  };

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8">
      <Script
        id={`jsonld-${id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="w-full max-w-4xl mb-4 text-sm">
        <a href="/" className="text-purple-400 hover:text-purple-300">
          ← All games
        </a>
      </nav>

      <header className="w-full max-w-4xl mb-5">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-4xl leading-none">{game.emoji}</span>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            {game.title}
          </h1>
        </div>
        <p className="text-slate-400">{game.description}</p>
      </header>

      <div className="w-full max-w-4xl rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl shadow-black/50">
        <iframe
          src={embed}
          title={`${game.title} — Geek Games`}
          className="w-full aspect-[4/3] sm:aspect-video block"
          allow="autoplay; gamepad; fullscreen"
          loading="eager"
        />
      </div>

      <section className="w-full max-w-4xl mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <article className="md:col-span-2">
          <h2 className="text-xl font-bold text-white mb-3">About {game.title}</h2>
          <p className="text-slate-300 leading-relaxed">{body}</p>

          <h2 className="text-xl font-bold text-white mt-8 mb-3">How to play</h2>
          <p className="text-slate-300 leading-relaxed">{game.controls}</p>

          <h2 className="text-xl font-bold text-white mt-8 mb-3">Why play here</h2>
          <ul className="text-slate-300 leading-relaxed space-y-2 list-disc list-inside">
            <li>Free, no sign-up, no download.</li>
            <li>No ads during play.</li>
            <li>No tracking — the only thing saved is your own game progress, in your browser.</li>
            <li>Works in Chrome, Safari, Firefox, Edge, and on mobile.</li>
          </ul>
        </article>

        <aside>
          <h2 className="text-xl font-bold text-white mb-3">More games</h2>
          <ul className="space-y-2">
            {related.map((g) => (
              <li key={g.id}>
                <a
                  href={getGameUrl(g.id)}
                  className="flex items-center gap-3 p-2 rounded-lg border border-white/5 hover:border-white/20 hover:bg-white/5 transition-colors"
                >
                  <span className="text-2xl">{g.emoji}</span>
                  <span className="text-slate-200 text-sm font-semibold">{g.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <footer className="mt-12 text-slate-600 text-xs">
        🇳🇿 Geek Games · Made in New Zealand ·{" "}
        <a href="/privacy" className="hover:text-slate-400 underline underline-offset-2">
          Privacy
        </a>
      </footer>
    </main>
  );
}
