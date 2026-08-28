import { useState, type FormEvent } from "react";
import { ARTICLES, CATS, byId, scoreColor, type Article, type Category, type Route } from "../data/content";
import { useI18n } from "../i18n";
import { IconArrowUpRight, IconClock, Logo, SocialDiscord, SocialTwitch, SocialX, SocialYT } from "./icons";

/* ---------------- score badge ---------------- */
export function ScoreBadge({ score, className = "" }: { score: number; className?: string }) {
  const bg = score >= 9 ? "#FF3366" : score >= 8 ? "#00D2FF" : "#FFC145";
  const fg = score >= 9 ? "#F2F4FA" : "#0D0F17";
  return (
    <span
      className={`clip-tag inline-flex items-center gap-1 px-2 py-0.5 font-display text-sm font-bold ${className}`}
      style={{ backgroundColor: bg, color: fg }}
    >
      ★ {score.toFixed(1)}
    </span>
  );
}

/* ---------------- category tag ---------------- */
export function CategoryTag({ cat, onClick }: { cat: Category; onClick?: () => void }) {
  const { t } = useI18n();
  return (
    <button
      onClick={onClick}
      className="clip-tag inline-block px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-ink transition-transform hover:-translate-y-0.5"
      style={{ backgroundColor: CATS[cat].color, color: "#0D0F17" }}
    >
      {t(`nav_${cat}`)}
    </button>
  );
}

/* ---------------- section head ---------------- */
export function SectionHead({
  kicker,
  title,
  accent = "#FF3366",
  action,
  onAction,
}: {
  kicker: string;
  title: string;
  accent?: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <p className="mb-1.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em]" style={{ color: accent }}>
          <span className="inline-block h-[3px] w-8" style={{ backgroundColor: accent }} />
          {kicker}
        </p>
        <h2 className="font-display text-3xl font-bold italic uppercase leading-none tracking-wide text-paper sm:text-4xl">
          {title}
        </h2>
      </div>
      {action && onAction && (
        <button
          onClick={onAction}
          className="group hidden shrink-0 items-center gap-2 border border-line px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.2em] text-fog transition-all hover:border-punch hover:text-paper sm:flex"
        >
          {action}
          <IconArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      )}
    </div>
  );
}

/* ---------------- article card ---------------- */
export function ArticleCard({ article, navigate, compact = false }: { article: Article; navigate: (r: Route) => void; compact?: boolean }) {
  const { t, at } = useI18n();
  const go = () => navigate({ page: "article", id: article.id });
  return (
    <article className="group flex h-full flex-col border border-line/70 bg-panel/50 transition-all duration-300 hover:-translate-y-1 hover:border-line hover:bg-panel">
      <button onClick={go} className="relative block overflow-hidden text-left">
        <img
          src={article.image}
          alt={article.imageAlt}
          loading="lazy"
          className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] ${compact ? "aspect-[16/10]" : "aspect-video"}`}
        />
        <span className="absolute left-0 top-0 m-3">
          <CategoryTag cat={article.category} />
        </span>
        {article.hot && (
          <span className="absolute right-0 top-0 m-3 flex items-center gap-1.5 bg-punch px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-widest text-paper">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-paper" />
            {t("hot")}
          </span>
        )}
      </button>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold uppercase leading-snug tracking-wide text-paper transition-colors group-hover:text-punch">
          <button onClick={go} className="text-left">
            {at(article).t}
          </button>
        </h3>
        {!compact && <p className="mt-2 text-sm leading-relaxed text-fog line-clamp-2">{at(article).x}</p>}
        <div className="mt-auto flex items-center gap-3 pt-4 text-[11px] uppercase tracking-[0.15em] text-fog">
          <span className="flex items-center gap-1.5">
            <IconClock className="h-3.5 w-3.5" />
            {article.readMin} {t("minRead")}
          </span>
          <span>{article.date}</span>
          {article.reviewData && <ScoreBadge score={article.reviewData.score} className="ml-auto" />}
        </div>
      </div>
    </article>
  );
}

/* ---------------- newsletter ---------------- */
export function Newsletter() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setDone(true);
  };

  return (
    <section className="relative overflow-hidden border border-line/70 bg-ink/60">
      <div className="stripe-red absolute inset-0 opacity-60" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center">
        <div className="md:w-1/2">
          <p className="mb-1.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-punch">
            <span className="inline-block h-[3px] w-8 bg-punch" />
            Newsletter
          </p>
          <h2 className="font-display text-3xl font-bold italic uppercase tracking-wide text-paper sm:text-4xl">{t("nlTitle")}</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-fog">{t("nlText")}</p>
        </div>
        <div className="w-full md:w-1/2">
          {done ? (
            <p className="notch-tr border border-mint/50 bg-mint/10 px-5 py-4 font-display text-sm font-semibold uppercase tracking-[0.2em] text-mint">
              ✓ {t("subscribed")}
            </p>
          ) : (
            <form onSubmit={submit} className="flex w-full flex-col gap-2 sm:flex-row" noValidate>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("email_ph")}
                aria-label={t("email_ph")}
                className="notch-tr w-full border border-line bg-base px-4 py-3 text-sm text-paper placeholder:text-fog/70 focus:border-punch focus:outline-none"
              />
              <button
                type="submit"
                className="btn-cut shrink-0 bg-punch px-7 py-3 font-display text-sm font-bold uppercase tracking-[0.2em] text-paper transition-all hover:brightness-110"
              >
                {t("subscribe")}
              </button>
            </form>
          )}
          {error && !done && <p className="mt-2 text-xs text-punch">{error}</p>}
        </div>
      </div>
    </section>
  );
}

/* ---------------- footer ---------------- */
export function Footer({ navigate }: { navigate: (r: Route) => void }) {
  const { t } = useI18n();
  const mostRead = ["gta6-review", "rtx-5080-review", "best-gpus-2026", "minecraft-castle"]
    .map((id) => byId(id))
    .filter((a): a is Article => Boolean(a));
  const cats = Object.keys(CATS) as Category[];

  return (
    <footer className="relative border-t border-line bg-ink/80">
      <div className="stripe-red pointer-events-none absolute inset-x-0 top-0 h-1" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <button onClick={() => navigate({ page: "home" })} className="group flex items-center gap-2.5">
              <Logo className="h-10 w-10 transition-transform duration-300 group-hover:-rotate-6" />
              <span className="font-display text-2xl font-bold italic tracking-wide">
                PUNCH<span className="text-punch">GAMER</span>
              </span>
            </button>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fog">{t("footerTag")}</p>
            <div className="mt-5 flex gap-2">
              {[
                { Icon: SocialX, href: "https://x.com/punchgamer", label: "PunchGamer on X" },
                { Icon: SocialYT, href: "https://youtube.com/@punchgamer", label: "PunchGamer on YouTube" },
                { Icon: SocialTwitch, href: "https://twitch.tv/punchgamer", label: "PunchGamer on Twitch" },
                { Icon: SocialDiscord, href: "https://discord.gg/punchgamer", label: "PunchGamer Discord" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center border border-line text-fog transition-all hover:-translate-y-0.5 hover:border-punch hover:text-punch"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Categories">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-paper">Categories</p>
            <ul className="mt-4 space-y-2.5">
              {cats.map((c) => (
                <li key={c}>
                  <button
                    onClick={() => navigate({ page: "category", cat: c })}
                    className="group flex items-center gap-2.5 text-sm text-fog transition-colors hover:text-paper"
                  >
                    <span className="inline-block h-1.5 w-1.5 rotate-45" style={{ backgroundColor: CATS[c].color }} />
                    {t(`nav_${c}`)}
                    <span className="text-[11px] text-fog/60">({ARTICLES.filter((a) => a.category === c).length})</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Newsroom">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-paper">Newsroom</p>
            <ul className="mt-4 space-y-2.5 text-sm text-fog">
              <li><button onClick={() => navigate({ page: "about" })} className="transition-colors hover:text-paper">{t("nav_about")} · {t("editorialPlan")}</button></li>
              <li><button onClick={() => navigate({ page: "article", id: "gta6-review" })} className="transition-colors hover:text-paper">{t("howTested")}</button></li>
              <li><button onClick={() => navigate({ page: "contact" })} className="transition-colors hover:text-paper">Tips & corrections</button></li>
              <li><a href="mailto:redaction@punchgamer.gg" className="transition-colors hover:text-paper">redaction@punchgamer.gg</a></li>
              <li><a href="mailto:press@punchgamer.gg" className="transition-colors hover:text-paper">press@punchgamer.gg</a></li>
            </ul>
          </nav>

          <nav aria-label="Most read">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-paper">Most read</p>
            <ul className="mt-4 space-y-3.5">
              {mostRead.map((a) => (
                <li key={a.id}>
                  <button
                    onClick={() => navigate({ page: "article", id: a.id })}
                    className="text-left font-display text-[13px] font-medium uppercase leading-snug tracking-wide text-fog transition-colors hover:text-punch line-clamp-2"
                  >
                    <span className="mr-2 inline-block h-1.5 w-1.5 rotate-45 align-middle" style={{ backgroundColor: CATS[a.category].color }} />
                    {a.title}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[11px] uppercase tracking-[0.18em] text-fog">
          <p>© 2026 PunchGamer — independent since day one</p>
          <div className="flex flex-wrap gap-5">
            <button onClick={() => navigate({ page: "legal" })} className="transition-colors hover:text-paper">{t("legalTitle")}</button>
            <button onClick={() => navigate({ page: "privacy" })} className="transition-colors hover:text-paper">{t("privacyTitle")}</button>
            <button onClick={() => navigate({ page: "contact" })} className="transition-colors hover:text-paper">Contact</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export { scoreColor };
