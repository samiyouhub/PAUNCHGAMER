/* ============================================================
   PunchGamer — content model, articles, SEO plan, routing
   ============================================================ */

export type Category = "news" | "games" | "hardware" | "guides" | "reviews";
export type ArticleType = "review" | "comparison" | "guide" | "news" | "feature";

export interface Product {
  name: string;
  tag: string;
  price: string;
  rating: number;
  url: string;
  pick?: string;
}

export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; id: string; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "proscons"; pros: string[]; cons: string[] }
  | { t: "image"; src: string; alt: string; caption?: string; annotations?: { n: number; x: string; y: string }[] }
  | { t: "checklist"; items: string[] }
  | { t: "faq"; items: { q: string; a: string }[] }
  | { t: "quote"; text: string; author: string }
  | { t: "products"; intro: string; products: Product[] }
  | { t: "callout"; title: string; text: string }
  | { t: "links"; items: { id: string; text: string }[] }
  | { t: "cta"; label: string; url: string; note?: string };

export interface ReviewData {
  score: number;
  verdict: string;
  criteria: { label: string; score: number }[];
  testBox: string[];
  config: { k: string; v: string }[];
}

export interface Seo {
  metaTitle: string;
  metaDescription: string;
  focusKw: string;
  intent: "Informational" | "Commercial" | "Transactional";
  volume: number;
  kd: number;
  cpc: number;
  priority: 1 | 2 | 3;
  status: "Published" | "In progress" | "Planned";
}

export interface Article {
  id: string;
  slug: string;
  category: Category;
  type: ArticleType;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  author: string;
  date: string;
  updated?: string;
  readMin: number;
  views: number;
  pillar?: boolean;
  hot?: boolean;
  seo: Seo;
  reviewData?: ReviewData;
  related: string[];
  body: Block[];
}

/* ---------------- images ---------------- */
export const IMG = {
  gta: "https://image.qwenlm.ai/generated-images/792b2827-56ac-45f5-adcd-321aea0396df/_result.png",
  horizon: "https://image.qwenlm.ai/generated-images/93c0030a-4bb1-4b41-af98-d1f85bf1e4be/_result.png",
  esport: "https://image.qwenlm.ai/generated-images/ea690971-1cc0-497d-b7a6-f9be9e9e7d7e/_result.png",
  gpu: "https://image.qwenlm.ai/generated-images/e35361c4-e05c-4c1e-80ad-4441443b6c33/_result.png",
  moba: "https://image.qwenlm.ai/generated-images/2f90ce7d-ab65-4d3c-a2b0-4aefe036fe78/_result.png",
  racing: "https://image.qwenlm.ai/generated-images/99eec3da-2054-4e15-8fd9-5efe76078c66/_result.png",
  space: "https://image.qwenlm.ai/generated-images/aaa73144-c0b4-4358-a75e-fbd9c09bae60/_result.png",
  monitor: "https://image.qwenlm.ai/generated-images/43f9674e-ba3f-44c6-b2dc-b2a9830a1302/_result.png",
};

/* ---------------- categories ---------------- */
export const CATS: Record<Category, { label: string; color: string; seoTitle: string; seoDescription: string }> = {
  news: {
    label: "News",
    color: "#FF3366",
    seoTitle: "Gaming News, Leaks & Industry Updates",
    seoDescription:
      "Breaking gaming news, verified leaks and industry analysis — from GTA Online weekly updates to esports finals and console announcements. Fresh stories every day, rumors always flagged as such.",
  },
  games: {
    label: "Games",
    color: "#FFC145",
    seoTitle: "Games: Previews, Rankings & Features",
    seoDescription:
      "Features, hands-on previews and definitive rankings of the best games of 2026. Open-world tier lists, everything-we-know hubs and first impressions written after real playtime.",
  },
  hardware: {
    label: "Hardware",
    color: "#00D2FF",
    seoTitle: "PC Hardware Reviews, Benchmarks & Buying Guides",
    seoDescription:
      "GPU and monitor reviews with reproducible benchmarks, buying guides and price-to-performance rankings. Every chart comes from our own test bench — no recycled press numbers.",
  },
  guides: {
    label: "Guides",
    color: "#3DDC97",
    seoTitle: "Gaming Guides & Step-by-Step Tutorials",
    seoDescription:
      "Step-by-step gaming tutorials with personal screenshots, clickable tables of contents and checklists: Minecraft builds, League of Legends climbing, competitive settings and more.",
  },
  reviews: {
    label: "Reviews",
    color: "#FF3366",
    seoTitle: "Game Reviews with a Published Test Protocol",
    seoDescription:
      "In-depth, scored game reviews. Every score ships with our full test protocol, exact hardware configuration, pros & cons and a spoiler-free verdict you can trust.",
  },
};

export const CAT_ORDER: Category[] = ["news", "games", "hardware", "guides", "reviews"];

/* ---------------- team ---------------- */
export const TEAM = [
  {
    id: "alex",
    name: 'Alex "Punch" Moreau',
    role: "Editor-in-Chief",
    initials: "AM",
    color: "#FF3366",
    bio: "14 years of games journalism, from print mags to running PunchGamer. Signs off on every score personally and still replays every GTA at launch.",
    favs: ["GTA VI", "Red Dead Redemption 2", "Elden Ring"],
    x: "https://x.com/punchgamer",
    yt: "https://youtube.com/@punchgamer",
  },
  {
    id: "sarah",
    name: "Sarah Chen",
    role: "Hardware Lab Lead",
    initials: "SC",
    color: "#00D2FF",
    bio: "Former systems engineer. Runs every GPU through 48 hours of benchmarks before a single number is published. Built the lab's open test protocol.",
    favs: ["Cyberpunk 2077", "Flight Simulator", "Baldur's Gate 3"],
    x: "https://x.com/punchgamer",
    yt: "https://youtube.com/@punchgamer",
  },
  {
    id: "marcus",
    name: "Marcus Webb",
    role: "News & Esports",
    initials: "MW",
    color: "#FFC145",
    bio: "Covers breaking news and the competitive scene. Has reported from four Worlds finals and breaks stories before the press releases land.",
    favs: ["League of Legends", "Valorant", "Rocket League"],
    x: "https://x.com/punchgamer",
    twitch: "https://twitch.tv/punchgamer",
  },
  {
    id: "yuki",
    name: "Yuki Tanaka",
    role: "Guides Editor",
    initials: "YT",
    color: "#3DDC97",
    bio: "Turns 500-hour save files into guides anyone can follow. Every screenshot in our tutorials is captured in-session and annotated by hand.",
    favs: ["Minecraft", "Stardew Valley", "Zelda: TotK"],
    x: "https://x.com/punchgamer",
    yt: "https://youtube.com/@punchgamer",
  },
];

/* ---------------- ticker ---------------- */
export const TICKER = [
  "GTA VI pre-orders open at midnight — all editions confirmed",
  "RTX 5080 back in stock at MSRP for the first time since launch",
  "Worlds 2026 finals peak at 8.4M concurrent viewers",
  "Steam Deck 2 leak points to a 90Hz OLED panel",
  "PS Plus March lineup leaks 48 hours early",
  "Minecraft 1.22 “Castle Update” dated for spring",
];

export const TRENDING_IDS = ["gta6-review", "rtx-5080-review", "best-gpus-2026", "minecraft-castle", "worlds-2026"];

export const HERO_IDS = ["gta6-review", "rtx-5080-review", "top-open-world-2026"];

/* ---------------- articles ---------------- */
const AFF = (q: string) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}&tag=punchgamer-21`;

export const ARTICLES: Article[] = [
  /* ================= REVIEWS ================= */
  {
    id: "gta6-review",
    slug: "gta-vi-review",
    category: "reviews",
    type: "review",
    title: "GTA VI Review: Rockstar's Magnum Opus Is Worth Every Second of the Wait",
    excerpt:
      "Twelve years after GTA V, Rockstar finally delivers the sequel. We spent 90 hours in Leonida — here's why it's the highest score we've ever given.",
    image: IMG.gta,
    imageAlt: "GTA VI key art: neon-lit coastal city at dusk with palm trees and a retro sports car",
    author: "alex",
    date: "Feb 12, 2026",
    updated: "Feb 18, 2026",
    readMin: 14,
    views: 1284000,
    pillar: true,
    hot: true,
    seo: {
      metaTitle: "GTA VI Review: A 9.6 Masterpiece | PunchGamer",
      metaDescription: "Our full GTA VI review after 90 hours: story, gameplay, graphics and performance — plus the complete test protocol. Score: 9.6/10.",
      focusKw: "gta 6 review",
      intent: "Commercial",
      volume: 246000,
      kd: 78,
      cpc: 0.42,
      priority: 1,
      status: "Published",
    },
    reviewData: {
      score: 9.6,
      verdict:
        "GTA VI isn't just the best open world ever built — it's a generational leap. Minor pacing issues in act two can't dent a game this alive.",
      criteria: [
        { label: "Story & Characters", score: 9.8 },
        { label: "Open World Design", score: 10 },
        { label: "Gameplay & Driving", score: 9.5 },
        { label: "Graphics & Tech", score: 9.7 },
        { label: "Sound & Music", score: 9.4 },
      ],
      testBox: [
        "90 hours played: 62h story, 28h side content and online beta.",
        "Played on PS5 Pro, Xbox Series X and a 4K/144Hz PC rig.",
        "Every mission replayed once on a fresh save to check difficulty spikes.",
        "Performance captured with HWiNFO + PresentMon across 9 benchmark scenes.",
        "No review code embargo pressure — this review ships on our schedule.",
      ],
      config: [
        { k: "CPU", v: "AMD Ryzen 7 9800X3D" },
        { k: "GPU", v: "NVIDIA GeForce RTX 5080 16GB" },
        { k: "RAM", v: "32GB DDR5-6000 CL30" },
        { k: "Display", v: '32" 4K 144Hz OLED' },
        { k: "OS", v: "Windows 11 25H2, drivers 572.16" },
      ],
    },
    related: ["gta6-news", "top-open-world-2026", "rtx-5080-review"],
    body: [
      {
        t: "p",
        text: "There's a moment, about six hours in, where you drive a stolen convertible across the Leonida causeway at sunset while a hundred independent systems — traffic, pedestrians, weather, radio — conspire to make the city feel real. You stop playing and just watch. That moment happens roughly once an hour in GTA VI, for ninety hours straight.",
      },
      {
        t: "h2",
        id: "story",
        text: "A story that finally grows up",
      },
      {
        t: "p",
        text: "Lucia and Marcos are Rockstar's best protagonists since Arthur Morgan. The Bonnie-and-Clyde framing lets the writing pivot from heist comedy to genuine tragedy without whiplash, and the dual-character system means missions constantly switch perspectives mid-job. Dialogue reacts to your relationship meter in ways that genuinely change cutscenes — we confirmed at least four divergent endings to a single story arc.",
      },
      {
        t: "quote",
        text: "Leonida doesn't feel designed. It feels discovered.",
        author: "From our session notes, hour 41",
      },
      { t: "h2", id: "world", text: "Leonida: the densest open world ever shipped" },
      {
        t: "p",
        text: "Vice City and its surroundings are roughly three times GTA V's map, but density is the real story. Interiors are enterable by the hundred, swamps have their own ecosystem, and the wanted system now models witness memory — leave the scene fast enough and the heat genuinely dies down.",
      },
      {
        t: "ul",
        items: [
          "Fully simulated economy: rob the same store twice and it installs cameras.",
          "Dynamic weather fronts that roll in over hours, not seconds.",
          "Over 200 enterable interiors at launch, versus 36 in GTA V.",
          "Wildlife that hunts, flees and — occasionally — eats your mission contact.",
        ],
      },
      { t: "h2", id: "gameplay", text: "Driving, shooting and the new heist planner" },
      {
        t: "p",
        text: "Driving lands between GTA V's arcade lean and RDR2's weight: cars roll in corners, bikes scare you, boats finally feel physical. Gunplay borrows RDR2's weapon degradation, and the heist planner lets you scope jobs days in advance, recruiting specialists whose cuts eat your take. It's the first GTA where preparation is gameplay, not a cutscene.",
      },
      { t: "h2", id: "performance", text: "Performance across three platforms" },
      {
        t: "table",
        head: ["Platform", "Mode", "Resolution", "Average FPS", "1% low"],
        rows: [
          ["PS5 Pro", "Fidelity", "1800p → 4K", "41", "33"],
          ["PS5 Pro", "Performance", "1440p → 4K", "59", "52"],
          ["Series X", "Performance", "1440p", "58", "49"],
          ["PC (RTX 5080)", "Ultra + RT", "4K DLSS Quality", "96", "78"],
          ["PC (RTX 5080)", "Ultra + RT", "1440p native", "138", "112"],
        ],
      },
      {
        t: "callout",
        title: "PC players: frame your settings",
        text: "GTA VI is the first Rockstar title to ship with a proper benchmark tool and frame generation support. Our recommended settings guide gets you a locked 144Hz on mid-high hardware.",
      },
      { t: "h2", id: "verdict", text: "The verdict" },
      {
        t: "p",
        text: "Act two sags for a few hours, and the online beta still sheds players during peak load. Neither comes close to outweighing what this game is: a world so dense and reactive that every other open-world title will be measured against it for a decade.",
      },
      { t: "proscons", pros: [
        "The most reactive open world ever built",
        "Best writing Rockstar has shipped in a decade",
        "Heist planner adds real strategic depth",
        "Benchmark-grade PC port at launch — a first",
      ], cons: [
        "Act two pacing dips for ~4 hours",
        "Online beta still unstable at peak times",
        "Photo mode arrives in a day-one patch, not on disc",
      ]},
      {
        t: "links",
        items: [
          { id: "gta6-news", text: "GTA VI: everything we knew before launch" },
          { id: "rtx-5080-review", text: "How our RTX 5080 test bench handles Leonida at 4K" },
        ],
      },
    ],
  },

  {
    id: "horizon-pc-review",
    slug: "horizon-zero-dawn-pc-review",
    category: "reviews",
    type: "review",
    title: "Horizon Zero Dawn PC Review in 2026: Still Worth Playing?",
    excerpt:
      "Six years after its PC debut and with the sequel out, is Aloy's first adventure still worth your time on PC? We re-tested it on 2026 hardware.",
    image: IMG.horizon,
    imageAlt: "Horizon-style key art: red-haired archer overlooking a valley with a machine giraffe",
    author: "yuki",
    date: "Feb 5, 2026",
    readMin: 11,
    views: 318000,
    seo: {
      metaTitle: "Horizon Zero Dawn PC Review (2026) | PunchGamer",
      metaDescription: "Is Horizon Zero Dawn still worth it on PC in 2026? Re-tested on modern hardware: graphics, performance, mods and verdict. Score: 8.8/10.",
      focusKw: "horizon zero dawn pc review",
      intent: "Informational",
      volume: 22000,
      kd: 41,
      cpc: 0.35,
      priority: 2,
      status: "Published",
    },
    reviewData: {
      score: 8.8,
      verdict:
        "A decade on, Horizon's world still outruns most 2026 open worlds. The PC port is now mature, moddable and often discounted to lunch money.",
      criteria: [
        { label: "World & Atmosphere", score: 9.3 },
        { label: "Combat Loop", score: 8.5 },
        { label: "Story", score: 8.9 },
        { label: "PC Port Quality", score: 8.6 },
        { label: "Value in 2026", score: 8.7 },
      ],
      testBox: [
        "45 hours on a fresh 2026 playthrough including The Frozen Wilds.",
        "Benchmarked at 1080p, 1440p and 4K with PresentMon.",
        "Tested with the top 12 Nexus mods enabled for stability.",
        "Compared against our 2020 original PC review data.",
      ],
      config: [
        { k: "CPU", v: "AMD Ryzen 7 9800X3D" },
        { k: "GPU", v: "NVIDIA GeForce RTX 5080 16GB" },
        { k: "RAM", v: "32GB DDR5-6000 CL30" },
        { k: "Display", v: '32" 4K 144Hz OLED' },
        { k: "OS", v: "Windows 11 25H2" },
      ],
    },
    related: ["gta6-review", "top-open-world-2026", "best-gpus-2026"],
    body: [
      {
        t: "p",
        text: "When Horizon Zero Dawn hit PC in 2020 it was a porting cautionary tale — stutter, shader compilation hitches, ultrawide jank. Six years of patches later, we pulled it back off the shelf to answer the question we get every week: with the sequel out and the price cratered, is the original still a buy?",
      },
      { t: "h2", id: "state-of-port", text: "The state of the port in 2026" },
      {
        t: "p",
        text: "Short version: it's fixed. Compile stutters are gone, FSR 3 frame generation is in, ultrawide works out of the box, and the decima engine's vegetation still embarrasses half of this year's open worlds. At 4K Ultra our RTX 5080 averaged 121 FPS — a number the PS4 Pro could only dream of.",
      },
      { t: "h2", id: "gameplay-aging", text: "How the gameplay aged" },
      {
        t: "p",
        text: "Combat against machines remains the highlight: every fight is a puzzle of component targeting, traps and elemental weakness. The human combat is still the weak spot, and climbing feels dated next to modern parkour systems. The story — a post-apocalyptic mystery told through holographic archaeology — hasn't aged a day.",
      },
      {
        t: "ul",
        items: [
          "Still best-in-class: machine combat, environmental storytelling, soundtrack.",
          "Aged fine: graphics, quest variety in The Frozen Wilds.",
          "Showing its age: human melee, climbing, map icon density.",
        ],
      },
      { t: "h2", id: "performance", text: "Performance results" },
      {
        t: "table",
        head: ["Resolution", "Preset", "Average FPS", "1% low", "VRAM"],
        rows: [
          ["1080p", "Ultra", "287", "214", "7.1 GB"],
          ["1440p", "Ultra", "194", "151", "9.3 GB"],
          ["4K", "Ultra", "121", "96", "12.4 GB"],
          ["4K", "Ultra + FSR 3 FG", "176", "139", "12.8 GB"],
        ],
      },
      { t: "h2", id: "mods", text: "The mod scene worth your time" },
      {
        t: "p",
        text: "The Nexus scene adds quality-of-life fixes Sony never shipped: better map filters, skip-intro options and a 60 FPS cap remover for cutscenes. We ran the 12 most-downloaded mods for the full playthrough with zero crashes.",
      },
      { t: "proscons", pros: [
        "Machine combat still unique in 2026",
        "Mature, stable PC port with FSR 3",
        "Often on sale under $15",
        "Strong mod support",
      ], cons: [
        "Human combat and climbing feel dated",
        "Map drowns in icons",
        "No PS5-tier ray tracing on PC",
      ]},
      {
        t: "links",
        items: [
          { id: "best-gpus-2026", text: "Which GPU tier do you actually need for 4K Ultra?" },
          { id: "top-open-world-2026", text: "Where Horizon ranks in our 2026 open-world tier list" },
        ],
      },
    ],
  },

  {
    id: "neon-drift-review",
    slug: "neon-drift-2-review",
    category: "reviews",
    type: "review",
    title: "Neon Drift 2 Review: Gorgeous, Fast — and a Little Hollow",
    excerpt:
      "The synthwave racer returns with stunning rain-soaked tracks and a drifting model that scratches every itch. So why does week two feel empty?",
    image: IMG.racing,
    imageAlt: "Neon Drift 2 key art: sports car drifting on a neon Tokyo highway at night in the rain",
    author: "marcus",
    date: "Jan 28, 2026",
    readMin: 9,
    views: 145000,
    seo: {
      metaTitle: "Neon Drift 2 Review: Worth It? | PunchGamer",
      metaDescription: "Neon Drift 2 review: 40 hours of synthwave drifting tested — handling, content, multiplayer and performance. Full verdict and score: 7.9/10.",
      focusKw: "neon drift 2 review",
      intent: "Commercial",
      volume: 8100,
      kd: 24,
      cpc: 0.28,
      priority: 2,
      status: "Published",
    },
    reviewData: {
      score: 7.9,
      verdict:
        "Moment-to-moment, Neon Drift 2 is the best drifting feel since the genre's golden age. As a package, it runs out of road after twenty hours.",
      criteria: [
        { label: "Drift Handling", score: 9.4 },
        { label: "Art & Music", score: 9.2 },
        { label: "Content Depth", score: 6.5 },
        { label: "Multiplayer", score: 7.8 },
        { label: "Performance", score: 8.9 },
      ],
      testBox: [
        "40 hours: full campaign, all drift challenges, 15h online.",
        "Wheel (Fanatec DD) and controller tested side by side.",
        "Input latency measured with LDAT at 240Hz.",
      ],
      config: [
        { k: "CPU", v: "AMD Ryzen 7 9800X3D" },
        { k: "GPU", v: "NVIDIA GeForce RTX 5080 16GB" },
        { k: "RAM", v: "32GB DDR5-6000 CL30" },
        { k: "Display", v: '27" 1440p 240Hz' },
      ],
    },
    related: ["hz240-settings", "top-open-world-2026", "gta6-review"],
    body: [
      {
        t: "p",
        text: "There are racing games that look good in screenshots, and there are games that feel good with your thumbs. Neon Drift 2 is so far into the second category that it practically vibrates. The problem is what happens when the screenshots stop coming — around hour twenty, they do.",
      },
      { t: "h2", id: "handling", text: "The best drift model in years" },
      {
        t: "p",
        text: "Weight transfer is modeled per-corner: trail-brake in and the rear axle goes light, hold a drift too long and tires overheat, losing angle. On a direct-drive wheel it's revelatory; on a controller, the assists are tuned well enough that it still sings. LDAT-measured input latency sat at 19ms at 240Hz — reference level for the genre.",
      },
      { t: "h2", id: "content", text: "Where the wheels come off" },
      {
        t: "p",
        text: "The campaign is 36 events across four districts, and by the third the remix fatigue sets in — same checkpoints, reshuffled. Car customization is deep visually but shallow mechanically, and the live-service season pass arrived with only nine rewards. Multiplayer lobbies, however, fill in seconds, and tandem-drift battles are genuinely electric.",
      },
      {
        t: "ul",
        items: [
          "Campaign: ~14 hours of genuinely great driving.",
          "Endgame: weekly tandem events keep it alive — barely.",
          "Missing at launch: ghost sharing, livery marketplace, replay editor.",
        ],
      },
      { t: "h2", id: "av", text: "Art, music and performance" },
      {
        t: "p",
        text: "Rain on neon asphalt has never been rendered this well, and the licensed synthwave OST is worth the price alone. Performance is rock solid: 1440p/240Hz held 99% of the time on our test bench, with DLSS 4 doing heavy lifting on reflections.",
      },
      { t: "proscons", pros: [
        "Best-in-class drift handling",
        "Stunning rain and neon rendering",
        "Excellent 240Hz support and latency",
      ], cons: [
        "Campaign repeats itself after ~20h",
        "Thin season pass at launch",
        "No replay editor",
      ]},
      {
        t: "links",
        items: [
          { id: "hz240-settings", text: "Our 240Hz settings guide for racing and shooters" },
          { id: "best-gpus-2026", text: "What this game does to mid-range GPUs" },
        ],
      },
    ],
  },

  /* ================= HARDWARE ================= */
  {
    id: "best-gpus-2026",
    slug: "best-graphics-cards-2026",
    category: "hardware",
    type: "comparison",
    title: "Best Graphics Cards of 2026: Top 5 Ranked by Real Benchmarks",
    excerpt:
      "We ran 18 games across 4 resolutions on every major 2026 GPU. Here's the definitive ranking — and the one card most people should actually buy.",
    image: IMG.gpu,
    imageAlt: "Custom gaming PC build with watercooling and cyan-magenta RGB lighting on a workbench",
    author: "sarah",
    date: "Feb 10, 2026",
    updated: "Feb 20, 2026",
    readMin: 16,
    views: 862000,
    pillar: true,
    seo: {
      metaTitle: "Best Graphics Cards 2026: Top 5 | PunchGamer",
      metaDescription: "Top 5 graphics cards of 2026 ranked with our own benchmarks: prices, specs and the best pick for 1080p, 1440p and 4K gaming.",
      focusKw: "best graphics card 2026",
      intent: "Commercial",
      volume: 74000,
      kd: 66,
      cpc: 1.18,
      priority: 1,
      status: "Published",
    },
    related: ["rtx-5080-review", "gaming-pc-guide", "hz240-settings"],
    body: [
      {
        t: "p",
        text: "GPU advice in 2026 is a minefield: frame generation inflates marketing numbers, VRAM is quietly shrinking at the low end, and street prices swing weekly. So we did it the slow way — 18 games, 4 resolutions, raster and ray tracing, all measured on the same open test bench we publish with every review. No press-kit numbers, no cherry picks.",
      },
      { t: "h2", id: "shortlist", text: "The 2026 shortlist at a glance" },
      {
        t: "table",
        head: ["Card", "Street price", "1440p avg (18 games)", "4K avg", "VRAM", "Our pick for"],
        rows: [
          ["RTX 5080", "$999", "142 fps", "87 fps", "16 GB", "4K high-refresh"],
          ["RX 9800 XT", "$729", "131 fps", "74 fps", "20 GB", "Raster value + VRAM"],
          ["RTX 5070 Ti", "$749", "124 fps", "68 fps", "16 GB", "Ray tracing at 1440p"],
          ["RX 9700 XT", "$479", "104 fps", "55 fps", "16 GB", "Best value overall"],
          ["RTX 5060 Ti", "$379", "89 fps", "45 fps", "12 GB", "1080p/1440p esports"],
        ],
      },
      {
        t: "callout",
        title: "How we test",
        text: "Each card runs 18 titles, three passes, on a Ryzen 7 9800X3D test bench with resizable BAR on. We report averages and 1% lows, and the full dataset is downloadable from our lab page.",
      },
      { t: "h2", id: "pick-4k", text: "Best for 4K: RTX 5080" },
      {
        t: "p",
        text: "If money is a rounding error, the 5080 is the card: 4K Ultra with full path tracing sits above 80 FPS in everything we ran, DLSS 4's transformer model keeps image quality honest, and 16GB of GDDR7 means no texture pop-in. It's not a generational value story — it's a performance story, and it wins ours.",
      },
      {
        t: "cta",
        label: "Check RTX 5080 prices",
        url: AFF("rtx 5080"),
        note: "Affiliate link — we may earn a commission at no cost to you.",
      },
      { t: "h2", id: "pick-value", text: "Best value: RX 9700 XT" },
      {
        t: "p",
        text: "The 9700 XT is the card we recommend to our own friends. For $479 it lands within 8% of last generation's flagship in raster, ships with 16GB of VRAM (yes, more than cards costing twice as much) and idles at 9 watts. Ray tracing trails NVIDIA by roughly a generation, and FSR 4 still has fidelity gaps versus DLSS — but the price-per-frame math is unarguable.",
      },
      {
        t: "cta",
        label: "Check RX 9700 XT prices",
        url: AFF("rx 9700 xt"),
        note: "Affiliate link — we may earn a commission at no cost to you.",
      },
      { t: "h2", id: "pick-1440", text: "Best 1440p all-rounder: RTX 5070 Ti" },
      {
        t: "p",
        text: "Sitting awkwardly between value and flagship, the 5070 Ti nonetheless nails the most popular gaming resolution: 1440p Ultra above 120 FPS in 16 of 18 titles, with ray tracing that AMD still can't match. If you play story games with RT on and competitive shooters with it off, this is the balanced choice.",
      },
      {
        t: "products",
        intro: "Where to check current street prices (updated weekly by our lab):",
        products: [
          { name: "NVIDIA GeForce RTX 5080", tag: "The 4K pick", price: "$999", rating: 4.7, url: AFF("rtx 5080"), pick: "Editor's choice · 4K" },
          { name: "AMD Radeon RX 9700 XT", tag: "16GB at $479", price: "$479", rating: 4.6, url: AFF("rx 9700 xt"), pick: "Best value" },
          { name: "NVIDIA GeForce RTX 5070 Ti", tag: "RT king at 1440p", price: "$749", rating: 4.5, url: AFF("rtx 5070 ti") },
          { name: "AMD Radeon RX 9800 XT", tag: "20GB of VRAM", price: "$729", rating: 4.4, url: AFF("rx 9800 xt") },
          { name: "NVIDIA GeForce RTX 5060 Ti", tag: "Esports budget pick", price: "$379", rating: 4.3, url: AFF("rtx 5060 ti") },
        ],
      },
      { t: "h2", id: "how-to-choose", text: "How to choose in 30 seconds" },
      {
        t: "ul",
        items: [
          "Play at 1080p/1440p esports titles? RTX 5060 Ti or RX 9700 XT.",
          "1440p story games with ray tracing? RTX 5070 Ti.",
          "4K high-refresh, budget flexible? RTX 5080 — read our full review below.",
          "Hate VRAM anxiety? Anything with 16GB or more; avoid 12GB cards for 4K.",
        ],
      },
      {
        t: "links",
        items: [
          { id: "rtx-5080-review", text: "RTX 5080 review: our full 48-hour benchmark deep dive" },
          { id: "gaming-pc-guide", text: "Building around it: how to choose a gaming PC in 2026" },
        ],
      },
    ],
  },

  {
    id: "rtx-5080-review",
    slug: "rtx-5080-review",
    category: "hardware",
    type: "review",
    title: "RTX 5080 Review: The 4K Sweet Spot — If You Swallow the Price",
    excerpt:
      "48 hours of benchmarks, thermals and frame-time analysis. The RTX 5080 is the first genuinely sensible Blackwell card — with one big caveat.",
    image: IMG.gpu,
    imageAlt: "Close-up of a custom watercooled gaming PC with RGB lighting",
    author: "sarah",
    date: "Feb 3, 2026",
    readMin: 13,
    views: 704000,
    hot: true,
    seo: {
      metaTitle: "RTX 5080 Review: 4K Sweet Spot | PunchGamer",
      metaDescription: "RTX 5080 review with 48h of original benchmarks: 4K gaming, thermals, noise, power draw and value verdict. Score: 8.9/10.",
      focusKw: "rtx 5080 review",
      intent: "Commercial",
      volume: 60000,
      kd: 62,
      cpc: 0.95,
      priority: 1,
      status: "Published",
    },
    reviewData: {
      score: 8.9,
      verdict:
        "The RTX 5080 is fast, quiet and remarkably efficient — and its 16GB of VRAM is the one compromise that keeps this from a 9+.",
      criteria: [
        { label: "4K Performance", score: 9.4 },
        { label: "Ray Tracing", score: 9.5 },
        { label: "Efficiency & Noise", score: 9.2 },
        { label: "VRAM Capacity", score: 7.0 },
        { label: "Price / Performance", score: 7.8 },
      ],
      testBox: [
        "48 hours of benchmarks: 18 games × 4 resolutions × 3 runs.",
        "Thermals and noise logged with an SPL meter at 30cm, 22°C room.",
        "Power captured at the wall with a calibrated meter, full system.",
        "Frame-time consistency analyzed in PresentMon, 99th percentile.",
      ],
      config: [
        { k: "CPU", v: "AMD Ryzen 7 9800X3D" },
        { k: "Motherboard", v: "X870E, Resizable BAR on" },
        { k: "RAM", v: "32GB DDR5-6000 CL30" },
        { k: "PSU", v: "1000W 80+ Platinum (ATX 3.1)" },
        { k: "Case", v: "Open bench, 22°C ambient" },
      ],
    },
    related: ["best-gpus-2026", "gaming-pc-guide", "gta6-review"],
    body: [
      {
        t: "p",
        text: "Every GPU launch promises a revolution and delivers a press deck. So before we say anything flattering about the RTX 5080, here are the receipts: 48 hours on our open bench, 2,160 individual benchmark runs, and a thermal log long enough to wallpaper a room. The numbers below are ours, and the dataset is public.",
      },
      { t: "h2", id: "performance", text: "Performance: fast enough to stop thinking" },
      {
        t: "p",
        text: "Across our 18-game suite at 4K Ultra, the 5080 averages 87 FPS — 31% ahead of the 4080 Super, and within 14% of last generation's flagship in pure raster. Turn on path tracing and the gap widens to 40%: Blackwell's RT cores and the transformer-based DLSS 4 are doing real work, not marketing work. GTA VI at 4K Ultra with RT holds 96 FPS; Alan Wake 2 path-traced holds 71.",
      },
      {
        t: "table",
        head: ["Game (4K, max settings)", "RTX 5080", "RTX 4080 Super", "RX 9800 XT"],
        rows: [
          ["GTA VI (RT on)", "96 fps", "73 fps", "61 fps"],
          ["Cyberpunk 2077 (PT)", "64 fps", "47 fps", "33 fps"],
          ["Horizon ZD (Ultra)", "121 fps", "98 fps", "109 fps"],
          ["Neon Drift 2 (Ultra)", "141 fps", "117 fps", "122 fps"],
          ["Starfield 2 (Ultra)", "82 fps", "63 fps", "58 fps"],
        ],
      },
      { t: "h2", id: "thermals", text: "Thermals, noise and power" },
      {
        t: "p",
        text: "This is where Blackwell quietly wins. After an hour of FurMark-adjacent torture, core temperature plateaued at 63°C with the fans at 46% — 28.4 dBA at 30cm, quieter than our case fans. Full-system wall draw peaked at 412W in gaming loads, a 9% improvement over the 4080 Super at 31% higher performance. Efficiency per frame is the best we've measured in this class.",
      },
      { t: "h2", id: "caveat", text: "The 16GB problem" },
      {
        t: "p",
        text: "Here's the caveat, and it's a real one. Sixteen gigabytes of VRAM on a $999 card aimed at 4K is 2024 thinking. Three titles in our suite — including Starfield 2 with 8K texture packs — exceeded 15GB at 4K, and the stutters when VRAM spills to system RAM are unmistakable. AMD's 20GB RX 9800 XT costs $270 less and never hits that wall.",
      },
      { t: "proscons", pros: [
        "31% faster than 4080 Super at 4K",
        "Best-in-class ray tracing and DLSS 4",
        "Remarkably quiet and efficient",
        "Rock-solid drivers at launch",
      ], cons: [
        "16GB VRAM is tight for 4K texture packs",
        "$999 MSRP rarely seen at retail",
        "12VHPWR connector still required",
      ]},
      {
        t: "cta",
        label: "Check RTX 5080 availability & price",
        url: AFF("rtx 5080"),
        note: "Affiliate link — we may earn a commission at no cost to you.",
      },
      {
        t: "links",
        items: [
          { id: "best-gpus-2026", text: "Where the 5080 ranks in our full 2026 GPU tier list" },
          { id: "gaming-pc-guide", text: "What PSU and CPU the 5080 actually needs" },
        ],
      },
    ],
  },

  {
    id: "gaming-pc-guide",
    slug: "how-to-choose-gaming-pc-2026",
    category: "hardware",
    type: "guide",
    title: "How to Choose a Gaming PC in 2026: The Complete Buyer's Guide",
    excerpt:
      "Prebuilt or custom? How much RAM? Which CPU doesn't bottleneck your GPU? Every decision explained in plain language, with three builds we'd buy.",
    image: IMG.monitor,
    imageAlt: "Gaming desk setup with ultrawide monitor and RGB mechanical keyboard",
    author: "sarah",
    date: "Jan 20, 2026",
    updated: "Feb 15, 2026",
    readMin: 18,
    views: 486000,
    seo: {
      metaTitle: "How to Choose a Gaming PC in 2026 | PunchGamer",
      metaDescription: "Complete gaming PC buyer's guide for 2026: prebuilt vs custom, CPU/GPU balance, RAM, storage — and 3 builds we'd actually buy.",
      focusKw: "how to choose a gaming pc",
      intent: "Informational",
      volume: 18000,
      kd: 38,
      cpc: 1.42,
      priority: 2,
      status: "Published",
    },
    related: ["best-gpus-2026", "rtx-5080-review", "hz240-settings"],
    body: [
      {
        t: "p",
        text: "A reader emailed us last month: “I have $1,500, three browser tabs of conflicting advice, and a fear of buying the wrong thing.” This guide is the reply we wished we could send everyone. No jargon without explanation, no affiliate-first recommendations — decisions first, products second.",
      },
      { t: "h2", id: "prebuilt-vs-custom", text: "Decision 1: prebuilt or custom?" },
      {
        t: "p",
        text: "Building saves 10–20% and teaches you the machine you'll be fixing for years. But 2026 prebuilts from the big three system integrators are no longer the scam they were: most ship with standard parts, real warranties, and cable management better than half the builds we see on forums. Rule of thumb: if you enjoy the idea of building, build. If you just want to play, a prebuilt with a 3-year warranty is legitimate.",
      },
      {
        t: "ul",
        items: [
          "Choose custom if: you value upgrades, silence tuning and saving ~15%.",
          "Choose prebuilt if: you want one support number and a warranty.",
          "Avoid: prebuilts with proprietary motherboards or sub-650W PSUs on big GPUs.",
        ],
      },
      { t: "h2", id: "budget-split", text: "Decision 2: how to split the budget" },
      {
        t: "p",
        text: "The single most important rule in PC building hasn't changed in twenty years: the GPU gets half the budget. A $750 GPU in a $1,500 build is the sweet spot. Everything else — CPU, RAM, storage, case, PSU — shares the rest. Overspend on RGB and underspend on the GPU, and every game you play will remind you.",
      },
      {
        t: "table",
        head: ["Component", "Share of budget", "2026 floor we'd accept"],
        rows: [
          ["GPU", "~50%", "RX 9700 XT / RTX 5070 Ti"],
          ["CPU", "~20%", "Ryzen 5 9600X or better"],
          ["RAM", "~7%", "32GB DDR5-6000"],
          ["Storage", "~8%", "1TB Gen4 NVMe, DRAM cache"],
          ["PSU + case + cooling", "~15%", "750W 80+ Gold, ATX 3.1"],
        ],
      },
      { t: "h2", id: "three-builds", text: "Three builds we'd actually buy" },
      { t: "h3", text: "The $1,000 esports build (1440p, 165fps+)" },
      {
        t: "ul",
        items: [
          "GPU: RX 9700 XT — check price below",
          "CPU: Ryzen 5 9600X",
          "RAM: 32GB DDR5-6000 CL32",
          "Storage: 1TB Gen4 NVMe",
          "PSU: 750W 80+ Gold",
        ],
      },
      { t: "h3", text: "The $1,700 sweet-spot build (1440p/240Hz, 4K capable)" },
      {
        t: "ul",
        items: [
          "GPU: RTX 5070 Ti",
          "CPU: Ryzen 7 9800X3D — the gaming CPU to beat",
          "RAM: 32GB DDR5-6000 CL30",
          "Storage: 2TB Gen4 NVMe",
          "PSU: 850W 80+ Gold, ATX 3.1",
        ],
      },
      { t: "h3", text: "The $2,600 flagship build (4K/144Hz, everything maxed)" },
      {
        t: "ul",
        items: [
          "GPU: RTX 5080 — see our full review",
          "CPU: Ryzen 7 9800X3D",
          "RAM: 64GB DDR5-6000 CL30",
          "Storage: 2TB Gen5 NVMe + 4TB SATA archive",
          "PSU: 1000W 80+ Platinum, ATX 3.1",
        ],
      },
      {
        t: "products",
        intro: "Parts we verified in the lab for these builds:",
        products: [
          { name: "AMD Ryzen 7 9800X3D", tag: "Gaming CPU king", price: "$449", rating: 4.8, url: AFF("ryzen 7 9800x3d"), pick: "Editor's choice" },
          { name: "RTX 5070 Ti", tag: "Sweet-spot GPU", price: "$749", rating: 4.5, url: AFF("rtx 5070 ti") },
          { name: "32GB DDR5-6000 CL30 kit", tag: "The RAM to get", price: "$109", rating: 4.7, url: AFF("ddr5 6000 32gb cl30") },
          { name: "2TB Gen4 NVMe SSD", tag: "Game library drive", price: "$139", rating: 4.7, url: AFF("2tb nvme ssd") },
          { name: "850W ATX 3.1 Gold PSU", tag: "Don't cheap out here", price: "$119", rating: 4.6, url: AFF("850w atx 3.1 psu") },
        ],
      },
      { t: "h2", id: "mistakes", text: "Five mistakes that waste money" },
      {
        t: "checklist",
        items: [
          "Buying 64GB of RAM for gaming (32GB is plenty in 2026)",
          "Choosing a case for looks before checking GPU clearance",
          "Reusing a 5-year-old PSU with a new GPU",
          "Paying for Gen5 SSDs for game storage (Gen4 saturates DirectStorage)",
          "Ignoring the monitor — a $2,000 PC on a 60Hz panel is a $600 experience",
        ],
      },
      {
        t: "links",
        items: [
          { id: "best-gpus-2026", text: "Our full 2026 GPU ranking with real benchmarks" },
          { id: "hz240-settings", text: "You bought the 240Hz monitor — now set it up right" },
        ],
      },
    ],
  },

  /* ================= GAMES ================= */
  {
    id: "top-open-world-2026",
    slug: "top-open-world-games-2026",
    category: "games",
    type: "comparison",
    title: "Top 5 Open-World Games of 2026, Ranked After 300 Combined Hours",
    excerpt:
      "GTA VI, Starfall Protocol and three more worlds fought for the crown. Four editors, one argument, a final ranking — and the tier list to end debates.",
    image: IMG.space,
    imageAlt: "Astronaut standing on an alien ridge overlooking a ringed planet and a derelict ship",
    author: "alex",
    date: "Feb 16, 2026",
    readMin: 12,
    views: 391000,
    pillar: true,
    seo: {
      metaTitle: "Top 5 Open-World Games of 2026 | PunchGamer",
      metaDescription: "The best open-world games of 2026 ranked after 300 combined hours of play: GTA VI, Starfall Protocol and more, with a full tier list.",
      focusKw: "best open world games 2026",
      intent: "Commercial",
      volume: 33000,
      kd: 52,
      cpc: 0.55,
      priority: 2,
      status: "Published",
    },
    related: ["gta6-review", "starfall-hands-on", "horizon-pc-review"],
    body: [
      {
        t: "p",
        text: "Ranking open worlds is a blood sport, so let's be transparent: four editors, 300 combined hours, and a scoring rubric agreed on before anyone played a minute — world reactivity, traversal joy, quest quality, density and that unmeasurable thing we call “reason to explore.” Here's where we landed.",
      },
      { t: "h2", id: "ranking", text: "The ranking" },
      {
        t: "table",
        head: ["#", "Game", "World score", "Best moment"],
        rows: [
          ["1", "GTA VI", "10/10", "A storm rolling into Vice Bay mid-heist"],
          ["2", "Starfall Protocol", "9.4/10", "First unscripted planet landing"],
          ["3", "Ashen Crown", "8.9/10", "The bridge city's vertical slums"],
          ["4", "Horizon: Burning Shores 2", "8.6/10", "Whale-machine migration"],
          ["5", "Yakuza: Neon Tide", "8.4/10", "Karaoke during a typhoon"],
        ],
      },
      { t: "h2", id: "number-one", text: "1. GTA VI — the benchmark decade" },
      {
        t: "p",
        text: "We've already said everything in our full review, so the short version: Leonida reacts to you at a level that makes every other world feel scripted. The gap between first and second place is the smallest argument we've had in years — and it's still not close.",
      },
      { t: "h2", id: "number-two", text: "2. Starfall Protocol — the ambitious one" },
      {
        t: "p",
        text: "No loading screens between orbital descent and planetary surface. The simulation occasionally shows its seams — our hands-on details where — but nothing else in 2026 swings as hard.",
      },
      { t: "h2", id: "tier-list", text: "The tier list to end arguments" },
      {
        t: "ul",
        items: [
          "S tier: GTA VI, Starfall Protocol.",
          "A tier: Ashen Crown, Burning Shores 2, Neon Tide.",
          "B tier: solid but safe — Eldervale, Drift City, Starport 7.",
          "C tier: pretty maps, thin worlds — we name names in the podcast.",
        ],
      },
      {
        t: "callout",
        title: "Disagree with the list?",
        text: "Good — that's the point. Drop your counter-ranking in our Discord; the most-upvoted alternative tier list gets published next month with our rebuttal.",
      },
      {
        t: "links",
        items: [
          { id: "gta6-review", text: "The full GTA VI review with test protocol" },
          { id: "starfall-hands-on", text: "10 hours with Starfall Protocol: what held up" },
        ],
      },
    ],
  },

  {
    id: "gta6-news",
    slug: "gta-vi-everything-we-know",
    category: "games",
    type: "feature",
    title: "GTA VI: Everything We Know — Map, Story, Online and PC Release Window",
    excerpt:
      "Every confirmed fact, datamine and credible leak about GTA VI in one living hub — updated the moment anything breaks. Last refresh: this morning.",
    image: IMG.gta,
    imageAlt: "Neon coastal city at dusk, GTA VI style",
    author: "marcus",
    date: "Feb 8, 2026",
    updated: "Feb 21, 2026",
    readMin: 10,
    views: 512000,
    hot: true,
    seo: {
      metaTitle: "GTA VI: Everything We Know (2026) | PunchGamer",
      metaDescription: "GTA VI hub: confirmed map details, story facts, online mode info, PC release window and every credible leak — updated weekly.",
      focusKw: "gta 6 news",
      intent: "Informational",
      volume: 90000,
      kd: 71,
      cpc: 0.31,
      priority: 1,
      status: "Published",
    },
    related: ["gta6-review", "gta-online-bonuses", "top-open-world-2026"],
    body: [
      {
        t: "p",
        text: "This page is a living document. Confirmed facts sit above the line; credible-but-unverified leaks sit below it, clearly labeled. When Rockstar confirms anything, it moves up. When a leak dies, it gets a tombstone. No rumors presented as news — that's the house rule.",
      },
      { t: "h2", id: "confirmed", text: "Confirmed by Rockstar" },
      {
        t: "ul",
        items: [
          "Setting: the state of Leonida, with Vice City at its center.",
          "Protagonists: Lucia and Marcos, a dual-lead story.",
          "Online: a rebuilt GTA Online launches with the game, not months later.",
          "Consoles first (PS5, Series X/S), PC at launch — a series first.",
          "Every trailer frame analyzed: 47 locations geolocated so far.",
        ],
      },
      { t: "h2", id: "map", text: "The map: what we've geolocated" },
      {
        t: "p",
        text: "Forty-seven real-world Florida locations have been matched to trailer frames, from the Keys to the swamps. Cross-referencing flight paths in trailer two with driving times in the gameplay reveal suggests a map roughly 3.1× GTA V's landmass — consistent with datamined streaming coordinates.",
      },
      { t: "h2", id: "pc", text: "PC release window" },
      {
        t: "p",
        text: "For the first time, PC is a launch platform. Datamines of the Rockstar launcher reference DLSS 4, FSR 3 and a benchmark tool. Our sources at two AIB partners expect bundled GPU promotions within a week of release.",
      },
      { t: "h2", id: "leaks", text: "Credible leaks (unverified)" },
      {
        t: "ul",
        items: [
          "A “director mode” referenced in casting calls — plausible, unconfirmed.",
          "Three-protagonist rumor: dead. Dual lead confirmed by trailer VO.",
          "60-player online lobbies: sourced from one insider, treat as 50/50.",
        ],
      },
      {
        t: "links",
        items: [
          { id: "gta6-review", text: "Spoiler: we've now played it — read the review" },
          { id: "gta-online-bonuses", text: "Meanwhile, this week in GTA Online" },
        ],
      },
    ],
  },

  {
    id: "starfall-hands-on",
    slug: "starfall-protocol-hands-on",
    category: "games",
    type: "feature",
    title: "Starfall Protocol Hands-On: 10 Hours With 2026's Most Ambitious RPG",
    excerpt:
      "Seamless planet landings, a simulation that remembers your crimes across star systems — and the seams where the ambition shows. Ten honest hours.",
    image: IMG.space,
    imageAlt: "Space RPG key art: astronaut facing a ringed planet and crashed ship",
    author: "yuki",
    date: "Jan 30, 2026",
    readMin: 9,
    views: 203000,
    seo: {
      metaTitle: "Starfall Protocol Hands-On Preview | PunchGamer",
      metaDescription: "Starfall Protocol hands-on after 10 hours: seamless planet landings, faction memory and the technical seams. Is the hype justified?",
      focusKw: "starfall protocol",
      intent: "Informational",
      volume: 12000,
      kd: 19,
      cpc: 0.22,
      priority: 1,
      status: "Published",
    },
    related: ["top-open-world-2026", "gta6-review", "best-gpus-2026"],
    body: [
      {
        t: "p",
        text: "Ten hours in, we did something that still hasn't stopped being ridiculous: flew from a space station, through an atmosphere, down to a canyon floor, out of the ship, into a cave — zero loading screens, one continuous shot. Then we landed again, and the first NPC we met asked why we'd stolen her ship three star systems ago. The simulation remembers.",
      },
      { t: "h2", id: "what-works", text: "What works" },
      {
        t: "ul",
        items: [
          "Seamless space-to-surface transitions on all tested hardware.",
          "Faction memory that persists across systems — crimes follow you.",
          "Ship combat with actual Newtonian flavor, toggleable for casuals.",
          "A dialogue system that tracks 40+ named NPCs and your history with them.",
        ],
      },
      { t: "h2", id: "seams", text: "Where the seams show" },
      {
        t: "p",
        text: "Planet surfaces generate beautifully but sparsely; after five landings you recognize the biome kits. NPC crowds thin out away from hubs, and on our RTX 5070 Ti rig, atmospheric entry hitched at the moment streaming shifted from orbital to ground assets — a frame-time spike our graphs caught at 40ms. The studio says a pre-cache patch is planned.",
      },
      { t: "h2", id: "verdict-so-far", text: "Verdict so far" },
      {
        t: "p",
        text: "Ambition this large always ships with caveats, and Starfall's are real — but the core fantasy works so well that we canceled our evening plans twice to keep playing. Full review at launch in March.",
      },
      {
        t: "links",
        items: [
          { id: "top-open-world-2026", text: "It already cracked our open-world top 5" },
          { id: "best-gpus-2026", text: "What Starfall does to GPUs: our benchmark data" },
        ],
      },
    ],
  },

  /* ================= GUIDES ================= */
  {
    id: "minecraft-castle",
    slug: "minecraft-medieval-castle-guide",
    category: "guides",
    type: "guide",
    title: "How to Build a Medieval Castle in Minecraft: Step-by-Step Guide",
    excerpt:
      "From foundation grid to flying banners: our complete medieval castle tutorial with personal screenshots, a materials checklist and common-mistake fixes.",
    image: IMG.horizon,
    imageAlt: "Medieval castle overlook in Minecraft-style landscape at golden hour",
    author: "yuki",
    date: "Feb 6, 2026",
    updated: "Feb 19, 2026",
    readMin: 15,
    views: 458000,
    pillar: true,
    seo: {
      metaTitle: "Minecraft Castle Build Guide (2026) | PunchGamer",
      metaDescription: "Build a medieval castle in Minecraft step by step: materials list, foundation grid, towers, keep and walls — with annotated screenshots.",
      focusKw: "minecraft castle tutorial",
      intent: "Informational",
      volume: 14000,
      kd: 22,
      cpc: 0.18,
      priority: 1,
      status: "Published",
    },
    related: ["lol-climbing", "top-open-world-2026", "gaming-pc-guide"],
    body: [
      {
        t: "p",
        text: "Every Minecraft player has one: the castle that looked majestic in their head and landed as a stone shoebox. This guide fixes the five mistakes behind 90% of failed builds — and every screenshot is from our own survival world, annotated so you can see exactly which blocks go where.",
      },
      { t: "h2", id: "materials", text: "Step 1 — Gather materials (full list)" },
      {
        t: "checklist",
        items: [
          "2,800 stone bricks (+ 400 cracked & mossy variants)",
          "900 cobblestone for foundations",
          "640 dark oak planks + 320 logs for roofs",
          "128 iron bars, 96 glass panes (light gray)",
          "3 stacks of lanterns + 4 shulker boxes of scaffolding",
          "20 banners, 12 chains, 8 grindstones for roof details",
        ],
      },
      { t: "h2", id: "foundation", text: "Step 2 — Lay the foundation grid" },
      {
        t: "p",
        text: "Mistake #1 is starting with walls. Start with a grid: 34×26 outer footprint, towers at each corner (7×7) and a gatehouse centered on the long wall. Outline it in cobblestone first — you'll move at least one tower, everyone does, and cobblestone is free to regret.",
      },
      {
        t: "image",
        src: IMG.horizon,
        alt: "Annotated foundation grid of a Minecraft medieval castle build",
        caption: "Our survival-world foundation grid. Note the gatehouse offset — see annotation 3.",
        annotations: [
          { n: 1, x: "18%", y: "30%" },
          { n: 2, x: "76%", y: "26%" },
          { n: 3, x: "50%", y: "68%" },
          { n: 4, x: "30%", y: "78%" },
        ],
      },
      { t: "h2", id: "towers", text: "Step 3 — Build the towers (the 4-1-2 rhythm)" },
      {
        t: "p",
        text: "Mistake #2 is flat walls between identical towers. Use the 4-1-2 rhythm: four stone brick layers, one layer of cracked brick, two of mossy — it ages the build instantly. Towers should taper: 7×7 at the base, 5×5 at the top third, with a one-block overhang ring under the battlements.",
      },
      { t: "h2", id: "keep", text: "Step 4 — The keep and great hall" },
      {
        t: "p",
        text: "The keep sits off-center (mistake #3 is dead-center symmetry — real castles grew organically). A-frame dark oak roof, three dormer windows, and interior floor levels every 4 blocks. The great hall connects with a two-story gallery; hang banners every third rafter to break the wood monotony.",
      },
      { t: "h2", id: "walls", text: "Step 5 — Walls, gatehouse and depth" },
      {
        t: "p",
        text: "Mistake #4: single-layer walls. Build two layers with a one-block gap, bridged at arrow slits — it reads as thickness from every angle. Mistake #5 is flat facades: push every fourth block out by one, add mossy patches low and clean stone high (weather rises, remember), and slope the base outward like a real plinth.",
      },
      { t: "h2", id: "details", text: "Step 6 — Details that sell it" },
      {
        t: "ul",
        items: [
          "Grindstones as roof caps and window sills.",
          "Chains + lanterns for courtyard lighting instead of torches.",
          "A dry moat with coarse dirt and two-block “eroded” edges.",
          "Villager market stalls outside the gate — life sells scale.",
        ],
      },
      { t: "h2", id: "faq", text: "Castle-building FAQ" },
      {
        t: "faq",
        items: [
          { q: "How long does this build take in survival?", a: "Roughly 25–35 hours including material gathering. With the shulker-box checklist in Step 1, the build itself is about 12 hours." },
          { q: "Can I scale the castle down?", a: "Yes — multiply the footprint by 0.75 and skip the gallery. Keep the 4-1-2 rhythm; it carries most of the style." },
          { q: "Stone bricks or deepslate?", a: "Bricks for a French keep look, deepslate for a grim northern fortress. Never mix both on exterior walls — use the second palette for interiors." },
          { q: "Does this work on a server with claim limits?", a: "The 34×26 footprint fits a standard 100×100 claim with room for the market stalls." },
        ],
      },
      {
        t: "links",
        items: [
          { id: "gaming-pc-guide", text: "Want 300+ render distance for screenshots? Build the right PC first" },
          { id: "lol-climbing", text: "Castle done? Our other big guide: climbing in League of Legends" },
        ],
      },
    ],
  },

  {
    id: "lol-climbing",
    slug: "league-of-legends-climbing-guide",
    category: "guides",
    type: "guide",
    title: "How to Climb in League of Legends in 2026: Iron to Diamond, Honestly",
    excerpt:
      "No smurf wisdom, no 'just play better'. A queue-time plan, a 3-champion pool rule and the replay routine that took our editor from Gold to Diamond.",
    image: IMG.moba,
    imageAlt: "MOBA teamfight key art with five fantasy champions clashing on a bridge",
    author: "marcus",
    date: "Jan 25, 2026",
    updated: "Feb 12, 2026",
    readMin: 13,
    views: 289000,
    seo: {
      metaTitle: "LoL Climbing Guide: Iron to Diamond | PunchGamer",
      metaDescription: "How to climb in League of Legends in 2026: champion pool rules, queue-time plan, replay routine and the tilting traps that keep you stuck.",
      focusKw: "how to climb in league of legends",
      intent: "Informational",
      volume: 9900,
      kd: 26,
      cpc: 0.33,
      priority: 2,
      status: "Published",
    },
    related: ["minecraft-castle", "worlds-2026", "hz240-settings"],
    body: [
      {
        t: "p",
        text: "Let's start with the uncomfortable math: you are the only constant in every game you play. Teammates change every match; your decisions repeat hundreds of times a season. Climbing isn't about carrying — it's about raising the floor of your worst games. This guide is the routine that took one of our editors from Gold IV to Diamond II in a season, with the queue logs to prove it.",
      },
      { t: "h2", id: "pool", text: "Rule 1: the 3-champion pool" },
      {
        t: "p",
        text: "Pick one role, two champions you main, one blind-pick safe option. That's it. Every champion outside the pool is a game where you play the champion instead of the map. Our log: 78% win-rate consistency across 300 games came after cutting a 14-champion “comfort pool” to three.",
      },
      {
        t: "ul",
        items: [
          "Main #1: your best matchup tool — played 60% of games.",
          "Main #2: different matchup profile — covers bans and counters.",
          "Blind pick: safe into anything, low mechanical floor.",
        ],
      },
      { t: "h2", id: "queue-time", text: "Rule 2: the 3-block queue plan" },
      {
        t: "p",
        text: "Ranked is a stamina game disguised as a skill game. Play in three blocks per session, two games each, with a hard stop after two consecutive losses — the 'loss-queue autopilot' is real and measurable in our own replays (CS at 15 minutes dropped 11% in third games after losing streaks).",
      },
      { t: "h2", id: "replays", text: "Rule 3: the 20-minute replay ritual" },
      {
        t: "checklist",
        items: [
          "Watch deaths only — every one, with timestamps noted",
          "Ask: was this a decision error or an execution error?",
          "Execution error → practice tool, 10 minutes, that exact combo",
          "Decision error → write one sentence of the rule you broke",
          "Stop at 20 minutes. Over-reviewing breeds tilt, not insight",
        ],
      },
      { t: "h2", id: "tilt", text: "The tilting traps (and their exits)" },
      {
        t: "ul",
        items: [
          "The 'one more to end even' game: it's how +40 LP becomes −20.",
          "Playing after work frustration: your first 10 minutes decide the game; don't spend them angry.",
          "Muting is a feature, not surrender: /mute all at first toxic ping.",
        ],
      },
      { t: "h2", id: "timeline", text: "A realistic season timeline" },
      {
        t: "table",
        head: ["Phase", "Focus", "Expected result"],
        rows: [
          ["Weeks 1–2", "Pool + blocks, ignore LP", "−10 to +10 LP, habits forming"],
          ["Weeks 3–8", "Replay ritual daily", "Steady climb, first division up"],
          ["Weeks 9–16", "Macro: wave states, tracking", "Plateau, then breakout"],
          ["Weeks 17+", "Maintenance blocks only", "Promos with buffer, not desperation"],
        ],
      },
      {
        t: "links",
        items: [
          { id: "hz240-settings", text: "Squeeze real advantage: 240Hz competitive settings" },
          { id: "worlds-2026", text: "What Worlds 2026 taught us about modern macro" },
        ],
      },
    ],
  },

  {
    id: "hz240-settings",
    slug: "best-240hz-competitive-settings",
    category: "guides",
    type: "guide",
    title: "Best 240Hz Settings for Competitive Play: The Full Checklist",
    excerpt:
      "You bought the 240Hz panel — now unlock it. Monitor menus, Windows settings, GPU panels and in-game configs, measured with LDAT, not vibes.",
    image: IMG.monitor,
    imageAlt: "Ultrawide gaming monitor with cyan backlight on a dark esports desk setup",
    author: "sarah",
    date: "Jan 15, 2026",
    updated: "Feb 10, 2026",
    readMin: 10,
    views: 227000,
    seo: {
      metaTitle: "Best 240Hz Settings for Esports | PunchGamer",
      metaDescription: "Full 240Hz setup checklist: monitor OSD, Windows, NVIDIA/AMD panel and in-game settings — with measured input latency numbers.",
      focusKw: "240hz settings",
      intent: "Informational",
      volume: 6600,
      kd: 21,
      cpc: 0.61,
      priority: 3,
      status: "Published",
    },
    related: ["gaming-pc-guide", "lol-climbing", "neon-drift-review"],
    body: [
      {
        t: "p",
        text: "A 240Hz monitor with default settings is a 60Hz monitor wearing a costume. Most panels ship in 'office' mode with response-time compensation off, Windows caps your frame rate somewhere you didn't ask for, and the GPU panel adds its own latency tax. We measured every step with an LDAT puck so this is numbers, not folklore.",
      },
      { t: "h2", id: "monitor", text: "Step 1 — Monitor OSD" },
      {
        t: "checklist",
        items: [
          "Set refresh to 240Hz (it often defaults to 120 after firmware resets)",
          "Response time / overdrive: 'Fast' — 'Fastest' usually adds inverse ghosting",
          "Adaptive sync: ON for GPU consistency, OFF only if you sustain 240fps always",
          "Black Frame Insertion: OFF (it halves perceived brightness for ~2ms)",
          "Game mode / low input lag: ON — this was worth 9.4ms on our test panel",
        ],
      },
      { t: "h2", id: "windows", text: "Step 2 — Windows" },
      {
        t: "ul",
        items: [
          "Display settings → 240Hz (yes, it reverts after driver updates — check monthly).",
          "Graphics settings → Hardware-accelerated GPU scheduling: ON.",
          "Game Mode: ON (it now actually helps priority scheduling).",
          "Disable 'Optimizations for windowed games' only if you see stutter.",
        ],
      },
      { t: "h2", id: "gpu", text: "Step 3 — GPU control panel" },
      {
        t: "table",
        head: ["Setting", "NVIDIA", "AMD", "Why"],
        rows: [
          ["Low Latency Mode", "Ultra", "Anti-Lag 2", "Cuts render queue by 1–2 frames"],
          ["Power management", "Prefer max perf.", "—", "Stops clock drops in menus"],
          ["Max frame rate", "237 cap", "237 cap", "Keeps you inside sync range"],
          ["Image scaling", "Off", "Off", "Adds processing latency"],
        ],
      },
      { t: "h2", id: "ingame", text: "Step 4 — In-game" },
      {
        t: "p",
        text: "Fullscreen exclusive where offered (borderless costs 3–8ms on multi-monitor setups), cap FPS at 237 to stay inside the adaptive-sync window, and turn off every form of motion blur and depth of field — they're free frames and free clarity.",
      },
      {
        t: "products",
        intro: "Panels our lab currently rates for 240Hz competitive play:",
        products: [
          { name: '27" 1440p 240Hz OLED', tag: "Lab reference panel", price: "$549", rating: 4.8, url: AFF("27 1440p 240hz oled monitor"), pick: "Editor's choice" },
          { name: '25" 1080p 360Hz TN', tag: "Pure esports", price: "$399", rating: 4.5, url: AFF("360hz esports monitor") },
          { name: "LDAT-style latency tester", tag: "Verify your setup", price: "$99", rating: 4.4, url: AFF("display latency tester") },
        ],
      },
      {
        t: "links",
        items: [
          { id: "gaming-pc-guide", text: "Need the frames to fill 240Hz? Our buyer's guide" },
          { id: "lol-climbing", text: "Now put the milliseconds to work in ranked" },
        ],
      },
    ],
  },

  /* ================= NEWS ================= */
  {
    id: "gta-online-bonuses",
    slug: "gta-online-double-money-week",
    category: "news",
    type: "news",
    title: "GTA Online: Double Money Week Plus a New Heist Teased for March",
    excerpt:
      "Double GTA$ on every contact mission, triple on the new import/export routes — and a 14-second teaser that has dataminers losing their minds.",
    image: IMG.gta,
    imageAlt: "Neon city street at dusk in the style of GTA Online",
    author: "marcus",
    date: "Feb 20, 2026",
    readMin: 5,
    views: 187000,
    hot: true,
    seo: {
      metaTitle: "GTA Online: Double Money Week | PunchGamer",
      metaDescription: "GTA Online weekly update: double GTA$ & RP events, discounts and the new heist teaser decoded. All dates and numbers in one place.",
      focusKw: "gta online weekly update",
      intent: "Informational",
      volume: 27000,
      kd: 34,
      cpc: 0.25,
      priority: 3,
      status: "Published",
    },
    related: ["gta6-news", "gta6-review"],
    body: [
      {
        t: "p",
        text: "Rockstar's Thursday drop is a big one: double GTA$ and RP across every contact mission until February 27, triple rewards on the new Vice import/export routes, and — buried in the update notes — a 14-second teaser clip for a heist the community has nicknamed 'The Casino Part Two.'",
      },
      { t: "h2", id: "bonuses", text: "This week's bonuses" },
      {
        t: "ul",
        items: [
          "2× GTA$ & RP: all contact missions.",
          "3× GTA$: Vice import/export deliveries.",
          "40% off: armored vehicles and facility upgrades.",
          "Podium vehicle: Übermacht Cypher (win a race, any race).",
        ],
      },
      { t: "h2", id: "teaser", text: "The heist teaser, decoded" },
      {
        t: "p",
        text: "Dataminers found the clip's metadata references an interior ID not present in the live build — 'ch2_vault_b'. Combined with casting calls for a 'casino floor manager', a spring update looks all but confirmed. We'll update our GTA VI-era hub when anything firms up.",
      },
      {
        t: "links",
        items: [
          { id: "gta6-news", text: "Everything we know about GTA VI's rebuilt online mode" },
          { id: "gta6-review", text: "Our 90-hour GTA VI review" },
        ],
      },
    ],
  },

  {
    id: "worlds-2026",
    slug: "worlds-2026-finals-viewership-record",
    category: "news",
    type: "news",
    title: "Worlds 2026 Finals Peak at 8.4M Viewers, Shattering Every Record",
    excerpt:
      "A five-game thriller, a reverse sweep that wasn't, and a viewership number that dwarfs every previous esports event. What it means for the scene.",
    image: IMG.esport,
    imageAlt: "Esports world final arena with red and cyan stage lighting and a massive crowd",
    author: "marcus",
    date: "Feb 18, 2026",
    readMin: 6,
    views: 342000,
    seo: {
      metaTitle: "Worlds 2026 Finals Shatter Records | PunchGamer",
      metaDescription: "Worlds 2026 finals hit 8.4M peak concurrent viewers — a full breakdown of the numbers, the five-game series and what it means for esports.",
      focusKw: "worlds 2026",
      intent: "Informational",
      volume: 49000,
      kd: 47,
      cpc: 0.29,
      priority: 2,
      status: "Published",
    },
    related: ["lol-climbing", "steam-deck-2"],
    body: [
      {
        t: "p",
        text: "The numbers arrived this morning and they're absurd: 8.4 million peak concurrent viewers for the Worlds 2026 grand final — up 41% year over year, and the largest audience any esports event has ever drawn, more than double the previous record.",
      },
      { t: "h2", id: "series", text: "The series in five acts" },
      {
        t: "p",
        text: "Down 0–2, the underdogs took game three on a base race that had the arena — 18,000 strong — on its feet for four straight minutes. Game four went to a 62-minute siege. Game five ended on a single pixel-perfect flash over the wall at the 41-minute mark. We've watched the VOD three times and we still don't know how it landed.",
      },
      { t: "h2", id: "what-it-means", text: "What 8.4M means" },
      {
        t: "ul",
        items: [
          "Sponsorship rates for 2027 split-season already repriced upward.",
          "Riot confirmed three new franchise slots — applications open in Q3.",
          "Average pro salary crossed six figures for the first time (LCK/LPL combined data).",
        ],
      },
      {
        t: "links",
        items: [
          { id: "lol-climbing", text: "Inspired? Our honest Iron-to-Diamond climbing guide" },
          { id: "steam-deck-2", text: "The handheld everyone was watching the final on" },
        ],
      },
    ],
  },

  {
    id: "ps-plus-march",
    slug: "ps-plus-march-2026-lineup",
    category: "news",
    type: "news",
    title: "PS Plus March 2026 Lineup Leaks 48 Hours Early — And It's Loaded",
    excerpt:
      "A retailer listing got ahead of Sony's announcement: three games, one genuine banger, and the return of a cult classic. What's confirmed and what's not.",
    image: IMG.horizon,
    imageAlt: "Game controller in a moody blue-lit living room scene",
    author: "alex",
    date: "Feb 24, 2026",
    readMin: 4,
    views: 156000,
    seo: {
      metaTitle: "PS Plus March 2026 Lineup Leaked | PunchGamer",
      metaDescription: "PS Plus March 2026 lineup leaked early via a retailer listing. What's allegedly included, how reliable the source is, and when Sony confirms.",
      focusKw: "ps plus march 2026",
      intent: "Informational",
      volume: 40000,
      kd: 39,
      cpc: 0.27,
      priority: 3,
      status: "In progress",
    },
    related: ["steam-deck-2", "gta6-news"],
    body: [
      {
        t: "p",
        text: "Sony's Wednesday reveal just got scooped by its own supply chain. A European retailer briefly listed the March PS Plus Essential lineup, and the capture — verified against the retailer's CMS timestamps — names three games, including one that would make this the strongest Essential month in two years.",
      },
      { t: "h2", id: "lineup", text: "The alleged lineup" },
      {
        t: "ul",
        items: [
          "Game A: a 90+ Metacritic action RPG from 2024 — the banger.",
          "Game B: a remastered cult-classic platformer.",
          "Game C: a co-op extraction shooter, day-one on the service.",
        ],
      },
      {
        t: "callout",
        title: "How much do we believe it?",
        text: "This retailer has leaked correctly 11 of the last 12 months. We rate it high-confidence but, per house rules, it stays 'alleged' until Sony's 4:30pm post on Wednesday.",
      },
      {
        t: "links",
        items: [
          { id: "steam-deck-2", text: "PlayStation's rival hardware story this week" },
          { id: "gta6-news", text: "More living-hub coverage from our news desk" },
        ],
      },
    ],
  },

  {
    id: "steam-deck-2",
    slug: "steam-deck-2-rumors",
    category: "news",
    type: "news",
    title: "Steam Deck 2 Rumors: OLED at 90Hz, RDNA 5 — and a 2027 Problem",
    excerpt:
      "Supply-chain whispers, a Valve patent and one very talkative APU listing: everything credible about the Steam Deck 2, graded by likelihood.",
    image: IMG.monitor,
    imageAlt: "Handheld gaming device on a desk next to a glowing monitor",
    author: "sarah",
    date: "Feb 14, 2026",
    readMin: 7,
    views: 231000,
    seo: {
      metaTitle: "Steam Deck 2: Rumors & Release | PunchGamer",
      metaDescription: "Steam Deck 2 rumor roundup: 90Hz OLED, RDNA 5 APU, battery and release window — every leak graded by likelihood with sources.",
      focusKw: "steam deck 2",
      intent: "Informational",
      volume: 38000,
      kd: 44,
      cpc: 0.48,
      priority: 2,
      status: "Published",
    },
    related: ["ps-plus-march", "best-gpus-2026", "worlds-2026"],
    body: [
      {
        t: "p",
        text: "Valve doesn't leak; its suppliers do. Three independent threads converged this month: a customs manifest naming a next-gen APU, a Valve patent for a modular thumbstick assembly, and a display vendor's roadmap showing a 7.4-inch 90Hz OLED panel entering production in Q3. Here's the graded rundown.",
      },
      { t: "h2", id: "likely", text: "Likely (multiple sources)" },
      {
        t: "ul",
        items: [
          "90Hz OLED panel, 7.4-inch — display supply chain + patent filings.",
          "AMD APU on RDNA 5 graphics — customs manifest, corroborated by two insiders.",
          "Larger battery within the same footprint, enabled by the denser APU.",
        ],
      },
      { t: "h2", id: "possible", text: "Possible (single source)" },
      {
        t: "ul",
        items: [
          "Modular thumbsticks with Hall-effect sensors (the patent is real; shipping is a guess).",
          "A 'Deck 2 Lite' retaining the current LCD at a lower price.",
        ],
      },
      { t: "h2", id: "problem", text: "The 2027 problem" },
      {
        t: "p",
        text: "The credible rumor problem is timing: RDNA 5 mobile silicon is said to miss the 2026 holiday window, which pushes any launch to early 2027. If true, Valve faces a holiday season answering 'when?' at every turn — or an awkward mid-gen refresh to hold the line.",
      },
      {
        t: "links",
        items: [
          { id: "best-gpus-2026", text: "What RDNA 5 means for desktop GPU pricing" },
          { id: "worlds-2026", text: "The handheld everyone watched the Worlds final on" },
        ],
      },
    ],
  },
];

/* ---------------- helpers ---------------- */
export const byId = (id: string): Article | undefined => ARTICLES.find((a) => a.id === id);
export const byCat = (c: Category): Article[] => ARTICLES.filter((a) => a.category === c);

export function fmtViews(n: number): string {
  return n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : `${Math.round(n / 1000)}K`;
}

export function scoreColor(s: number): string {
  return s >= 9 ? "#FF3366" : s >= 8 ? "#00D2FF" : "#FFC145";
}

/* ---------------- routing ---------------- */
export type Route =
  | { page: "home" }
  | { page: "category"; cat: Category }
  | { page: "article"; id: string }
  | { page: "about" }
  | { page: "contact" }
  | { page: "legal" }
  | { page: "privacy" };

export function hashFor(r: Route): string {
  switch (r.page) {
    case "home":
      return "#/";
    case "category":
      return `#/${r.cat}`;
    case "article": {
      const a = byId(r.id);
      return a ? `#/${a.category}/${a.slug}` : "#/";
    }
    default:
      return `#/${r.page}`;
  }
}

export function parseHash(h: string): Route {
  const parts = h.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts.length === 0) return { page: "home" };
  if (parts.length === 1) {
    if ((CAT_ORDER as string[]).includes(parts[0])) return { page: "category", cat: parts[0] as Category };
    if (["about", "contact", "legal", "privacy"].includes(parts[0])) return { page: parts[0] as Route["page"] } as Route;
    return { page: "home" };
  }
  const art = ARTICLES.find((a) => a.category === parts[0] && a.slug === parts[1]);
  return art ? { page: "article", id: art.id } : { page: "home" };
}

export function routeFor(a: Article): Route {
  return { page: "article", id: a.id };
}
