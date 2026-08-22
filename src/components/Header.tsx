import { useEffect, useMemo, useRef, useState } from "react";
import { ARTICLES, CATS, TICKER, routeFor, type Article, type Category, type Route } from "../data/content";
import { IconChevronR, IconClose, IconMenu, IconSearch, Logo } from "./icons";

const NAV: { label: string; cat: Category }[] = [
  { label: "News", cat: "news" },
  { label: "Tests", cat: "tests" },
  { label: "Tech", cat: "tech" },
  { label: "Guides", cat: "guides" },
  { label: "eSport", cat: "esport" },
];

interface HeaderProps {
  route: Route;
  navigate: (r: Route) => void;
}

export function Header({ route, navigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
        const h = document.documentElement;
        const max = h.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [query]);

  const go = (r: Route) => {
    navigate(r);
    setMobileOpen(false);
    setSearchOpen(false);
    setQuery("");
  };

  const isActive = (cat: Category) => route.page === "category" && route.cat === cat;

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-line/80 bg-base/80 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl"
            : "border-line/40 bg-base/55 backdrop-blur-lg"
        }`}
      >
        {/* progression de lecture */}
        <div
          className="absolute left-0 top-0 h-[2px] w-full origin-left bg-punch"
          style={{ transform: `scaleX(${progress})` }}
        />
        <div className="mx-auto flex h-[70px] max-w-7xl items-center gap-6 px-4 sm:px-6">
          {/* logo */}
          <button onClick={() => go({ page: "home" })} className="group flex shrink-0 items-center gap-3">
            <Logo className="h-9 w-9 transition-transform duration-300 group-hover:-rotate-6" />
            <span className="text-left leading-none">
              <span className="font-display text-[26px] font-bold italic tracking-wide">
                PUNCH<span className="text-punch">GAMER</span>
              </span>
              <span className="mt-0.5 hidden text-[8.5px] font-semibold uppercase tracking-[0.38em] text-fog sm:block">
                Tests · News · Guides
              </span>
            </span>
          </button>

          {/* nav desktop */}
          <nav className="hidden flex-1 items-center justify-center gap-7 lg:flex" aria-label="Navigation principale">
            {NAV.map((item) =>
              item.cat === "tests" || item.cat === "tech" || item.cat === "guides" ? (
                <div key={item.cat} className="has-mega relative">
                  <button
                    onClick={() => go({ page: "category", cat: item.cat })}
                    data-active={isActive(item.cat)}
                    className="link-slash font-display text-[15px] font-medium uppercase tracking-[0.14em] text-paper/85 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </button>
                  <div className="absolute left-1/2 top-full z-50 w-[720px] -translate-x-1/2 pt-5">
                    <div className="mega notch-tr border border-line bg-panel/95 p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl">
                      <div className="grid grid-cols-3 gap-4">
                        {ARTICLES.filter((a) => a.category === item.cat)
                          .slice(0, 3)
                          .map((a) => (
                            <MegaMini key={a.id} a={a} onOpen={() => go(routeFor(a))} />
                          ))}
                      </div>
                      <button
                        onClick={() => go({ page: "category", cat: item.cat })}
                        className="group/link mt-5 flex w-full items-center gap-2 border-t border-line pt-4 font-display text-[13px] font-semibold uppercase tracking-[0.2em] transition-colors"
                        style={{ color: CATS[item.cat].color }}
                      >
                        Tous les {CATS[item.cat].label.toLowerCase()}
                        <IconChevronR className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  key={item.cat}
                  onClick={() => go({ page: "category", cat: item.cat })}
                  data-active={isActive(item.cat)}
                  className="link-slash font-display text-[15px] font-medium uppercase tracking-[0.14em] text-paper/85 transition-colors hover:text-paper"
                >
                  {item.label}
                </button>
              )
            )}
          </nav>

          {/* actions */}
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <button
              onClick={() => go({ page: "about" })}
              data-active={route.page === "about"}
              className="link-slash hidden font-display text-[15px] font-medium uppercase tracking-[0.14em] text-paper/85 transition-colors hover:text-paper lg:block"
            >
              À propos
            </button>
            <div className="relative">
              <div
                className={`flex items-center overflow-hidden border transition-all duration-300 ${
                  searchOpen ? "w-52 border-line bg-ink/80 sm:w-64" : "w-10 border-transparent"
                }`}
              >
                <button
                  onClick={() => setSearchOpen((v) => !v)}
                  aria-label="Rechercher"
                  className="grid h-10 w-10 shrink-0 place-items-center text-fog transition-colors hover:text-punch"
                >
                  <IconSearch className="h-[18px] w-[18px]" />
                </button>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Chercher un article…"
                  className={`h-10 bg-transparent pr-3 text-sm text-paper placeholder:text-fog/50 focus:outline-none ${
                    searchOpen ? "w-full" : "w-0"
                  }`}
                />
              </div>
              {searchOpen && results.length > 0 && (
                <div className="notch-tr absolute right-0 top-full z-50 mt-3 w-[340px] max-w-[calc(100vw-2rem)] border border-line bg-panel/95 p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:w-[400px]">
                  {results.map((a) => (
                    <button
                      key={a.id}
                      onClick={() => go(routeFor(a))}
                      className="group flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-raise"
                    >
                      <img src={a.image} alt="" className="h-11 w-16 shrink-0 object-cover" loading="lazy" />
                      <span>
                        <span
                          className="block text-[10px] font-bold uppercase tracking-[0.2em]"
                          style={{ color: CATS[a.category].color }}
                        >
                          {CATS[a.category].label}
                        </span>
                        <span className="block font-display text-sm uppercase leading-snug tracking-wide group-hover:text-punch line-clamp-1">
                          {a.title}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Menu"
              className="grid h-10 w-10 place-items-center text-paper lg:hidden"
            >
              {mobileOpen ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>

        {/* menu mobile */}
        {mobileOpen && (
          <nav
            className="border-t border-line bg-base/95 px-4 py-5 backdrop-blur-xl lg:hidden"
            aria-label="Navigation mobile"
          >
            <div className="grid gap-1">
              {NAV.map((item) => (
                <button
                  key={item.cat}
                  onClick={() => go({ page: "category", cat: item.cat })}
                  className="flex items-center justify-between border-b border-line/50 py-3 text-left font-display text-lg font-medium uppercase tracking-[0.12em]"
                >
                  {item.label}
                  <IconChevronR className="h-4 w-4 text-punch" />
                </button>
              ))}
              <button
                onClick={() => go({ page: "about" })}
                className="flex items-center justify-between py-3 text-left font-display text-lg font-medium uppercase tracking-[0.12em]"
              >
                À propos
                <IconChevronR className="h-4 w-4 text-punch" />
              </button>
            </div>
          </nav>
        )}
      </header>
      <Ticker />
    </>
  );
}

function MegaMini({ a, onOpen }: { a: Article; onOpen: () => void }) {
  return (
    <button onClick={onOpen} className="group text-left">
      <div className="relative h-24 overflow-hidden">
        <img
          src={a.image}
          alt={a.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <span
          className="absolute bottom-0 left-0 h-[3px] w-0 transition-all duration-500 group-hover:w-full"
          style={{ backgroundColor: CATS[a.category].color }}
        />
      </div>
      <p className="mt-2.5 font-display text-[13.5px] font-medium uppercase leading-snug tracking-wide transition-colors group-hover:text-punch line-clamp-2">
        {a.title}
      </p>
      <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-fog">
        {a.date}
        {a.score !== undefined && <span className="text-punch"> · {a.score.toFixed(1)}/10</span>}
      </p>
    </button>
  );
}

/* ---------- fil d'actualité défilant ---------- */
export function Ticker() {
  return (
    <div className="relative z-40 border-b border-line bg-ink/70 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-stretch px-4 sm:px-6">
        <div className="flex shrink-0 items-center gap-2 bg-punch px-4 font-display text-[11px] font-semibold uppercase tracking-[0.25em] text-paper">
          <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-paper" />
          Live
        </div>
        <div className="marquee flex-1 self-center py-2.5 pl-4">
          <div className="marquee-track items-center">
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i} className="mr-10 flex items-center gap-3 whitespace-nowrap text-xs text-fog">
                <span className="inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-punch" />
                <span className="text-paper/80">{t}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
