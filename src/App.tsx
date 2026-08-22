import { useEffect, useState } from "react";
import { ARTICLES, CATS, byId, routeFor, type Article, type Category, type Route } from "./data/content";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./components/Home";
import { ReviewPage } from "./components/ReviewPage";
import { GuidePage } from "./components/GuidePage";
import { AboutPage } from "./components/AboutPage";
import { ArticleCard, CategoryTag, Meta, SectionHead } from "./components/Cards";
import { Avatar } from "./components/ReviewPage";
import { Reveal, usePrefersReducedMotion } from "./components/motion";
import { IconArrowUp, IconChevronR, IconClock } from "./components/icons";

const CAT_DESC: Record<Category, string> = {
  news: "Les actus qui comptent, vérifiées avant d'être publiées. Zéro clickbait, zéro titre volé.",
  tests: "Des verdicts rendus après 40 heures de jeu minimum, avec le protocole et la config publiés.",
  tech: "Le labo hardware : bancs d'essai GPU, comparatifs d'écrans et configs de référence mesurées à la prise.",
  guides: "Des tutoriels écrits manette en main, testés sur monde vierge et mis à jour à chaque patch.",
  esport: "Les circuits pro racontés depuis la salle de presse : calendriers, analyses et récits de tournois.",
};

export default function App() {
  const [route, setRoute] = useState<Route>({ page: "home" });
  const routeKey = JSON.stringify(route);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [routeKey]);

  return (
    <div className="relative min-h-screen">
      <Header route={route} navigate={setRoute} />
      <main key={routeKey}>
        {route.page === "home" && <Home navigate={setRoute} />}
        {route.page === "category" && <CategoryPage cat={route.cat} navigate={setRoute} />}
        {route.page === "review" && <ReviewPage id={route.id} navigate={setRoute} />}
        {route.page === "guide" && <GuidePage navigate={setRoute} />}
        {route.page === "article" && <ArticlePage id={route.id} navigate={setRoute} />}
        {route.page === "about" && <AboutPage navigate={setRoute} />}
      </main>
      <Footer navigate={setRoute} />
      <BackToTop />
    </div>
  );
}

/* ================= PAGE RUBRIQUE ================= */

function CategoryPage({ cat, navigate }: { cat: Category; navigate: (r: Route) => void }) {
  const articles = ARTICLES.filter((a) => a.category === cat);
  const color = CATS[cat].color;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
      <Reveal>
        <header className="relative overflow-hidden border border-line bg-panel px-6 py-10 md:px-10 md:py-12">
          <div className="stripe-red pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative">
            <nav className="mb-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-fog" aria-label="Fil d'ariane">
              <button onClick={() => navigate({ page: "home" })} className="transition-colors hover:text-paper">
                Accueil
              </button>
              <IconChevronR className="h-3 w-3" />
              <span style={{ color }}>{CATS[cat].label}</span>
            </nav>
            <h1 className="font-display text-5xl font-bold uppercase leading-none tracking-wide md:text-7xl">
              {CATS[cat].label}
              <span style={{ color }}>.</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-fog md:text-base">{CAT_DESC[cat]}</p>
            <p className="mt-5 inline-flex items-center gap-2 border border-line bg-ink/60 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-fog">
              <IconClock className="h-3.5 w-3.5" />
              {articles.length} articles · mis à jour chaque semaine
            </p>
          </div>
        </header>
      </Reveal>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a, i) => (
          <Reveal key={a.id} delay={(i % 3) * 90}>
            <ArticleCard a={a} onOpen={(x) => navigate(routeFor(x))} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ================= PAGE ARTICLE GÉNÉRIQUE ================= */

function ArticlePage({ id, navigate }: { id: string; navigate: (r: Route) => void }) {
  const article = ARTICLES.find((a) => a.id === id);
  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <p className="font-display text-3xl uppercase tracking-wide">Article introuvable</p>
        <button
          onClick={() => navigate({ page: "home" })}
          className="btn-cut mt-6 bg-punch px-6 py-3 font-display text-sm font-semibold uppercase tracking-[0.18em] text-paper"
        >
          Retour à l'accueil
        </button>
      </div>
    );
  }
  const related = ARTICLES.filter((a) => a.category === article.category && a.id !== article.id).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14">
      <nav className="mb-6 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-fog" aria-label="Fil d'ariane">
        <button onClick={() => navigate({ page: "home" })} className="transition-colors hover:text-punch">
          Accueil
        </button>
        <IconChevronR className="h-3 w-3" />
        <button onClick={() => navigate({ page: "category", cat: article.category })} className="transition-colors hover:text-punch">
          {CATS[article.category].label}
        </button>
      </nav>

      <div className="mx-auto max-w-3xl">
        <Reveal>
          <header>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <CategoryTag cat={article.category} />
              {article.tags.map((t) => (
                <span key={t} className="border border-line px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-fog">
                  {t}
                </span>
              ))}
            </div>
            <h1 className="font-display text-3xl font-bold uppercase leading-[1.05] tracking-wide sm:text-4xl md:text-5xl">
              {article.title}
            </h1>
            <Meta a={article} className="mt-5" />
          </header>
        </Reveal>

        <Reveal delay={100} className="mt-8">
          <figure className="notch-tr overflow-hidden border border-line">
            <img src={article.image} alt={article.title} className="w-full object-cover" />
          </figure>
        </Reveal>

        <Reveal delay={150} className="mt-8">
          <p className="border-l-4 border-punch pl-5 text-lg font-medium leading-relaxed text-paper/90">
            {article.excerpt}
          </p>
        </Reveal>

        {article.body?.map((p, i) => (
          <Reveal key={p.slice(0, 24)} delay={60}>
            <p className="mt-6 leading-relaxed text-paper/85">{p}</p>
          </Reveal>
        ))}

        <Reveal className="mt-10">
          <div className="flex items-center gap-4 border border-line bg-panel p-5">
            <Avatar name={article.author} color={CATS[article.category].color} size="lg" />
            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-wide">{article.author}</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-fog">Rédaction PunchGamer</p>
              <button
                onClick={() => navigate({ page: "about" })}
                className="mt-1 font-display text-[12px] font-semibold uppercase tracking-[0.18em] text-punch transition-colors hover:text-paper"
              >
                Découvrir l'équipe →
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <SectionHead kicker="Dans la même rubrique" title="À lire" accent="aussi" color={CATS[article.category].color} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a, i) => (
              <Reveal key={a.id} delay={i * 90}>
                <ArticleCard a={a} onOpen={(x) => navigate(routeFor(x))} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/* ================= RETOUR EN HAUT ================= */

function BackToTop() {
  const reduced = usePrefersReducedMotion();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })}
      aria-label="Revenir en haut de la page"
      className={`fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center bg-punch text-paper shadow-[0_10px_30px_-8px_rgba(255,51,102,0.7)] transition-all duration-300 hover:bg-[#ff1f57] active:translate-y-0.5 ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
      style={{ clipPath: "polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%)" }}
    >
      <IconArrowUp />
    </button>
  );
}
