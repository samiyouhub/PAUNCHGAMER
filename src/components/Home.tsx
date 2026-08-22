import { useRef, useState } from "react";
import { ARTICLES, CATS, byId, routeFor, type Article, type Category, type Route } from "../data/content";
import { Reveal } from "./motion";
import { ArticleCard, NewsletterBox, ScoreBadge, SectionHead, TrendingList } from "./Cards";
import { Hero } from "./Hero";
import { IconArrowUpRight, IconBook, IconChevronL, IconChevronR, IconChip } from "./icons";

const FILTERS: ("all" | Category)[] = ["all", "news", "tests", "tech", "esport", "guides"];

export function Home({ navigate }: { navigate: (r: Route) => void }) {
  const open = (a: Article) => navigate(routeFor(a));

  return (
    <>
      <Hero navigate={navigate} />
      <NewsFeed open={open} navigate={navigate} />
      <TechLab open={open} navigate={navigate} />
      <ReviewStrip open={open} />
      <GuidesSection open={open} navigate={navigate} />
      <CtaBand />
    </>
  );
}

/* ================= FIL DU MOMENT ================= */

function NewsFeed({ open, navigate }: { open: (a: Article) => void; navigate: (r: Route) => void }) {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const visible = filter === "all" ? ARTICLES : ARTICLES.filter((a) => a.category === filter);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
      <SectionHead kicker="Actus & verdicts" title="Le fil" accent="du moment">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`clip-tag px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
                filter === f
                  ? "bg-punch text-paper"
                  : "border border-line bg-panel text-fog hover:border-punch/50 hover:text-paper"
              }`}
            >
              {f === "all" ? "Tout" : CATS[f].label}
            </button>
          ))}
        </div>
      </SectionHead>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="grid content-start gap-6 sm:grid-cols-2 lg:col-span-2">
          {visible.slice(0, 8).map((a, i) => (
            <Reveal key={`${filter}-${a.id}`} delay={(i % 2) * 90}>
              <ArticleCard a={a} onOpen={open} />
            </Reveal>
          ))}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Reveal delay={120}>
            <TrendingList onOpen={open} />
          </Reveal>
          <Reveal delay={200}>
            <div className="notch-tr border border-line bg-panel p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-fog">Le chiffre de la semaine</p>
              <p className="mt-2 font-display text-6xl font-bold italic leading-none">
                <span className="hollow-num">120</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-fog">
                heures passées sur <span className="text-paper">GTA VI</span> avant de poser une note — campagne à
                100 %, Online compris. C'est ça, le protocole PunchGamer.
              </p>
              <button
                onClick={() => navigate({ page: "review", id: "gta6" })}
                className="group mt-4 inline-flex items-center gap-2 font-display text-[13px] font-semibold uppercase tracking-[0.2em] text-punch"
              >
                Lire le test
                <IconArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </Reveal>
          <Reveal delay={260}>
            <NewsletterBox compact />
          </Reveal>
        </aside>
      </div>
    </section>
  );
}

/* ================= LABO TECH ================= */

function TechLab({ open, navigate }: { open: (a: Article) => void; navigate: (r: Route) => void }) {
  const featured = byId("rtx5080");
  const side = ["ecrans-240", "watercooling", "nas-stream"].map(byId);

  return (
    <section className="relative border-y border-line/60 bg-ink/45 py-14 md:py-20">
      <div className="stripe-blue pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead kicker="Hardware · bancs d'essai" title="Le labo" accent="tech" color="#00D2FF">
          <button
            onClick={() => navigate({ page: "category", cat: "tech" })}
            className="group inline-flex items-center gap-2 font-display text-[13px] font-semibold uppercase tracking-[0.2em] text-neon"
          >
            Tous les bancs d'essai
            <IconArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </SectionHead>

        <div className="grid gap-6 lg:grid-cols-5">
          <Reveal className="lg:col-span-3" variant="left">
            <article
              onClick={() => open(featured)}
              className="group relative h-full cursor-pointer overflow-hidden border border-neon/30 bg-panel transition-all duration-300 hover:border-neon/70 hover:shadow-[0_0_50px_-12px_rgba(0,210,255,0.4)]"
            >
              <div className="relative h-64 overflow-hidden sm:h-80 lg:h-[420px]">
                <img
                  src={featured.image}
                  alt={featured.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.07]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <div className="mb-3 flex items-center gap-3">
                  <span className="clip-tag bg-neon px-3 py-[7px] font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
                    Banc d'essai
                  </span>
                  <ScoreBadge score={featured.score!} />
                </div>
                <h3 className="font-display text-2xl font-semibold uppercase leading-tight tracking-wide transition-colors group-hover:text-neon md:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-2 hidden max-w-xl text-sm text-fog sm:line-clamp-2">{featured.excerpt}</p>
                <p className="mt-3 flex items-center gap-2 text-[11px] uppercase tracking-wider text-fog">
                  <IconChip className="h-4 w-4 text-neon" />
                  {featured.author} · {featured.date} · {featured.readTime} de mesures
                </p>
              </div>
            </article>
          </Reveal>

          <div className="flex flex-col gap-4 lg:col-span-2">
            {side.map((a, i) => (
              <Reveal key={a.id} delay={i * 110} variant="right">
                <article
                  onClick={() => open(a)}
                  className="group flex cursor-pointer gap-4 border border-line bg-panel p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-neon/60"
                >
                  <div className="relative h-24 w-32 shrink-0 overflow-hidden">
                    <img
                      src={a.image}
                      alt={a.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-neon">
                      {CATS.tech.label}
                      {a.score !== undefined && ` · ${a.score.toFixed(1)}/10`}
                    </span>
                    <h4 className="mt-1 font-display text-[15px] font-medium uppercase leading-snug tracking-wide transition-colors group-hover:text-neon line-clamp-2">
                      {a.title}
                    </h4>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-fog">
                      {a.author} · {a.readTime}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
            <Reveal delay={330} variant="right">
              <div className="notch-bl flex flex-1 items-center gap-3 border border-neon/25 bg-neon/5 p-4">
                <IconChip className="h-8 w-8 shrink-0 text-neon" />
                <p className="text-xs leading-relaxed text-fog">
                  Chaque banc d'essai est réalisé avec <span className="text-paper">26 machines de référence</span>,
                  mesures à la prise et protocole publié.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= TESTS EN BANDE ================= */

function ReviewStrip({ open }: { open: (a: Article) => void }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const reviews = ARTICLES.filter((a) => a.category === "tests");
  const scroll = (dir: 1 | -1) =>
    rowRef.current?.scrollBy({ left: dir * 380, behavior: "smooth" });

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
      <SectionHead kicker="Sans complaisance" title="Derniers tests" accent="au crible">
        <div className="flex gap-2">
          <button
            onClick={() => scroll(-1)}
            aria-label="Faire défiler vers la gauche"
            className="grid h-11 w-11 place-items-center border border-line text-paper/80 transition-all hover:border-punch hover:text-punch"
          >
            <IconChevronL />
          </button>
          <button
            onClick={() => scroll(1)}
            aria-label="Faire défiler vers la droite"
            className="grid h-11 w-11 place-items-center border border-line text-paper/80 transition-all hover:border-punch hover:text-punch"
          >
            <IconChevronR />
          </button>
        </div>
      </SectionHead>

      <div ref={rowRef} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-2">
        {reviews.map((r, i) => (
          <Reveal key={r.id} delay={i * 90} className="snap-start">
            <button
              onClick={() => open(r)}
              className="group notch-tr block w-[300px] shrink-0 cursor-pointer border border-line bg-panel text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-punch/60 md:w-[350px]"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={r.image}
                  alt={r.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 flex items-baseline gap-1.5">
                  <span
                    className="font-display text-6xl font-bold italic leading-none"
                    style={{ color: r.score! >= 9 ? "#FF3366" : "#00D2FF" }}
                  >
                    {r.score!.toFixed(1)}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-fog">/10</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-medium uppercase leading-snug tracking-wide transition-colors group-hover:text-punch line-clamp-2">
                  {r.title}
                </h3>
                <p className="mt-3 inline-flex items-center gap-2 font-display text-[12px] font-semibold uppercase tracking-[0.2em] text-fog transition-colors group-hover:text-punch">
                  Lire le verdict
                  <IconArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ================= GUIDES ================= */

function GuidesSection({ open, navigate }: { open: (a: Article) => void; navigate: (r: Route) => void }) {
  const guides = ["lol-diamond", "valorant-aim", "zelda"].map(byId);
  const sommaire = [
    "Prérequis et plan de travail",
    "Les fondations et la cour",
    "Murailles et créneaux",
    "Les tours d'angle et le donjon",
    "La herse et les pièges en redstone",
  ];

  return (
    <section className="relative border-y border-line/60 bg-ink/45 py-14 md:py-20">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHead kicker="Progresser" title="Guides forgés" accent="manette en main" color="#3DDC97">
          <button
            onClick={() => navigate({ page: "category", cat: "guides" })}
            className="group inline-flex items-center gap-2 font-display text-[13px] font-semibold uppercase tracking-[0.2em] text-mint"
          >
            Tous les guides
            <IconArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </SectionHead>

        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal variant="left">
            <div className="notch-tr flex h-full flex-col border border-mint/30 bg-panel p-6">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-mint">
                <IconBook className="h-4 w-4" /> Guide de la rédac
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold uppercase leading-tight tracking-wide">
                Château médiéval <span className="text-mint">Minecraft</span>
              </h3>
              <p className="mt-2 text-sm text-fog">
                Testé bloc par bloc sur notre serveur. Sommaire interactif, captures annotées et checklist incluse.
              </p>
              <ol className="mt-5 flex-1 space-y-0">
                {sommaire.map((s, i) => (
                  <li key={s} className="flex items-center gap-3 border-b border-line/60 py-2.5">
                    <span className="font-display text-sm font-bold italic text-mint">0{i + 1}</span>
                    <span className="text-[13px] text-paper/85">{s}</span>
                  </li>
                ))}
              </ol>
              <button
                onClick={() => navigate({ page: "guide" })}
                className="btn-cut group mt-6 inline-flex items-center justify-center gap-2.5 bg-mint px-6 py-3 font-display text-sm font-semibold uppercase tracking-[0.18em] text-ink transition-all hover:brightness-110 active:translate-y-0.5"
              >
                Ouvrir le guide complet
                <IconArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </Reveal>
          {guides.map((g, i) => (
            <Reveal key={g.id} delay={(i + 1) * 100}>
              <ArticleCard a={g} onOpen={open} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= BANDEAU COMMUNAUTÉ ================= */

function CtaBand() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
      <Reveal variant="scale">
        <div className="notch-tr stripe-red relative border border-line bg-panel p-8 md:p-12">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="mb-3 flex items-center gap-3">
                <span className="h-[3px] w-9 -skew-x-[24deg] bg-punch" />
                <span className="text-[11px] font-bold uppercase tracking-[0.32em] text-punch">Communauté</span>
              </p>
              <h2 className="font-display text-3xl font-semibold uppercase leading-none tracking-wide md:text-5xl">
                Rejoins <span className="text-punch">l'arène</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-fog md:text-base">
                Les verdicts de la semaine, les bancs d'essai du labo et les guides les plus demandés — un seul mail,
                chaque vendredi à 18 h.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["12 400 lecteurs", "1 mail / semaine", "0 spam, 0 revente"].map((c) => (
                  <span key={c} className="border border-line bg-ink/60 px-3 py-1.5 text-[11px] uppercase tracking-wider text-fog">
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <NewsletterBox compact />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
