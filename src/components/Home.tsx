import { useCallback, useEffect, useState } from "react";
import {
  ARTICLES,
  CATS,
  CAT_ORDER,
  HERO_IDS,
  TEAM,
  TRENDING_IDS,
  byCat,
  byId,
  fmtViews,
  scoreColor,
  type Article,
  type Route,
} from "../data/content";
import { useI18n } from "../i18n";
import { Reveal, useInView, usePrefersReducedMotion, useScramble } from "./motion";
import { ArticleCard, Newsletter, ScoreBadge, SectionHead } from "./Cards";
import { IconArrowUpRight, IconBolt, IconChevronL, IconChevronR, IconChip, IconClock } from "./icons";

const SLIDE_MS = 6500;

/* ================= HERO ================= */
function Hero({ navigate }: { navigate: (r: Route) => void }) {
  const { t, at } = useI18n();
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = HERO_IDS.map((id) => byId(id)).filter((a): a is Article => Boolean(a));
  const slide = slides[index];
  const title = useScramble(at(slide).t, !reduced);

  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => window.clearInterval(id);
  }, [paused, reduced, slides.length]);

  const goSlide = useCallback((i: number) => setIndex((i + slides.length) % slides.length), [slides.length]);

  return (
    <section
      className="relative h-[78vh] min-h-[540px] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured stories"
    >
      {slides.map((s, i) => (
        <div key={s.id} className={`absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`} aria-hidden={i !== index}>
          <img src={s.image} alt={s.imageAlt} className={`h-full w-full object-cover ${i === index && !reduced ? "kenburns" : ""}`} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/15" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-transparent to-transparent" />
        </div>
      ))}

      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-24 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="clip-tag bg-punch px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-paper">
            {t(`nav_${slide.category}`)}
          </span>
          {slide.pillar && (
            <span className="clip-tag border border-neon/60 bg-ink/60 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-neon">
              {t("pillar")}
            </span>
          )}
          <span className="text-[11px] uppercase tracking-[0.2em] text-fog">
            {slide.date} · {fmtViews(slide.views)} views
          </span>
        </div>

        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold uppercase leading-[1.02] tracking-wide text-paper sm:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/80">{at(slide).x}</p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            onClick={() => navigate({ page: "article", id: slide.id })}
            className="btn-cut group flex items-center gap-3 bg-punch px-7 py-3.5 font-display text-sm font-bold uppercase tracking-[0.2em] text-paper transition-all hover:brightness-110"
          >
            {t("readMore")}
            <IconArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          {slide.reviewData && (
            <span className="flex items-center gap-2.5 border border-line/80 bg-ink/60 px-4 py-2.5 backdrop-blur-sm">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-fog">{t("punchScore")}</span>
              <ScoreBadge score={slide.reviewData.score} />
            </span>
          )}
        </div>
      </div>

      {/* tabs */}
      <div className="absolute bottom-6 left-1/2 z-10 flex w-full max-w-7xl -translate-x-1/2 items-center gap-2 px-4 sm:px-6">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goSlide(i)}
            aria-label={`Slide ${i + 1}: ${s.title}`}
            className="group relative flex-1 border border-line/60 bg-ink/50 px-3 py-2.5 text-left backdrop-blur-sm transition-all hover:border-punch/70"
          >
            <span className="block truncate font-display text-[12px] font-semibold uppercase tracking-wider text-fog transition-colors group-hover:text-paper">
              <span className="mr-2" style={{ color: CATS[s.category].color }}>0{i + 1}</span>
              {at(s).t}
            </span>
            {i === index && !reduced && (
              <span className="absolute bottom-0 left-0 h-[3px] bg-punch prog-bar" style={{ animationDuration: `${SLIDE_MS}ms` }} />
            )}
            {i === index && reduced && <span className="absolute bottom-0 left-0 h-[3px] w-full bg-punch" />}
          </button>
        ))}
      </div>

      {/* flèches */}
      <div className="absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-2 sm:right-6 md:flex">
        <button onClick={() => goSlide(index - 1)} aria-label="Previous slide" className="grid h-11 w-11 place-items-center border border-line/70 bg-ink/50 text-paper backdrop-blur-sm transition-all hover:border-punch hover:text-punch">
          <IconChevronL />
        </button>
        <button onClick={() => goSlide(index + 1)} aria-label="Next slide" className="grid h-11 w-11 place-items-center border border-line/70 bg-ink/50 text-paper backdrop-blur-sm transition-all hover:border-punch hover:text-punch">
          <IconChevronR />
        </button>
      </div>
    </section>
  );
}

/* ================= TRENDING ================= */
function Trending({ navigate }: { navigate: (r: Route) => void }) {
  const { t, at } = useI18n();
  const [ref, inView] = useInView<HTMLElement>();
  const items = TRENDING_IDS.map((id) => byId(id)).filter((a): a is Article => Boolean(a));
  return (
    <section ref={ref as React.Ref<HTMLElement>} className="border-b border-line/60 bg-ink/50">
      <div className="mx-auto grid max-w-7xl divide-y divide-line/60 px-4 sm:px-6 lg:grid-cols-5 lg:divide-x lg:divide-y-0">
        {items.map((a, i) => (
          <div key={a.id} className={`transition-all duration-700 ${inView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`} style={{ transitionDelay: `${i * 90}ms` }}>
            <button onClick={() => navigate({ page: "article", id: a.id })} className="group flex w-full items-start gap-3 px-1 py-6 text-left lg:px-5">
              <span className="hollow-num font-display text-4xl font-bold italic leading-none">0{i + 1}</span>
              <span>
                <span className="block font-display text-[13px] font-semibold uppercase leading-snug tracking-wide text-paper transition-colors group-hover:text-punch line-clamp-3">
                  {at(a).t}
                </span>
                <span className="mt-1.5 block text-[10px] uppercase tracking-[0.2em] text-fog">
                  <span style={{ color: CATS[a.category].color }}>{t(`nav_${a.category}`)}</span> · {fmtViews(a.views)} views
                </span>
              </span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ================= HOME ================= */
export function Home({ navigate }: { navigate: (r: Route) => void }) {
  const { t, at } = useI18n();
  const news = byCat("news");
  const reviews = byCat("reviews");
  const hwPillar = byId("best-gpus-2026");
  const rtx = byId("rtx-5080-review");
  const pcGuide = byId("gaming-pc-guide");
  const guides = byCat("guides");

  return (
    <main>
      <Hero navigate={navigate} />
      <Trending navigate={navigate} />

      {/* Latest news */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal>
          <SectionHead
            kicker="Newsroom"
            title={t("latestNews")}
            action={t("viewAll")}
            onAction={() => navigate({ page: "category", cat: "news" })}
          />
        </Reveal>
        <div className="no-scrollbar -mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">
          {news.map((a, i) => (
            <Reveal key={a.id} delay={i * 80} className="w-[300px] shrink-0 snap-start sm:w-[340px]">
              <ArticleCard article={a} navigate={navigate} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Fresh reviews */}
      <section className="border-y border-line/60 bg-panel/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <Reveal>
            <SectionHead
              kicker="Scored & sealed"
              title={t("freshReviews")}
              action={t("viewAll")}
              onAction={() => navigate({ page: "category", cat: "reviews" })}
            />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((a, i) => (
              <Reveal key={a.id} delay={i * 100}>
                <ArticleCard article={a} navigate={navigate} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Hardware lab */}
      <section className="relative overflow-hidden">
        <div className="stripe-blue absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <Reveal>
            <SectionHead
              kicker="Benchmarked, not briefed"
              title={t("hardwareLab")}
              accent="#00D2FF"
              action={t("viewAll")}
              onAction={() => navigate({ page: "category", cat: "hardware" })}
            />
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-3">
            {hwPillar && (
              <Reveal className="lg:col-span-2">
                <button
                  onClick={() => navigate({ page: "article", id: hwPillar.id })}
                  className="group relative block h-full w-full overflow-hidden border border-neon/30 text-left"
                >
                  <img src={hwPillar.image} alt={hwPillar.imageAlt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />
                  <div className="relative flex h-full min-h-[380px] flex-col justify-end p-7">
                    <div className="flex items-center gap-3">
                      <span className="clip-tag bg-neon px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-ink">
                        {t("nav_hardware")}
                      </span>
                      <span className="clip-tag border border-neon/60 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-neon">
                        {t("pillar")}
                      </span>
                    </div>
                    <h3 className="mt-3 max-w-xl font-display text-3xl font-bold uppercase leading-tight tracking-wide text-paper transition-colors group-hover:text-neon">
                      {at(hwPillar).t}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-paper/75 line-clamp-2">{at(hwPillar).x}</p>
                    <span className="mt-4 flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.2em] text-neon">
                      <IconChip className="h-4 w-4" /> 2,160 benchmark runs · dataset public
                    </span>
                  </div>
                </button>
              </Reveal>
            )}
            <div className="flex flex-col gap-6">
              {rtx && (
                <Reveal delay={120} className="flex-1">
                  <ArticleCard article={rtx} navigate={navigate} compact />
                </Reveal>
              )}
              {pcGuide && (
                <Reveal delay={220} className="flex-1">
                  <ArticleCard article={pcGuide} navigate={navigate} compact />
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal>
          <SectionHead
            kicker="Forged controller in hand"
            title={t("guidesHub")}
            accent="#3DDC97"
            action={t("viewAll")}
            onAction={() => navigate({ page: "category", cat: "guides" })}
          />
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {guides.map((a, i) => (
            <Reveal key={a.id} delay={i * 100}>
              <ArticleCard article={a} navigate={navigate} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Browse by category (SEO strip) */}
      <section className="border-t border-line/60 bg-ink/40">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <Reveal>
            <SectionHead kicker="Silo navigation" title={t("browseCats")} accent="#FFC145" />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {CAT_ORDER.map((c, i) => {
              const count = byCat(c).length;
              return (
                <Reveal key={c} delay={i * 70}>
                  <button
                    onClick={() => navigate({ page: "category", cat: c })}
                    className="group flex h-full w-full flex-col border border-line/70 bg-panel/40 p-5 text-left transition-all hover:-translate-y-1 hover:border-line hover:bg-panel"
                  >
                    <span className="flex items-center justify-between">
                      <span className="font-display text-xl font-bold italic uppercase tracking-wide text-paper group-hover:text-punch">
                        {t(`nav_${c}`)}
                      </span>
                      <span className="h-2.5 w-2.5 rotate-45 transition-transform group-hover:rotate-[135deg]" style={{ backgroundColor: CATS[c].color }} />
                    </span>
                    <span className="mt-3 flex-1 text-[13px] leading-relaxed text-fog line-clamp-4">{CATS[c].seoDescription}</span>
                    <span className="mt-4 text-[11px] uppercase tracking-[0.2em] text-fog">
                      {count} {t("articlesLabel")} →
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission teaser */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal variant="left">
            <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-punch">
              <span className="inline-block h-[3px] w-8 bg-punch" />
              {t("missionKicker")}
            </p>
            <h2 className="font-display text-4xl font-bold italic uppercase leading-tight tracking-wide text-paper sm:text-5xl">
              {t("missionTitle")}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-fog">{t("missionText")}</p>
            <button
              onClick={() => navigate({ page: "about" })}
              className="btn-cut mt-7 inline-flex items-center gap-3 border border-punch px-6 py-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-punch transition-all hover:bg-punch hover:text-paper"
            >
              {t("ctaAbout")}
              <IconArrowUpRight className="h-4 w-4" />
            </button>
          </Reveal>
          <Reveal variant="right" delay={120}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: "120+", l: t("statGames"), c: "#FF3366" },
                { v: "2,160", l: t("statBench"), c: "#00D2FF" },
                { v: "4", l: t("statTeam"), c: "#FFC145" },
                { v: "38K", l: t("statCom"), c: "#3DDC97" },
              ].map((s) => (
                <div key={s.l} className="notch-tr border border-line/70 bg-panel/50 p-6">
                  <p className="font-display text-4xl font-bold italic" style={{ color: s.c }}>{s.v}</p>
                  <p className="mt-1.5 text-[11px] uppercase tracking-[0.18em] text-fog">{s.l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <Newsletter />
      </div>
    </main>
  );
}
