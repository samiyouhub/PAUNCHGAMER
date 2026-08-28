import { useCallback, useEffect, useState } from "react";
import {
  CATS,
  byId,
  hashFor,
  parseHash,
  type Route,
} from "./data/content";
import { LangProvider, useI18n } from "./i18n";
import { Header } from "./components/Header";
import { Home } from "./components/Home";
import { ArticlePage } from "./components/ArticlePage";
import { AboutPage, CategoryPage, ContactPage, LegalPage, PrivacyPage } from "./components/Pages";
import { Footer } from "./components/Cards";
import { IconArrowUp } from "./components/icons";

function BackToTop() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t("backTop")}
      className="btn-cut fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-punch px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.2em] text-paper shadow-[0_20px_40px_-10px_rgba(255,51,102,0.5)] transition-all hover:brightness-110"
    >
      <IconArrowUp className="h-4 w-4" />
      {t("backTop")}
    </button>
  );
}

function Shell() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  const { t } = useI18n();

  useEffect(() => {
    const onHash = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = useCallback((r: Route) => {
    const h = hashFor(r);
    if (window.location.hash === h) setRoute(r);
    else window.location.hash = h;
  }, []);

  /* scroll top + SEO meta par route */
  useEffect(() => {
    window.scrollTo({ top: 0 });
    let title = "PunchGamer — Gaming News, Reviews, Hardware & Guides";
    let desc =
      "Independent gaming media: scored reviews with a published test protocol, hardware benchmarks, step-by-step guides and breaking news.";
    if (route.page === "category") {
      title = `${CATS[route.cat].seoTitle} | PunchGamer`;
      desc = CATS[route.cat].seoDescription.slice(0, 155);
    } else if (route.page === "article") {
      const a = byId(route.id);
      if (a) {
        title = a.seo.metaTitle;
        desc = a.seo.metaDescription;
      }
    } else if (route.page === "about") {
      title = "About, Method & Editorial Plan | PunchGamer";
      desc = "Meet the team behind PunchGamer, our 4-step review method and the live editorial plan: keywords, intent, volume and priority for every article.";
    } else if (route.page === "contact") {
      title = "Contact the Newsroom | PunchGamer";
      desc = "Tips, corrections, press or partnership — a human reads every message. Response within 48 hours.";
    } else if (route.page === "legal") {
      title = "Legal Notice | PunchGamer";
    } else if (route.page === "privacy") {
      title = "Privacy Policy & Cookies | PunchGamer";
    }
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", desc.slice(0, 155));
  }, [route]);

  let page: React.ReactNode;
  switch (route.page) {
    case "category":
      page = <CategoryPage key={route.cat} cat={route.cat} navigate={navigate} />;
      break;
    case "article": {
      const a = byId(route.id);
      page = a ? <ArticlePage key={a.id} article={a} navigate={navigate} /> : <Home navigate={navigate} />;
      break;
    }
    case "about":
      page = <AboutPage navigate={navigate} />;
      break;
    case "contact":
      page = <ContactPage />;
      break;
    case "legal":
      page = <LegalPage />;
      break;
    case "privacy":
      page = <PrivacyPage />;
      break;
    default:
      page = <Home navigate={navigate} />;
  }

  return (
    <div className="min-h-screen">
      <Header route={route} navigate={navigate} />
      {page}
      <Footer navigate={navigate} />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Shell />
    </LangProvider>
  );
}
