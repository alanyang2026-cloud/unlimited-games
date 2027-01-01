export type GameTag =
  | "classic"
  | "puzzle"
  | "action"
  | "arcade"
  | "strategy"
  | "multiplayer"
  | "card"
  | "platformer"
  | "runner"
  | "fighting"
  | "roguelike"
  | "word"
  | "board"
  | "casual"
  | "racing"
  | "io";

export interface Game {
  id: string;
  title: string;
  emoji: string;
  description: string;
  color: string; // tailwind gradient classes
  controls: string;
  /** Classic single-player games surfaced first on the grid, after 🔥 hot ones. */
  classic?: boolean;
  /** Illustrated cover art under /public/covers/, used for OG/share images and card art. */
  cover?: string;
  /** Longer SEO body shown on /play/[id]. Falls back to description if omitted. */
  longDescription?: string;
  /** Category tags powering the homepage category tabs. First tag is primary. */
  tags?: GameTag[];
}

/** Human-readable labels for the category chips in the home page nav. */
export const CATEGORIES: { id: GameTag | "all" | "new"; label: string; emoji: string }[] = [
  { id: "all",         label: "All",         emoji: "🎮" },
  { id: "new",         label: "New",         emoji: "✨" },
  { id: "classic",     label: "Classic",     emoji: "👑" },
  { id: "action",      label: "Action",      emoji: "💥" },
  { id: "puzzle",      label: "Puzzle",      emoji: "🧩" },
  { id: "arcade",      label: "Arcade",      emoji: "🕹️" },
  { id: "strategy",    label: "Strategy",    emoji: "♟️" },
  { id: "multiplayer", label: "Multiplayer", emoji: "👥" },
  { id: "card",        label: "Card",        emoji: "🃏" },
  { id: "platformer",  label: "Platformer",  emoji: "🏃" },
];

/** Game ids added in the last couple of releases — surfaced in the "New" tab. */
export const NEW_IDS = new Set<string>([
  "arcade-brawl", "feeding-frenzy", "hangman", "minesweeper",
  "liars-tavern", "potato-bros", "abyssal-fronts", "pool", "tower-building",
]);

/** The nine canonical classics everybody recognizes — these outrank
 *  everything except 🔥 hot games on the home grid. */
export const CLASSIC_IDS = new Set<string>([
  "snake", "2048", "tetris", "memory-match", "hangman",
  "minesweeper", "breakout", "chess", "feeding-frenzy",
]);

export const GAMES: Game[] = [
  {
    id: "snake",
    title: "Snake",
    emoji: "🐍",
    description: "Eat food, grow longer, don't crash!",
    color: "from-green-500 to-teal-600",
    controls: "Arrow keys / WASD · Swipe on mobile",
    cover: "/covers/cover-snake.png",
    longDescription: "The classic Snake you grew up with, in your browser — no download, no sign-up. Steer with the arrow keys or swipe on mobile, eat food to grow longer, and keep your head away from the walls and from your own tail. The longer you get, the smaller the gaps.",
    tags: ["arcade", "classic"],
  },
  {
    id: "2048",
    title: "2048",
    emoji: "🔢",
    description: "Slide tiles and combine to reach 2048.",
    color: "from-purple-500 to-violet-700",
    controls: "Arrow keys / WASD · Swipe on mobile",
    cover: "/covers/cover-2048.png",
    longDescription: "Slide number tiles with the arrow keys (or swipe on mobile). Every time two matching tiles touch, they merge into the next power of two. Reach the 2048 tile to win — and keep going to chase 4096 and beyond. Free, instant, no download.",
    tags: ["puzzle", "classic"],
  },
  {
    id: "tetris",
    title: "Blocks",
    emoji: "🧱",
    description: "Fit falling polyominoes into the well. Clear lines to score.",
    color: "from-cyan-500 to-blue-600",
    controls: "← → Move · ↑ Rotate · Space Hard drop",
    cover: "/covers/cover-tetris.png",
    longDescription: "A classic falling-blocks puzzle. Rotate and slide each piece as it drops, pack rows tight, and clear full lines before the stack reaches the top. Play free in your browser — no installer, no ads interrupting your run.",
    tags: ["puzzle", "classic"],
  },
  {
    id: "sky-dodge",
    title: "Sky Dodge",
    emoji: "🚀",
    description: "Hold your lane and dodge incoming asteroids. Steer up and down, shoot to clear.",
    color: "from-indigo-500 to-fuchsia-600",
    controls: "↑ ↓ / W S to steer · Space to fire",
    cover: "/covers/cover-sky-dodge.png",
    longDescription: "A fast vertical shooter in a neon asteroid field. Your ship holds the lane while rocks and glowing orbs rain down — weave through the gaps, blast what you can't dodge, and chase the high score. One hit ends the run.",
    tags: ["arcade", "action"],
  },
  {
    id: "breakout",
    title: "Brick Buster",
    emoji: "💥",
    description: "Break every brick. Catch power-ups for wide paddle, laser, and multi-ball.",
    color: "from-rose-500 to-red-600",
    controls: "Mouse / Touch to move paddle · Space to launch",
    cover: "/covers/cover-breakout.png",
    longDescription: "A loud, neon take on the arcade classic. Launch the ball, bounce it off the paddle, and smash every brick in the wall. Catch falling power-ups — wider paddle, piercing laser, multi-ball chaos — and stack combos for a higher score. One life, one wall, clear it all.",
    tags: ["arcade", "classic"],
  },
  {
    id: "memory-match",
    title: "Memory Match",
    emoji: "🃏",
    description: "Flip cards and find all matching pairs.",
    color: "from-pink-500 to-fuchsia-600",
    controls: "Click cards to flip",
    cover: "/covers/cover-memory.png",
    longDescription: "A clean, no-frills memory game. Flip two cards at a time, remember where every symbol lives, and match every pair to clear the board. Great for a quick break — or a long one with the kids.",
    tags: ["puzzle", "classic", "casual"],
  },
  {
    id: "snake-battle",
    title: "Snake Battle",
    emoji: "⚔️",
    description: "Multiplayer snake vs AI bots. Eat, grow, dominate!",
    color: "from-violet-600 to-purple-800",
    controls: "Mouse to steer · Click / Space to boost",
    cover: "/covers/cover-snake-battle.png",
    longDescription: "Snake meets battle royale. Steer a neon snake through an arena full of AI opponents, eat glowing orbs to grow, and cut other snakes off so they crash into you. Boost at the right moment to swerve, or to take out a bigger snake going too fast. Last snake standing.",
    tags: ["multiplayer", "io", "arcade"],
  },
  {
    id: "arcade-brawl",
    title: "Arcade Brawl",
    emoji: "🥊",
    description: "2-4 ragdoll brawl. Airdropped guns, throw the empties!",
    color: "from-fuchsia-600 via-rose-600 to-amber-500",
    controls: "WASD move · J shoot · K throw weapon · (P2: Arrows + 1/2)",
    cover: "/covers/cover-arcade-brawl.png",
    longDescription: "Chaotic ragdoll brawler for 2-4 fighters on randomly generated 2D trap stages. Floppy verlet-physics bodies get flung around by every hit. Parachute-dropped weapon crates deliver pistols, lightsabers, rocket launchers, and snake guns — grab one, blast your opponents, then throw the empty gun at their face. Spinning sawblades, spike patches, and a lava floor finish anyone who falls off. Last ragdoll standing wins the round, first to three wins the match. Solo vs AI, or couch co-op with a friend on the arrow keys.",
    tags: ["fighting", "action"],
  },
  {
    id: "doorman",
    title: "Night Watch",
    emoji: "🚪",
    description: "Verify residents. Spot the imposter. Don't let it in.",
    color: "from-red-900 to-stone-950",
    controls: "Click APPROVE / CLEANER · [B] open resident book",
    tags: ["strategy", "casual"],
  },
  {
    id: "door-escape",
    title: "Find the Door",
    emoji: "🏃",
    description: "30 hand-crafted trap levels. Reach the door — if you can.",
    color: "from-amber-700 to-stone-900",
    controls: "A/D / Arrows · W / Space jump · [R] restart · [T] theme",
    tags: ["platformer", "puzzle"],
  },
  {
    id: "downhill-brawl",
    title: "Downhill Brawl",
    emoji: "🚵",
    description: "Race down the mountain. Dodge, punch, win the trail.",
    color: "from-green-700 to-amber-700",
    controls: "WASD steer · Space / J punch riders · S brake",
    cover: "/covers/cover-downhill-brawl.png",
    longDescription: "Two riders, one mountain. Carve down the neon slope, elbow and punch your way past rivals, and hit the finish first. Lean hard into turns, brake late through the pines, and trade hits while holding your line.",
    tags: ["racing", "action"],
  },
  {
    id: "chess",
    title: "Rated Chess",
    emoji: "♔",
    description: "Climb the ELO ladder. AI scales with your rating.",
    color: "from-amber-600 to-stone-800",
    controls: "Click piece to see moves · Click target to play",
    cover: "/covers/cover-chess.png",
    longDescription: "Full chess with a rating that follows you from game to game. The AI tunes itself to your current ELO, so every game is a real test — not a cakewalk and not a wall. Win to climb, lose to recalibrate.",
    tags: ["strategy", "board", "classic"],
  },
  {
    id: "squish",
    title: "Squishy",
    emoji: "🫧",
    description: "Pick a material. Poke, squish, pop. Pure relaxation.",
    color: "from-pink-400 to-purple-500",
    controls: "Click to poke · Click & drag to squish · Try every material",
    tags: ["casual"],
  },
  {
    id: "abyssal-fronts",
    title: "Abyssal Fronts",
    emoji: "🪖",
    description: "3D RTS at dusk. Mine crystals, extract gas, raise an army, crush the enemy HQ.",
    color: "from-amber-600 via-orange-800 to-stone-900",
    controls: "Left-click select · Double-click same type · Right-click move/attack · SPACE pause",
    longDescription: "A mouse-first real-time strategy game in a fully 3D dusk world — StarCraft-style camera, chamfered rust-era buildings, warm sunset light, bloom on the glowing window strips. You command the Rustfall Collective: rusted scout bikes, scrap mines on debris fields, conscripted riflemen, armored half-tracks. The enemy HQ is hidden by fog at the start — scout first, read the ridge, then strike. A full RTS loop in matches that last four to seven minutes.",
    tags: ["strategy", "action"],
  },
  {
    id: "liars-tavern",
    title: "Liar's Tavern",
    emoji: "🍻",
    description: "3D bluffing cards. Lie, accuse, spin the revolver — survive.",
    color: "from-amber-900 to-stone-950",
    controls: "Click cards · PLAY / CALL LIAR · Space to fire",
    cover: "/covers/cover-liars-tavern.png",
    longDescription: "A 3D bluffing card game set in a dim western saloon. Play the right card, lie about it, or call out your opponent's lie — get it wrong and you spin the revolver. Last cowboy standing wins. Short, tense, and great for a quick round or a whole evening.",
    tags: ["card", "multiplayer", "strategy"],
  },
  {
    id: "potato-bros",
    title: "Potato Bros",
    emoji: "🥔",
    description: "Auto-aim bullet-hell survival. 20 waves, 6 weapons, one tough potato.",
    color: "from-amber-700 to-lime-700",
    controls: "WASD move · Auto-aim · Level up to pick upgrades · Shop between waves",
    tags: ["action", "roguelike"],
  },
  {
    id: "rail-runner",
    title: "Rail Runner",
    emoji: "🏃‍♂️",
    description: "3-lane endless runner. Jump, slide, and swap lanes to survive.",
    color: "from-indigo-700 to-fuchsia-700",
    controls: "← → change lane · Space jump · ↓ slide · swipe on mobile",
    tags: ["runner", "arcade"],
  },
  {
    id: "overclock",
    title: "Overclock",
    emoji: "⚡",
    description: "10-wave shoot-'em-up roguelike. 6-slot inventory, merge same-rarity weapons, tag resonance 2/4/6, tradeoff items. Pick Rookie or Monowield.",
    color: "from-pink-600 to-cyan-500",
    controls: "WASD / arrows · auto-fire · click shop · shift-click to lock",
    tags: ["action", "roguelike"],
  },
  {
    id: "ninja-hop",
    title: "Ninja Hop",
    emoji: "🥷",
    description: "Retro 8-bit side-scroller. Stomp foes, grab scrolls to throw shuriken, reach the pagoda flag.",
    color: "from-red-600 to-blue-900",
    controls: "← → move · Z/Space jump · X/Ctrl shuriken · hold jump = higher",
    tags: ["platformer", "arcade"],
  },
  {
    id: "hangman",
    title: "Hangman",
    emoji: "⚰️",
    description: "Guess the word letter by letter — six wrong tries and you hang. 60 words across easy, normal, hard.",
    color: "from-amber-700 to-stone-900",
    controls: "Click letters / type on keyboard · Enter for next word",
    cover: "/covers/cover-hangman.png",
    longDescription: "The schoolyard classic, online and ad-free. Guess the word letter by letter — six wrong guesses and the stickman swings. 60 words across easy, normal, and hard, with hints to nudge you when you're stuck.",
    tags: ["word", "classic", "casual"],
  },
  {
    id: "minesweeper",
    title: "Minesweeper",
    emoji: "💣",
    description: "The classic. Clear the field without hitting a mine. 3 difficulties, flag-mode for mobile, best times saved.",
    color: "from-green-700 to-stone-900",
    controls: "Click to reveal · right-click or Flag Mode to flag · tap face to restart",
    cover: "/covers/cover-minesweeper.png",
    longDescription: "The Windows classic, playable right in your browser. Clear every safe tile without hitting a mine — use the numbers to deduce where the bombs are, flag the ones you're sure about. Three difficulties, mobile-friendly flag mode, best times saved to your browser.",
    tags: ["puzzle", "classic"],
  },
  {
    id: "feeding-frenzy",
    title: "Feeding Frenzy",
    emoji: "🐠",
    description: "Eat smaller fish to grow through 4 tiers. Dodge bigger fish, snapping clams, mines, pufferfish, submarines.",
    color: "from-cyan-600 to-blue-900",
    controls: "Mouse / touch / arrow keys to swim · Eat smaller · Avoid bigger",
    cover: "/covers/cover-feeding-frenzy.png",
    longDescription: "Swim, eat smaller fish, grow through four size tiers, and try not to get eaten yourself. The sea gets busier as you grow: snapping clams, drifting mines, spiky pufferfish, and submarines all want a piece of you. A chill arcade loop you can dip into for ninety seconds or chase a high score on for ten minutes.",
    tags: ["arcade", "action"],
  },
  {
    id: "pool",
    title: "8-Ball Pool",
    emoji: "🎱",
    description: "Classic 8-ball. Play the computer or a friend on the same screen.",
    color: "from-green-700 to-emerald-950",
    controls: "Mouse to aim · W / S power · Click to shoot · Esc menu",
    longDescription: "Classic 8-ball pool against the computer or a friend on the same screen. Aim with the mouse, set your power with W and S, and click to shoot. Best played with a mouse and keyboard. Based on Classic Pool Game by Chen Shmilovich (henshmi), MIT License, with the computer player made less accurate. Music: \"Bossa Antigua\" by Kevin MacLeod, CC BY 3.0.",
    tags: ["arcade", "multiplayer"],
  },
  {
    id: "tower-building",
    title: "Tower Building",
    emoji: "🏗️",
    description: "Drop swinging blocks and stack the tallest tower.",
    color: "from-red-500 to-orange-600",
    controls: "Click or tap to drop a block",
    longDescription: "Time each drop as the block swings and stack your tower as high as you can. Miss three times and the run is over. Tower Building Game by iamkun (MIT License), embedded from the author's page: https://github.com/iamkun/tower_game",
    tags: ["arcade", "casual"],
  },
];

/** Map each game id to the static HTML file that actually runs the game.
 *  Used only by /play/[id] to embed the game in an iframe. End users
 *  should not land on these URLs directly — getGameUrl() below returns
 *  the SEO-friendly page instead. */
const EMBED_MAP: Record<string, string> = {
  "snake": "/games/snake.html",
  "2048": "/games/2048.html",
  "tetris": "/games/tetris.html",
  "sky-dodge": "/games/sky-dodge.html",
  "breakout": "/games/breakout.html",
  "memory-match": "/games/memory.html",
  "snake-battle": "/games/snake-battle.html",
  "arcade-brawl": "/games/arcade-brawl.html",
  "doorman": "/games/doorman.html",
  "door-escape": "/games/door-escape.html",
  "downhill-brawl": "/games/downhill-brawl.html",
  "chess": "/games/chess.html",
  "squish": "/games/squish.html",
  "liars-tavern": "/games/liars-tavern.html",
  "abyssal-fronts": "/games/abyssal-fronts.html",
  "potato-bros": "/games/potato-bros.html",
  "rail-runner": "/games/rail-runner.html",
  "overclock": "/games/overclock.html",
  "ninja-hop": "/games/ninja-hop.html",
  "hangman": "/games/hangman.html",
  "minesweeper": "/games/minesweeper.html",
  "feeding-frenzy": "/games/feeding-frenzy.html",
  "pool": "/games/pool/index.html",
  "tower-building": "https://iamkun.github.io/tower_game/",
};

/** Public-facing, SEO-indexable URL for a game. */
export function getGameUrl(id: string): string {
  return "/play/" + id;
}

/** Internal iframe src for the game's HTML runtime. */
export function getGameEmbedUrl(id: string): string {
  return EMBED_MAP[id] ?? "";
}

export function getGameById(id: string): Game | undefined {
  return GAMES.find((g) => g.id === id);
}
