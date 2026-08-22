import { useEffect, useRef, useState } from "react";
import {
  CATS,
  TEAM,
  byId,
  fmtViews,
  scoreColor,
  type Article,
  type Block,
  type Route,
} from "../data/content";
import { useI18n } from "../i18n";
import { Reveal, useInView, usePrefersReducedMotion } from "./motion";
import { ArticleCard, CategoryTag, ScoreBadge } from "./Cards";
import { IconCheck, IconChevronR, IconClock, IconQuote, IconWrench } from "./icons";

/* ---------- affiliate button ---------- */
export function AffButton({ label, url, note, big = false }: { label: string; url: string; note?: string; big?: boolean }) {
  const { t } = useI18n();
  return (
    <span className="inline-flex flex-col gap-1.5">
      <a
        href={url}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        className={`btn-cut inline-flex items-center gap-3 bg-punch font-display font-bold uppercase tracking-[0.18em] text-paper transition-all hover:brightness-110 ${
          big ? "px-8 py-4 text-sm" : "px-5 py-2.5 text-xs"
        }`}
      >
        {label}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-3.5 w-3.5" aria-hidden="true">
          <path d="M7 17 17 7M9 7h8v8" />
        </svg>
      </a>
      {note && <span className="text-[10px] uppercase tracking-[0.15em] text-fog">{note ?? t("affNote")}</span>}
    </span>
  );
}

/* ---------- score panel ---------- */
function ScorePanel({ a }: { a: Article }) {
  const { t } = useI18n();
  const rd = a.reviewData!;
  const [ref, inView] = useInView<HTMLDivElement>(0.25);
  const reduced = usePrefersReducedMotion();
  const col = scoreColor(rd.score);

  return (
    <div ref={ref as React.Ref<HTMLDivElement>} className="notch-tr border border-line bg-panel/70 p-6">
      <div className="flex items-center justify-between">
        <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-fog">{t("punchScore")}</p>
        <span className="font-display text-6xl font-bold italic leading-none" style={{ color: col }}>
          {rd.score.toFixed(1)}
        </span>
      </div>
      <div className="mt-5 space-y-3.5">
        {rd.criteria.map((c, i) => (
          <div key={c.label}>
            <div className="mb-1 flex justify-between text-[11px] uppercase tracking-[0.15em]">
              <span className="text-fog">{c.label}</span>
              <span className="font-semibold text-paper">{c.score.toFixed(1)}</span>
            </div>
            <div className="h-1.5 w-full bg-line/60">
              <div
                className="h-full transition-all duration-1000 ease-out"
                style={{
                  width: inView || reduced ? `${(c.score / 10) * 100}%` : "0%",
                  backgroundColor: scoreColor(c.score),
                  transitionDelay: `${i * 110}ms`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 border-t border-line pt-4">
        <p className="font-display text-xs font-bold uppercase tracking-[0.25em]" style={{ color: col }}>
          {t("verdict")}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-paper/85">{rd.verdict}</p>
      </div>
    </div>
  );
}

/* ---------- how we tested + config ---------- */
function ProtocolBox({ a }: { a: Article }) {
  const { t } = useI18n();
  const rd = a.reviewData!;
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="notch-bl stripe-blue border border-neon/35 bg-ink/70 p-6">
        <p className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.22em] text-neon">
          <IconWrench className="h-4 w-4" /> {t("howTested")}
        </p>
        <ul className="mt-4 space-y-2.5">
          {rd.testBox.map((s) => (
            <li key={s} className="flex gap-2.5 text-sm leading-relaxed text-paper/85">
              <IconCheck className="mt-1 h-3.5 w-3.5 shrink-0 text-neon" />
              {s}
            </li>
          ))}
        </ul>
      </div>
      <div className="notch-bl border border-line bg-panel/60 p-6">
        <p className="font-display text-sm font-bold uppercase tracking-[0.22em] text-fog">{t("testConfig")}</p>
        <dl className="mt-4 space-y-2">
          {rd.config.map((c) => (
            <div key={c.k} className="flex items-baseline justify-between gap-4 border-b border-line/50 pb-2 text-sm">
              <dt className="uppercase tracking-wider text-fog text-[11px]">{c.k}</dt>
              <dd className="text-right font-medium text-paper">{c.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/* ---------- block renderers ---------- */
function Checklist({ items }: { items: string[] }) {
  const [done, setDone] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setDone((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });
  return (
    <ul className="space-y-2">
      {items.map((it, i) => (
        <li key={i}>
          <button
            onClick={() => toggle(i)}
            className={`flex w-full items-start gap-3 border px-4 py-3 text-left text-sm transition-all ${
              done.has(i) ? "border-mint/50 bg-mint/10 text-fog line-through decoration-mint/60" : "border-line bg-panel/50 text-paper hover:border-line/100 hover:bg-panel"
            }`}
          >
            <span
              className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center border transition-colors ${
                done.has(i) ? "border-mint bg-mint text-ink" : "border-fog/50"
              }`}
            >
              {done.has(i) && <IconCheck className="h-3 w-3" />}
            </span>
            {it}
          </button>
        </li>
      ))}
    </ul>
  );
}

function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line/60 border border-line/70 bg-panel/40">
      {items.map((f, i) => (
        <div key={i}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-semibold uppercase tracking-wide text-paper transition-colors hover:text-punch"
          >
            {f.q}
            <IconChevronR className={`h-4 w-4 shrink-0 text-punch transition-transform duration-300 ${open === i ? "rotate-90" : ""}`} />
          </button>
          {open === i && <p className="px-5 pb-5 text-sm leading-relaxed text-fog">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

function AnnotatedImage({ b }: { b: Extract<Block, { t: "image" }> }) {
  return (
    <figure>
      <div className="relative overflow-hidden border border-line/70">
        <img src={b.src} alt={b.alt} loading="lazy" className="w-full object-cover" />
        {b.annotations?.map((an) => (
          <span key={an.n} className="absolute block h-7 w-7 -translate-x-1/2 -translate-y-1/2" style={{ left: an.x, top: an.y }}>
            <span className="ping-soft absolute inset-0 rounded-full bg-punch/60" />
            <span className="relative grid h-7 w-7 place-items-center rounded-full bg-punch font-display text-sm font-bold text-paper shadow-lg">
              {an.n}
            </span>
          </span>
        ))}
      </div>
      {b.caption && <figcaption className="mt-2 text-xs leading-relaxed text-fog">📷 {b.caption}</figcaption>}
    </figure>
  );
}

function BlockView({ b, navigate }: { b: Block; navigate: (r: Route) => void }) {
  const { t } = useI18n();
  switch (b.t) {
    case "p":
      return <p className="text-[15px] leading-[1.85] text-paper/85">{b.text}</p>;
    case "h2":
      return (
        <h2 id={b.id} className="scroll-mt-36 border-l-4 border-punch pl-4 font-display text-2xl font-bold uppercase tracking-wide text-paper sm:text-[27px]">
          {b.text}
        </h2>
      );
    case "h3":
      return <h3 className="font-display text-lg font-bold uppercase tracking-wide text-paper">{b.text}</h3>;
    case "ul":
      return (
        <ul className="space-y-2.5">
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-paper/85">
              <span className="mt-[9px] inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-punch" />
              {it}
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="overflow-x-auto border border-line/70">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="bg-panel text-left">
                {b.head.map((h) => (
                  <th key={h} className="px-4 py-3 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-fog">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line/50">
              {b.rows.map((r, i) => (
                <tr key={i} className="transition-colors hover:bg-panel/50">
                  {r.map((c, j) => (
                    <td key={j} className={`px-4 py-3 ${j === 0 ? "font-medium text-paper" : "text-fog"}`}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "proscons":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="notch-tr border border-mint/40 bg-mint/[0.07] p-5">
            <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-mint">✓ {t("pros")}</p>
            <ul className="mt-3 space-y-2">
              {b.pros.map((p, i) => (
                <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-paper/85">
                  <IconCheck className="mt-1 h-3.5 w-3.5 shrink-0 text-mint" /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="notch-tr border border-punch/40 bg-punch/[0.06] p-5">
            <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-punch">✕ {t("cons")}</p>
            <ul className="mt-3 space-y-2">
              {b.cons.map((c, i) => (
                <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-paper/85">
                  <span className="mt-1 h-3.5 w-3.5 shrink-0 font-bold leading-none text-punch">—</span> {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      );
    case "image":
      return <AnnotatedImage b={b} />;
    case "checklist":
      return <Checklist items={b.items} />;
    case "faq":
      return <Faq items={b.items} />;
    case "quote":
      return (
        <blockquote className="relative border-l-4 border-punch bg-panel/50 p-6 pl-14">
          <IconQuote className="absolute left-4 top-5 h-6 w-6 text-punch" />
          <p className="font-display text-xl font-medium italic leading-snug text-paper">“{b.text}”</p>
          <footer className="mt-2 text-[11px] uppercase tracking-[0.2em] text-fog">— {b.author}</footer>
        </blockquote>
      );
    case "callout":
      return (
        <aside className="stripe-red border border-punch/35 bg-ink/60 p-5">
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-punch">⚡ {b.title}</p>
          <p className="mt-2 text-sm leading-relaxed text-paper/85">{b.text}</p>
        </aside>
      );
    case "products":
      return (
        <div>
          <p className="mb-3 text-sm italic text-fog">{b.intro}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {b.products.map((p) => (
              <div key={p.name} className="group flex flex-col justify-between border border-line/70 bg-panel/50 p-4 transition-all hover:-translate-y-0.5 hover:border-punch/50">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-display text-sm font-semibold uppercase tracking-wide text-paper">{p.name}</p>
                    <span className="clip-tag shrink-0 bg-raise px-2 py-0.5 font-display text-xs font-bold text-neon">{p.price}</span>
                  </div>
                  <p className="mt-1 text-xs text-fog">{p.tag}</p>
                  {p.pick && <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-gold">◆ {p.pick}</p>}
                  <p className="mt-1.5 text-[11px] tracking-widest text-gold">{"★".repeat(Math.round(p.rating))}<span className="ml-1.5 text-fog">{p.rating.toFixed(1)}</span></p>
                </div>
                <div className="mt-3">
                  <AffButton label={t("checkPrice")} url={p.url} note={t("affNote")} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    case "cta":
      return <AffButton label={b.label} url={b.url} note={b.note} big />;
    case "links":
      return (
        <div className="border border-line/70 bg-panel/40 p-5">
          <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-fog">{t("related")}</p>
          <div className="mt-3 space-y-2">
            {b.items.map((l) => {
              const target = byId(l.id);
              if (!target) return null;
              return (
                <button
                  key={l.id}
                  onClick={() => navigate({ page: "article", id: l.id })}
                  className="group flex w-full items-center gap-3 text-left"
                >
                  <span className="h-1.5 w-1.5 rotate-45 bg-punch transition-transform group-hover:rotate-[135deg]" />
                  <span className="font-display text-[13px] font-semibold uppercase tracking-wide text-paper transition-colors group-hover:text-punch">
                    {l.text}
                  </span>
                  <IconChevronR className="h-3.5 w-3.5 text-fog transition-transform group-hover:translate-x-1 group-hover:text-punch" />
                </button>
              );
            })}
          </div>
        </div>
      );
    default:
      return null;
  }
}

/* ---------- TOC with scroll spy ---------- */
function Toc({ article, active }: { article: Article; active: string }) {
  const { t } = useI18n();
  const sections = article.body.filter((b): b is Extract<Block, { t: "h2" }> => b.t === "h2");
  if (sections.length < 3) return null;
  return (
    <nav aria-label={t("onThisPage")} className="notch-tr border border-line bg-panel/60 p-5">
      <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-fog">{t("onThisPage")}</p>
      <ol className="mt-3 space-y-1">
        {sections.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#/${article.category}/${article.slug}#${s.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(s.id)?.scrollIntoView({ block: "start" });
              }}
              className={`flex items-start gap-2.5 border-l-2 py-1.5 pl-3 text-[13px] leading-snug transition-all ${
                active === s.id ? "border-punch font-semibold text-paper" : "border-line/60 text-fog hover:border-fog hover:text-paper"
              }`}
            >
              <span className="font-display text-[11px] font-bold text-punch">{String(i + 1).padStart(2, "0")}</span>
              {s.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ---------- page ---------- */
export function ArticlePage({ article, navigate }: { article: Article; navigate: (r: Route) => void }) {
  const { t, at, lang } = useI18n();
  const author = TEAM.find((m) => m.id === article.author);
  const cat = CATS[article.category];
  const hasAffiliate = article.body.some((b) => b.t === "products" || b.t === "cta");
  const tocSections = article.body.filter((b): b is Extract<Block, { t: "h2" }> => b.t === "h2");
  const [active, setActive] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ids = tocSections.map((s) => s.id);
    const onScroll = () => {
      let cur = ids[0] ?? "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 180) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [article.id]);

  const related = article.related.map((id) => byId(id)).filter((a): a is Article => Boolean(a));

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* fil d'ariane */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-fog">
        <button onClick={() => navigate({ page: "home" })} className="transition-colors hover:text-paper">{t("home")}</button>
        <span className="text-line">/</span>
        <button onClick={() => navigate({ page: "category", cat: article.category })} className="transition-colors hover:text-paper" style={{ color: cat.color }}>
          {t(`nav_${article.category}`)}
        </button>
        <span className="text-line">/</span>
        <span className="text-fog/70">{article.slug}</span>
      </nav>

      {/* entête */}
      <header className="max-w-4xl">
        <div className="flex flex-wrap items-center gap-3">
          <CategoryTag cat={article.category} onClick={() => navigate({ page: "category", cat: article.category })} />
          {article.pillar && (
            <span className="clip-tag border border-gold/60 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
              ◆ {t("pillar")}
            </span>
          )}
          {article.hot && (
            <span className="flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-punch">
              <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-punch" /> {t("hot")}
            </span>
          )}
        </div>
        <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-[1.05] tracking-wide text-paper sm:text-5xl">{at(article).t}</h1>
        <p className="mt-4 text-lg leading-relaxed text-fog">{at(article).x}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-fog">
          {author && (
            <span className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full font-display text-xs font-bold text-ink" style={{ backgroundColor: author.color }}>
                {author.initials}
              </span>
              <span>
                {t("writtenBy")} <span className="text-paper">{author.name}</span> · {author.role}
              </span>
            </span>
          )}
          <span>{article.date}{article.updated ? ` · ${t("updatedOn")} ${article.updated}` : ""}</span>
          <span className="flex items-center gap-1.5"><IconClock className="h-3.5 w-3.5" />{article.readMin} {t("minRead")}</span>
          <span>{fmtViews(article.views)} views</span>
        </div>
      </header>

      {/* bannière langue */}
      {lang !== "en" && (
        <p className="mt-6 border border-neon/40 bg-neon/[0.07] px-4 py-3 text-[13px] text-paper/85">
          🌐 {t("langNote")} <span className="font-semibold text-neon">{lang === "fr" ? "français" : lang === "es" ? "español" : "日本語"}</span>.
        </p>
      )}

      {/* disclosure affiliation */}
      {hasAffiliate && (
        <details className="group mt-6 border border-line/70 bg-panel/40" open={false}>
          <summary className="cursor-pointer list-none px-5 py-3.5 font-display text-xs font-bold uppercase tracking-[0.22em] text-gold transition-colors hover:text-paper">
            ⚖ {t("disclosureTitle")} <span className="float-right text-fog transition-transform group-open:rotate-90">›</span>
          </summary>
          <p className="px-5 pb-5 text-[13px] leading-relaxed text-fog">{t("disclosureText")}</p>
        </details>
      )}

      {/* image principale */}
      <figure className="relative mt-8 overflow-hidden border border-line/70">
        <img src={article.image} alt={article.imageAlt} className="aspect-[21/9] w-full object-cover" />
        <figcaption className="absolute bottom-0 left-0 bg-ink/85 px-4 py-2 text-[11px] uppercase tracking-[0.15em] text-fog backdrop-blur-sm">
          {article.imageAlt}
        </figcaption>
      </figure>

      <div ref={bodyRef} className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
        {/* corps */}
        <article className="min-w-0 max-w-3xl space-y-7">
          {article.reviewData && <ProtocolBox a={article} />}
          {article.body.map((b, i) => (
            <BlockView key={i} b={b} navigate={navigate} />
          ))}

          {/* auteur */}
          {author && (
            <div className="notch-tr mt-10 flex flex-col gap-5 border border-line bg-panel/60 p-6 sm:flex-row sm:items-center">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full font-display text-xl font-bold text-ink" style={{ backgroundColor: author.color }}>
                {author.initials}
              </span>
              <div>
                <p className="font-display text-lg font-bold uppercase tracking-wide text-paper">{author.name}</p>
                <p className="text-[11px] uppercase tracking-[0.2em]" style={{ color: author.color }}>{author.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-fog">{author.bio}</p>
              </div>
            </div>
          )}
        </article>

        {/* sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-40 lg:self-start">
          {article.reviewData && <ScorePanel a={article} />}
          {tocSections.length >= 3 && <Toc article={article} active={active} />}
          <div className="notch-tr border border-line/70 bg-panel/40 p-5">
            <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-fog">SEO</p>
            <dl className="mt-3 space-y-2 text-[12px]">
              <div className="flex justify-between gap-3"><dt className="uppercase tracking-wider text-fog">{t("keyword")}</dt><dd className="text-right font-medium text-neon">{article.seo.focusKw}</dd></div>
              <div className="flex justify-between gap-3"><dt className="uppercase tracking-wider text-fog">{t("intent")}</dt><dd className="text-paper">{article.seo.intent}</dd></div>
              <div className="flex justify-between gap-3"><dt className="uppercase tracking-wider text-fog">{t("volume")}</dt><dd className="text-paper">{article.seo.volume.toLocaleString("en-US")}/mo</dd></div>
              <div className="flex justify-between gap-3"><dt className="uppercase tracking-wider text-fog">{t("kd")} / {t("cpc")}</dt><dd className="text-paper">{article.seo.kd} · ${article.seo.cpc.toFixed(2)}</dd></div>
            </dl>
          </div>
          <div className="hidden border border-line/70 bg-ink/50 p-5 lg:block">
            <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-punch">{t("related")}</p>
            <div className="mt-3 space-y-4">
              {related.slice(0, 3).map((r) => (
                <button key={r.id} onClick={() => navigate({ page: "article", id: r.id })} className="group flex w-full gap-3 text-left">
                  <img src={r.image} alt="" loading="lazy" className="h-14 w-20 shrink-0 object-cover transition-transform duration-300 group-hover:scale-105" />
                  <span>
                    <span className="block font-display text-[12px] font-semibold uppercase leading-snug tracking-wide text-paper line-clamp-2 transition-colors group-hover:text-punch">{at(r).t}</span>
                    <span className="mt-1 block text-[10px] uppercase tracking-[0.18em]" style={{ color: CATS[r.category].color }}>{t(`nav_${r.category}`)}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* related plein écran */}
      <section className="mt-16 border-t border-line/60 pt-10">
        <h2 className="mb-6 flex items-center gap-3 font-display text-2xl font-bold italic uppercase tracking-wide text-paper">
          <span className="inline-block h-[3px] w-8 bg-punch" />
          {t("related")}
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {related.slice(0, 3).map((r, i) => (
            <Reveal key={r.id} delay={i * 90}>
              <ArticleCard article={r} navigate={navigate} />
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
