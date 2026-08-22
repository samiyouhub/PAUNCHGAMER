import { useState, type FormEvent, type ReactNode } from "react";
import { ARTICLES, CATS, scoreColor, type Article, type Category } from "../data/content";
import { IconCheck, IconClock, IconFlame } from "./icons";

/* ---------- tag de catégorie ---------- */
export function CategoryTag({ cat, small = false }: { cat: Category; small?: boolean }) {
  const c = CATS[cat];
  return (
    <span
      className={`clip-tag inline-block font-display font-semibold uppercase tracking-[0.18em] leading-none ${
        small ? "text-[10px] px-2.5 py-[5px]" : "text-[11px] px-3.5 py-[7px]"
      }`}
      style={{ backgroundColor: c.color, color: c.dark ? "#0D0F17" : "#F2F4FA" }}
    >
      {c.label}
    </span>
  );
}

/* ---------- pastille de note ---------- */
export function ScoreBadge({ score, big = false }: { score: number; big?: boolean }) {
  const col = scoreColor(score);
  return (
    <div
      className="inline-flex items-baseline gap-1.5 bg-ink/85 backdrop-blur px-2.5 py-1.5 border-l-[3px]"
      style={{ borderColor: col }}
    >
      <span
        className={`font-display italic font-bold leading-none ${big ? "text-2xl" : "text-lg"}`}
        style={{ color: col }}
      >
        {score.toFixed(1)}
      </span>
      <span className="text-[9px] uppercase tracking-[0.2em] text-fog">/10</span>
    </div>
  );
}

/* ---------- carte article ---------- */
export function ArticleCard({
  a,
  onOpen,
  className = "",
}: {
  a: Article;
  onOpen: (a: Article) => void;
  className?: string;
}) {
  return (
    <article
      onClick={() => onOpen(a)}
      className={`group cursor-pointer bg-panel border border-line notch-tr transition-all duration-300 hover:-translate-y-1.5 hover:border-punch/60 hover:shadow-[0_22px_44px_-20px_rgba(255,51,102,0.3)] ${className}`}
    >
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={a.image}
          alt={a.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
        <div className="absolute left-3 top-3">
          <CategoryTag cat={a.category} small />
        </div>
        {a.score !== undefined && (
          <div className="absolute right-3 top-3">
            <ScoreBadge score={a.score} />
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl font-medium uppercase leading-snug tracking-wide transition-colors group-hover:text-punch line-clamp-2">
          {a.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-fog line-clamp-2">{a.excerpt}</p>
        <Meta a={a} />
      </div>
    </article>
  );
}

export function Meta({ a, className = "" }: { a: Article; className?: string }) {
  return (
    <div
      className={`mt-4 flex items-center gap-2.5 text-[11px] uppercase tracking-wider text-fog/80 ${className}`}
    >
      <span className="font-semibold text-paper/85">{a.author}</span>
      <span className="inline-block h-1 w-1 rotate-45 bg-punch" />
      <span>{a.date}</span>
      <span className="ml-auto inline-flex items-center gap-1.5">
        <IconClock className="h-3.5 w-3.5" />
        {a.readTime}
      </span>
    </div>
  );
}

/* ---------- titre de section ---------- */
export function SectionHead({
  kicker,
  title,
  accent,
  color = "#FF3366",
  children,
}: {
  kicker: string;
  title: string;
  accent?: string;
  color?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-9">
      <div className="mb-3 flex items-center gap-3">
        <span className="h-[3px] w-9 -skew-x-[24deg]" style={{ backgroundColor: color }} />
        <span
          className="text-[11px] font-bold uppercase tracking-[0.32em]"
          style={{ color }}
        >
          {kicker}
        </span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h2 className="font-display text-3xl font-semibold uppercase leading-none tracking-wide md:text-[2.75rem]">
          {title}
          {accent && (
            <>
              {" "}
              <span style={{ color }}>{accent}</span>
            </>
          )}
        </h2>
        {children}
      </div>
    </div>
  );
}

/* ---------- newsletter ---------- */
export function NewsletterBox({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim().includes("@")) setDone(true);
  };
  if (done) {
    return (
      <div className="notch-tr border border-mint/40 bg-mint/10 p-5">
        <p className="flex items-center gap-2 font-display text-lg uppercase tracking-wide text-mint">
          <IconCheck className="h-5 w-5" /> Bienvenue dans l'arène
        </p>
        <p className="mt-1.5 text-sm text-fog">
          Le récap du vendredi arrive dans votre boîte. Désabonnement en un clic, promis.
        </p>
      </div>
    );
  }
  return (
    <div className={`notch-tr border border-line bg-panel p-5 ${compact ? "" : "stripe-red"}`}>
      <p className="flex items-center gap-2 font-display text-lg font-medium uppercase tracking-wide">
        <IconFlame className="h-5 w-5 text-punch" /> Le punch du vendredi
      </p>
      <p className="mt-1.5 text-sm text-fog">
        Les 5 actus et le test de la semaine, condensés en un mail. 12 400 lecteurs déjà inscrits.
      </p>
      <form onSubmit={submit} className="mt-4 flex gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="votre@email.gg"
          className="w-full min-w-0 border border-line bg-ink/70 px-3.5 py-2.5 text-sm text-paper placeholder:text-fog/50 focus:border-punch focus:outline-none"
        />
        <button
          type="submit"
          className="btn-cut shrink-0 bg-punch px-5 font-display text-sm font-semibold uppercase tracking-[0.15em] text-paper transition-all hover:bg-[#ff1f57] active:translate-y-0.5"
        >
          Go
        </button>
      </form>
    </div>
  );
}

/* ---------- trending ---------- */
export function TrendingList({ onOpen }: { onOpen: (a: Article) => void }) {
  const ids = ["gta6", "rtx5080", "worlds", "minecraft-castle", "gta6-date"];
  return (
    <div className="notch-tr border border-line bg-panel p-5">
      <p className="mb-4 flex items-center gap-2 font-display text-lg font-medium uppercase tracking-wide">
        <IconFlame className="h-5 w-5 text-punch" /> Ça chauffe
      </p>
      <ol className="space-y-4">
        {ids.map((id, i) => {
          const a = ARTICLES.find((x) => x.id === id)!;
          return (
            <li key={id}>
              <button
                onClick={() => onOpen(a)}
                className="group flex w-full items-start gap-4 text-left"
              >
                <span className="hollow-num font-display text-4xl font-bold italic leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-display text-[15px] font-medium uppercase leading-snug tracking-wide transition-colors group-hover:text-punch line-clamp-2">
                    {a.title}
                  </span>
                  <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-fog">
                    {CATS[a.category].label} · {a.readTime}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
