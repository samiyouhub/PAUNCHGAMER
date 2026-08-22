import { ARTICLES, REVIEWS, byId, routeFor, scoreColor, scoreLabel, type Route } from "../data/content";
import { Reveal, useInView } from "./motion";
import type { Ref } from "react";
import { ArticleCard, CategoryTag, Meta, SectionHead } from "./Cards";
import { IconCheck, IconCross, IconQuote, IconShield, IconWrench, IconChevronR } from "./icons";

export function ReviewPage({ id, navigate }: { id: string; navigate: (r: Route) => void }) {
  const article = ARTICLES.find((a) => a.id === id && a.category === "tests") ?? byId("gta6");
  const detail = REVIEWS[article.id];
  const related = ARTICLES.filter((a) => a.category === "tests" && a.id !== article.id).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14">
      {/* fil d'ariane */}
      <nav className="mb-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-fog" aria-label="Fil d'ariane">
        <button onClick={() => navigate({ page: "home" })} className="transition-colors hover:text-punch">
          Accueil
        </button>
        <IconChevronR className="h-3 w-3" />
        <button onClick={() => navigate({ page: "category", cat: "tests" })} className="transition-colors hover:text-punch">
          Tests
        </button>
        <IconChevronR className="h-3 w-3" />
        <span className="truncate text-paper/70">{article.title.slice(0, 38)}…</span>
      </nav>

      {/* en-tête */}
      <Reveal>
        <header className="max-w-4xl">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <CategoryTag cat="tests" />
            {article.tags.map((t) => (
              <span key={t} className="border border-line px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-fog">
                {t}
              </span>
            ))}
          </div>
          <h1 className="font-display text-3xl font-bold uppercase leading-[1.05] tracking-wide sm:text-5xl md:text-[3.4rem]">
            {article.title}
          </h1>
          <Meta a={article} className="mt-5" />
        </header>
      </Reveal>

      {/* visuel */}
      <Reveal delay={120} className="mt-8">
        <figure className="notch-tr overflow-hidden border border-line">
          <img src={article.image} alt={article.title} className="h-auto max-h-[520px] w-full object-cover" />
          <figcaption className="border-t border-line bg-panel px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-fog">
            {detail.caption}
          </figcaption>
        </figure>
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_360px]">
        {/* -------- colonne contenu -------- */}
        <div className="max-w-3xl">
          {detail.intro.map((p, i) => (
            <Reveal key={i}>
              <p className={`mb-6 leading-relaxed text-paper/85 ${i === 0 ? "text-lg" : "text-base"}`}>{p}</p>
            </Reveal>
          ))}

          {detail.sections.map((s, si) => (
            <Reveal key={s.title} delay={60}>
              <section className="mt-12">
                <h2 className="mb-5 flex items-center gap-4 font-display text-2xl font-semibold uppercase tracking-wide md:text-3xl">
                  <span className="hollow-num text-3xl italic md:text-4xl">0{si + 1}</span>
                  <span className="relative">
                    {s.title}
                    <span className="absolute -bottom-2 left-0 h-[3px] w-12 -skew-x-[24deg] bg-punch" />
                  </span>
                </h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 24)} className="mb-5 leading-relaxed text-paper/85">
                    {p}
                  </p>
                ))}
              </section>
            </Reveal>
          ))}

          {/* pros / cons */}
          <Reveal className="mt-12">
            <div className="notch-tr grid border border-line bg-panel sm:grid-cols-2">
              <div className="border-b border-line p-6 sm:border-b-0 sm:border-r">
                <h3 className="mb-4 font-display text-lg font-semibold uppercase tracking-wide text-mint">
                  On a kiffé
                </h3>
                <ul className="space-y-3">
                  {detail.pros.map((p) => (
                    <li key={p.slice(0, 24)} className="flex items-start gap-3 text-sm leading-relaxed text-paper/85">
                      <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6">
                <h3 className="mb-4 font-display text-lg font-semibold uppercase tracking-wide text-punch">
                  On a moins kiffé
                </h3>
                <ul className="space-y-3">
                  {detail.cons.map((c) => (
                    <li key={c.slice(0, 24)} className="flex items-start gap-3 text-sm leading-relaxed text-paper/85">
                      <IconCross className="mt-0.5 h-4 w-4 shrink-0 text-punch" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* verdict */}
          <Reveal className="mt-12">
            <blockquote className="relative border-l-4 border-punch bg-panel p-7">
              <IconQuote className="absolute right-5 top-5 h-12 w-12 text-punch/15" />
              <p className="max-w-xl font-display text-xl font-medium italic leading-relaxed text-paper md:text-2xl">
                « {detail.verdict} »
              </p>
              <footer className="mt-5 flex items-center gap-3">
                <Avatar name={article.author} color="#FF3366" />
                <div>
                  <p className="font-display text-sm font-semibold uppercase tracking-wide">{article.author}</p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-fog">PunchGamer — verdict collégial</p>
                </div>
              </footer>
            </blockquote>
          </Reveal>
        </div>

        {/* -------- colonne sticky -------- */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Reveal variant="right">
            <ScorePanel article={article} detail={detail} />
          </Reveal>
          <Reveal variant="right" delay={120}>
            <div className="notch-tr border border-line bg-panel p-6">
              <h3 className="mb-4 flex items-center gap-2.5 font-display text-base font-semibold uppercase tracking-wide">
                <IconWrench className="h-5 w-5 text-neon" />
                Comment nous avons testé
              </h3>
              <ul className="space-y-3">
                {detail.protocol.map((p) => (
                  <li key={p.slice(0, 24)} className="flex items-start gap-3 text-[13px] leading-relaxed text-paper/80">
                    <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-neon" />
                    {p}
                  </li>
                ))}
              </ul>
              <h4 className="mb-3 mt-6 border-t border-line pt-5 text-[10px] font-bold uppercase tracking-[0.3em] text-fog">
                La config du test
              </h4>
              <dl>
                {detail.config.map((c) => (
                  <div
                    key={c.k}
                    className="flex items-baseline justify-between gap-4 border-b border-line/60 py-2 text-[12.5px]"
                  >
                    <dt className="uppercase tracking-wider text-fog">{c.k}</dt>
                    <dd className="text-right font-medium text-paper">{c.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-fog">
                <IconShield className="mt-0.5 h-4 w-4 shrink-0 text-mint" />
                Test réalisé en toute indépendance. Notre charte complète est sur la page équipe.
              </p>
            </div>
          </Reveal>
          <Reveal variant="right" delay={200}>
            <div className="flex items-center gap-4 border border-line bg-panel p-5">
              <Avatar name={article.author} color="#FF3366" size="lg" />
              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-semibold uppercase tracking-wide">{article.author}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-fog">A testé sur ses deniers personnels</p>
                <button
                  onClick={() => navigate({ page: "about" })}
                  className="mt-1.5 font-display text-[12px] font-semibold uppercase tracking-[0.18em] text-punch transition-colors hover:text-paper"
                >
                  Voir l'équipe →
                </button>
              </div>
            </div>
          </Reveal>
        </aside>
      </div>

      {/* -------- à lire ensuite -------- */}
      <section className="mt-20">
        <SectionHead kicker="On enchaîne" title="À lire" accent="ensuite" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((a, i) => (
            <Reveal key={a.id} delay={i * 90}>
              <ArticleCard a={a} onOpen={(x) => navigate(routeFor(x))} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ---------- panneau de note ---------- */
function ScorePanel({ article, detail }: { article: { score?: number; title: string }; detail: (typeof REVIEWS)[string] }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.25);
  const score = article.score ?? 0;
  const col = scoreColor(score);

  return (
    <div ref={ref as Ref<HTMLDivElement>} className="notch-tr border border-line bg-panel p-6">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-fog">Le verdict</p>
        <span
          className="clip-tag px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.15em]"
          style={{ backgroundColor: col, color: score >= 8 && score < 9 ? "#0D0F17" : "#F2F4FA" }}
        >
          {scoreLabel(score)}
        </span>
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="font-display text-[84px] font-bold italic leading-none" style={{ color: col }}>
          {score.toFixed(1)}
        </span>
        <span className="font-display text-xl text-fog">/10</span>
      </div>
      <div className="mt-6 space-y-3.5">
        {detail.criteria.map((c, i) => (
          <div key={c.label}>
            <div className="mb-1.5 flex items-baseline justify-between text-[11px] uppercase tracking-wider">
              <span className="text-fog">{c.label}</span>
              <span className="font-display font-semibold" style={{ color: scoreColor(c.value) }}>
                {c.value.toFixed(1)}
              </span>
            </div>
            <div className="h-[5px] bg-ink">
              <div
                className="h-full transition-all duration-1000 ease-out"
                style={{
                  width: inView ? `${c.value * 10}%` : "0%",
                  backgroundColor: scoreColor(c.value),
                  transitionDelay: `${i * 130}ms`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <dl className="mt-6 border-t border-line pt-4">
        {detail.info.map((r) => (
          <div key={r.k} className="flex items-baseline justify-between gap-4 border-b border-line/60 py-2 text-[12.5px]">
            <dt className="uppercase tracking-wider text-fog">{r.k}</dt>
            <dd className="text-right font-medium text-paper">{r.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ---------- avatar initiales ---------- */
export function Avatar({ name, color, size = "md" }: { name: string; color: string; size?: "md" | "lg" }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
  const dim = size === "lg" ? "h-14 w-14 text-lg" : "h-11 w-11 text-sm";
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full font-display font-bold italic ${dim}`}
      style={{ border: `2px solid ${color}`, color, backgroundColor: "rgba(13,15,23,0.7)" }}
    >
      {initials}
    </span>
  );
}
