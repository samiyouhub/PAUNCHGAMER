import { useEffect, useRef, useState } from "react";
import {
  ARTICLES,
  CATS,
  CAT_ORDER,
  byCat,
  hashFor,
  type Category,
  type Route,
} from "../data/content";
import { LANGS, useI18n, type Lang } from "../i18n";
import { IconChevronR, IconClose, IconFlame, IconMenu, IconSearch, Logo } from "./icons";
import { ScoreBadge } from "./Cards";

const MEGA_CATS: Category[] = ["games", "hardware", "guides", "reviews"];

function GlobeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
    </svg>
  );
}

export function Header({ route, navigate }: { route: Route; navigate: (r: Route) => void }) {
  const { lang, setLang, t, at } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false);
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, []);

  const q = query.trim().toLowerCase();
  const results = q.length >= 2 ? ARTICLES.filter((a) => (a.title + " " + a.excerpt).toLowerCase().includes(q)).slice(0, 6) : [];

  const go = (r: Route) => {
    navigate(r);
    setMobileOpen(false);
    setSearchOpen(false);
    setQuery("");
  };

  const activeCat = route.page === "category" ? route.cat : null;

  return (
    <header className="sticky top-0 z-50">
      {/* barre supérieure */}
      <div
        className={`border-b border-line/70 bg-base/85 backdrop-blur-xl transition-all duration-300 ${
          scrolled ? "py-2" : "py-3.5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 sm:px-6">
          <button onClick={() => go({ page: "home" })} className="group flex shrink-0 items-center gap-2.5" aria-label="PunchGamer home">
            <Logo className="h-9 w-9 transition-transform duration-300 group-hover:-rotate-6" />
            <span className={`font-display font-bold italic leading-none tracking-wide transition-all duration-300 ${scrolled ? "text-xl" : "text-2xl"}`}>
              PUNCH<span className="text-punch">GAMER</span>
            </span>
          </button>

          {/* recherche */}
          <div ref={searchRef} className="relative ml-auto hidden w-64 md:block lg:w-80">
            <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fog" />
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchOpen(true);
              }}
              onFocus={() => setSearchOpen(true)}
              placeholder={t("search_ph")}
              className="notch-tr w-full border border-line bg-ink/70 py-2 pl-9 pr-3 text-sm text-paper placeholder:text-fog/70 focus:border-punch focus:outline-none"
            />
            {searchOpen && q.length >= 2 && (
              <div className="notch-tr absolute right-0 top-full z-50 mt-2 w-full max-w-[calc(100vw-2rem)] border border-line bg-panel/95 p-1.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl">
                {results.length === 0 && <p className="px-3 py-3 text-sm text-fog">No match — try “GTA”, “GPU” or “castle”.</p>}
                {results.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => go({ page: "article", id: a.id })}
                    className="flex w-full items-center gap-3 px-2 py-2 text-left transition-colors hover:bg-raise"
                  >
                    <img src={a.image} alt="" className="h-10 w-14 shrink-0 object-cover" loading="lazy" />
                    <span className="min-w-0">
                      <span className="block truncate font-display text-[13px] font-semibold uppercase tracking-wide text-paper">
                        {at(a).t}
                      </span>
                      <span className="text-[11px] uppercase tracking-widest" style={{ color: CATS[a.category].color }}>
                        {t(`nav_${a.category}`)} · {a.readMin} {t("minRead")}
                      </span>
                    </span>
                    {a.reviewData && <ScoreBadge score={a.reviewData.score} className="ml-auto" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* langue */}
          <div ref={langRef} className="relative hidden md:block">
            <button
              onClick={() => setLangOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              className={`flex items-center gap-2 border px-3 py-2 text-sm font-semibold uppercase tracking-widest transition-all ${
                langOpen ? "border-neon text-neon" : "border-line text-fog hover:border-neon hover:text-neon"
              }`}
            >
              <GlobeIcon />
              {LANGS.find((l) => l.code === lang)?.label}
              <span className="text-[9px]">▼</span>
            </button>
            {langOpen && (
              <ul role="listbox" className="notch-tr absolute right-0 top-full z-50 mt-2 w-44 border border-line bg-panel/95 p-1.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl">
                {LANGS.map((l) => (
                  <li key={l.code}>
                    <button
                      role="option"
                      aria-selected={lang === l.code}
                      onClick={() => {
                        setLang(l.code as Lang);
                        setLangOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-3 py-2 text-sm transition-colors hover:bg-raise ${
                        lang === l.code ? "text-neon" : "text-paper"
                      }`}
                    >
                      {l.native}
                      <span className="text-[11px] uppercase tracking-widest text-fog">{l.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            onClick={() => go({ page: "about" })}
            className="btn-cut hidden bg-punch px-5 py-2 font-display text-sm font-semibold uppercase tracking-widest text-paper transition-all hover:brightness-110 md:block"
          >
            {t("nav_about")}
          </button>

          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="ml-auto grid h-10 w-10 place-items-center border border-line text-paper md:hidden"
          >
            <IconMenu />
          </button>
        </div>
      </div>

      {/* barre de catégories */}
      <nav aria-label="Main categories" className="border-b border-line/70 bg-ink/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-stretch px-4 sm:px-6">
          {CAT_ORDER.map((c) => {
            const isMega = MEGA_CATS.includes(c);
            const active = activeCat === c;
            return (
              <div key={c} className={`relative has-mega ${isMega ? "group" : ""}`}>
                <button
                  onClick={() => go({ page: "category", cat: c })}
                  data-active={active}
                  className={`link-slash flex items-center gap-1.5 px-3 py-3 font-display text-[13px] font-semibold uppercase tracking-[0.18em] transition-colors sm:px-4 ${
                    active ? "text-paper" : "text-fog hover:text-paper"
                  }`}
                >
                  {t(`nav_${c}`)}
                  {isMega && <IconChevronR className="h-3 w-3 opacity-60 transition-transform duration-200 group-hover:rotate-90" />}
                </button>

                {isMega && (
                  <div className="mega absolute left-0 top-full z-50 w-[620px] max-w-[calc(100vw-2rem)] border border-line bg-panel/95 p-5 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                    <div className="mb-4 flex items-baseline justify-between">
                      <p className="font-display text-lg font-bold italic uppercase tracking-wide text-paper">
                        {t(`nav_${c}`)}
                        <span className="ml-2 inline-block h-2 w-2 rotate-45" style={{ backgroundColor: CATS[c].color }} />
                      </p>
                      <button
                        onClick={() => go({ page: "category", cat: c })}
                        className="text-xs font-semibold uppercase tracking-widest text-fog transition-colors hover:text-punch"
                      >
                        {t("viewAll")} →
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      {byCat(c).slice(0, 3).map((a) => (
                        <button key={a.id} onClick={() => go({ page: "article", id: a.id })} className="group/item text-left">
                          <div className="overflow-hidden">
                            <img
                              src={a.image}
                              alt={a.imageAlt}
                              loading="lazy"
                              className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover/item:scale-110"
                            />
                          </div>
                          <p className="mt-2 font-display text-[13px] font-semibold uppercase leading-snug tracking-wide text-paper line-clamp-2 transition-colors group-hover/item:text-punch">
                            {at(a).t}
                          </p>
                          <p className="mt-1 text-[11px] uppercase tracking-widest text-fog">
                            {a.readMin} {t("minRead")}
                            {a.reviewData && <span className="ml-2 text-punch">★ {a.reviewData.score}</span>}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          <button
            onClick={() => go({ page: "about" })}
            data-active={route.page === "about"}
            className="link-slash ml-auto hidden items-center px-3 py-3 font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-fog transition-colors hover:text-paper sm:flex"
          >
            {t("nav_about")}
          </button>
        </div>
        <div className="h-[3px] w-full bg-line/40">
          <div className="h-full bg-punch" style={{ width: `${progress}%` }} />
        </div>
      </nav>

      {/* ticker */}
      <Ticker />

      {/* menu mobile */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] overflow-y-auto bg-ink/97 backdrop-blur-xl md:hidden">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <span className="font-display text-xl font-bold italic">
              PUNCH<span className="text-punch">GAMER</span>
            </span>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center border border-line text-paper">
              <IconClose />
            </button>
          </div>
          <nav className="px-5 py-6" aria-label="Mobile categories">
            {CAT_ORDER.map((c, i) => (
              <button
                key={c}
                onClick={() => go({ page: "category", cat: c })}
                className="flex w-full items-center justify-between border-b border-line/60 py-4 text-left"
              >
                <span className="font-display text-3xl font-bold italic uppercase text-paper">
                  <span className="mr-3 text-sm not-italic text-fog">0{i + 1}</span>
                  {t(`nav_${c}`)}
                </span>
                <span className="h-2.5 w-2.5 rotate-45" style={{ backgroundColor: CATS[c].color }} />
              </button>
            ))}
            <button onClick={() => go({ page: "about" })} className="mt-4 flex w-full items-center justify-between py-4 text-left">
              <span className="font-display text-3xl font-bold italic uppercase text-paper">
                <span className="mr-3 text-sm not-italic text-fog">06</span>
                {t("nav_about")}
              </span>
              <IconChevronR className="h-5 w-5 text-punch" />
            </button>

            <div className="mt-6">
              <p className="mb-2 text-[11px] uppercase tracking-[0.25em] text-fog">Language</p>
              <div className="flex gap-2">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code as Lang)}
                    className={`flex-1 border py-2.5 font-display text-sm font-semibold uppercase tracking-widest transition-all ${
                      lang === l.code ? "border-neon bg-neon/10 text-neon" : "border-line text-fog"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative mt-6">
              <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fog" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("search_ph")}
                className="w-full border border-line bg-panel py-3 pl-10 pr-3 text-sm text-paper placeholder:text-fog/70 focus:border-punch focus:outline-none"
              />
              {q.length >= 2 && (
                <div className="mt-2 space-y-1">
                  {results.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => go({ page: "article", id: a.id })}
                      className="flex w-full items-center gap-3 border border-line/60 bg-panel px-2 py-2 text-left"
                    >
                      <img src={a.image} alt="" className="h-10 w-14 object-cover" />
                      <span className="font-display text-[13px] font-semibold uppercase tracking-wide text-paper line-clamp-2">{at(a).t}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function Ticker() {
  const { t } = useI18n();
  const items = ARTICLES.filter((a) => a.hot).map((a) => a.title);
  const loop = [...items, ...items];
  return (
    <div className="border-b border-line/70 bg-panel/60">
      <div className="marquee mx-auto flex max-w-7xl items-center px-4 sm:px-6">
        <span className="clip-tag my-1.5 mr-4 flex shrink-0 items-center gap-1.5 bg-punch px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-paper">
          <IconFlame className="h-3 w-3" />
          {t("hot")}
        </span>
        <div className="marquee-track items-center py-2">
          {loop.map((txt, i) => (
            <span key={i} className="flex shrink-0 items-center text-[13px] text-fog">
              <span className="transition-colors hover:text-paper">{txt}</span>
              <span className="mx-6 inline-block h-1.5 w-1.5 rotate-45 bg-punch/70" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function langNoteIfNeeded(route: Route) {
  return route.page === "article";
}
