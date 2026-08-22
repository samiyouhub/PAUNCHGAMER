import { useEffect, useState } from "react";
import { GUIDE, byId, type Route } from "../data/content";
import { Reveal, usePrefersReducedMotion } from "./motion";
import { CategoryTag, Meta } from "./Cards";
import { Avatar } from "./ReviewPage";
import { IconBolt, IconBook, IconCheck, IconChevronR, IconClock, IconTarget, IconWrench } from "./icons";

export function GuidePage({ navigate }: { navigate: (r: Route) => void }) {
  const reduced = usePrefersReducedMotion();
  const article = byId("minecraft-castle");
  const [active, setActive] = useState(GUIDE.sections[0].id);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  /* scrollspy */
  useEffect(() => {
    const els = GUIDE.sections
      .map((s) => document.getElementById(s.id))
      .filter((e): e is HTMLElement => e !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  const toggleCheck = (i: number) => {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const allDone = done.size === GUIDE.checklist.length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14">
      {/* en-tête */}
      <Reveal>
        <header className="max-w-4xl">
          <nav className="mb-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-fog" aria-label="Fil d'ariane">
            <button onClick={() => navigate({ page: "home" })} className="transition-colors hover:text-mint">
              Accueil
            </button>
            <IconChevronR className="h-3 w-3" />
            <button onClick={() => navigate({ page: "category", cat: "guides" })} className="transition-colors hover:text-mint">
              Guides
            </button>
          </nav>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <CategoryTag cat="guides" />
            <span className="border border-gold/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
              Difficulté : {GUIDE.difficulty}
            </span>
            <span className="flex items-center gap-1.5 border border-neon/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-neon">
              <IconClock className="h-3 w-3" /> {GUIDE.duration}
            </span>
            <span className="border border-mint/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-mint">
              {GUIDE.version}
            </span>
          </div>
          <h1 className="font-display text-3xl font-bold uppercase leading-[1.05] tracking-wide sm:text-5xl md:text-[3.4rem]">
            {GUIDE.title}
          </h1>
          <Meta a={article} className="mt-5" />
        </header>
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-[280px_1fr]">
        {/* -------- sommaire sticky -------- */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Reveal variant="left">
            <nav className="notch-tr border border-line bg-panel p-5" aria-label="Sommaire du guide">
              <p className="mb-4 flex items-center gap-2.5 font-display text-base font-semibold uppercase tracking-wide">
                <IconBook className="h-5 w-5 text-mint" /> Sommaire
              </p>
              <ol>
                {GUIDE.sections.map((s, i) => (
                  <li key={s.id}>
                    <button
                      onClick={() => jump(s.id)}
                      className={`group flex w-full items-center gap-3 border-l-2 py-2.5 pl-4 pr-2 text-left transition-all ${
                        active === s.id
                          ? "border-mint bg-mint/10 text-paper"
                          : "border-line text-fog hover:border-fog hover:text-paper"
                      }`}
                    >
                      <span
                        className={`font-display text-xs font-bold italic ${active === s.id ? "text-mint" : "text-fog/60"}`}
                      >
                        0{i + 1}
                      </span>
                      <span className="text-[13px] font-medium leading-snug">{s.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
              <p className="mt-4 border-t border-line pt-4 text-[11px] leading-relaxed text-fog">
                Guide écrit et vérifié sur un monde vierge — captures réalisées par la rédaction.
              </p>
            </nav>
          </Reveal>
          <Reveal variant="left" delay={120}>
            <div className="flex items-center gap-3 border border-line bg-panel p-4">
              <Avatar name={article.author} color="#3DDC97" />
              <p className="text-[12px] leading-relaxed text-fog">
                Rédigé par <span className="font-semibold text-paper">{article.author}</span>, 3 400 h de Minecraft au
                compteur.
              </p>
            </div>
          </Reveal>
        </aside>

        {/* -------- contenu -------- */}
        <div className="min-w-0 max-w-3xl">
          {/* capture annotée */}
          <Reveal>
            <figure className="notch-tr border border-line">
              <div className="relative overflow-hidden">
                <img src={GUIDE.image} alt="Château médiéval Minecraft terminé au crépuscule" className="w-full object-cover" />
                {GUIDE.annotations.map((an) => (
                  <span
                    key={an.n}
                    className="absolute block h-7 w-7 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: an.x, top: an.y }}
                  >
                    <span className="ping-soft absolute inset-0 rounded-full bg-punch/60" />
                    <span className="relative grid h-7 w-7 place-items-center rounded-full bg-punch font-display text-sm font-bold text-paper shadow-lg">
                      {an.n}
                    </span>
                  </span>
                ))}
              </div>
              <figcaption className="space-y-2 border-t border-line bg-panel px-5 py-4">
                {GUIDE.annotations.map((an) => (
                  <p key={an.n} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-fog">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-punch font-display text-[11px] font-bold text-paper">
                      {an.n}
                    </span>
                    {an.label}
                  </p>
                ))}
              </figcaption>
            </figure>
          </Reveal>

          {/* sections */}
          {GUIDE.sections.map((s, si) => (
            <Reveal key={s.id}>
              <section id={s.id} className="mt-14 scroll-mt-28">
                <h2 className="mb-3 flex items-center gap-4 font-display text-2xl font-semibold uppercase tracking-wide md:text-3xl">
                  <span className="hollow-num text-3xl italic md:text-4xl">0{si + 1}</span>
                  <span className="relative">
                    {s.title}
                    <span className="absolute -bottom-2 left-0 h-[3px] w-12 -skew-x-[24deg] bg-mint" />
                  </span>
                </h2>
                <p className="mt-5 leading-relaxed text-paper/85">{s.intro}</p>
                {s.steps && (
                  <ol className="mt-6 space-y-4">
                    {s.steps.map((st, sti) => (
                      <li key={st.title} className="notch-tr group border border-line bg-panel p-5 transition-colors hover:border-mint/50">
                        <div className="flex items-start gap-4">
                          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center border border-mint/40 bg-ink font-display text-sm font-bold italic text-mint">
                            {si + 1}.{sti + 1}
                          </span>
                          <div>
                            <h3 className="font-display text-base font-semibold uppercase tracking-wide">{st.title}</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-fog">{st.text}</p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
                {s.tip && (
                  <div className="mt-6 border-l-4 border-gold bg-gold/8 p-5">
                    <p className="flex items-center gap-2 font-display text-[13px] font-semibold uppercase tracking-[0.2em] text-gold">
                      <IconBolt className="h-4 w-4" /> Astuce de la rédac
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-paper/85">{s.tip}</p>
                  </div>
                )}
              </section>
            </Reveal>
          ))}

          {/* checklist interactive */}
          <Reveal className="mt-14">
            <div className="notch-tr border border-mint/30 bg-panel p-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="flex items-center gap-3 font-display text-xl font-semibold uppercase tracking-wide">
                  <IconTarget className="h-5 w-5 text-mint" /> Checklist du bâtisseur
                </h2>
                <span className="font-display text-sm font-bold italic text-mint">
                  {done.size}/{GUIDE.checklist.length}
                </span>
              </div>
              <div className="mt-2 h-1 bg-ink">
                <div
                  className="h-full bg-mint transition-all duration-500 ease-out"
                  style={{ width: `${(done.size / GUIDE.checklist.length) * 100}%` }}
                />
              </div>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {GUIDE.checklist.map((c, i) => {
                  const checked = done.has(i);
                  return (
                    <li key={c}>
                      <button
                        onClick={() => toggleCheck(i)}
                        className={`flex w-full items-start gap-3 border p-3.5 text-left text-[13px] leading-snug transition-all ${
                          checked
                            ? "border-mint/50 bg-mint/10 text-fog line-through"
                            : "border-line bg-ink/50 text-paper/85 hover:border-mint/40"
                        }`}
                      >
                        <span
                          className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center border transition-colors ${
                            checked ? "border-mint bg-mint text-ink" : "border-fog/40"
                          }`}
                        >
                          {checked && <IconCheck className="h-3 w-3" />}
                        </span>
                        {c}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p
                className={`mt-4 font-display text-sm font-semibold uppercase tracking-[0.2em] transition-all ${
                  allDone ? "text-mint" : "text-fog/50"
                }`}
              >
                {allDone ? "✓ Château terminé. Place à la photo au shader !" : "Coche au fur et à mesure — elle reste en mémoire de session."}
              </p>
            </div>
          </Reveal>

          {/* FAQ */}
          <Reveal className="mt-14">
            <h2 className="mb-5 flex items-center gap-4 font-display text-2xl font-semibold uppercase tracking-wide md:text-3xl">
              <span className="hollow-num text-3xl italic md:text-4xl">?</span>
              Questions fréquentes
            </h2>
            <div className="divide-y divide-line border border-line bg-panel">
              {GUIDE.faqs.map((f, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={f.q}>
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-raise/50"
                    >
                      <span className="font-display text-[15px] font-medium uppercase tracking-wide">{f.q}</span>
                      <IconChevronR
                        className={`h-4 w-4 shrink-0 text-mint transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 text-sm leading-relaxed text-fog">{f.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* bas de guide */}
          <Reveal className="mt-14">
            <div className="stripe-red flex flex-wrap items-center justify-between gap-6 border border-line bg-panel p-7">
              <div>
                <p className="flex items-center gap-2 font-display text-xl font-semibold uppercase tracking-wide">
                  <IconWrench className="h-5 w-5 text-punch" /> Un bug dans le guide ?
                </p>
                <p className="mt-1.5 max-w-md text-sm text-fog">
                  Le build évolue avec les versions : signalez-nous toute divergence, le guide est mis à jour sous 72 h.
                </p>
              </div>
              <div className="flex gap-3">
                <a
                  href="mailto:redaction@punchgamer.fr?subject=Guide%20ch%C3%A2teau%20Minecraft"
                  className="btn-cut bg-punch px-6 py-3 font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-paper transition-all hover:bg-[#ff1f57] active:translate-y-0.5"
                >
                  Signaler
                </a>
                <button
                  onClick={() => navigate({ page: "category", cat: "guides" })}
                  className="border border-line px-6 py-3 font-display text-[13px] font-medium uppercase tracking-[0.18em] text-paper/85 transition-colors hover:border-paper/50 hover:text-paper"
                >
                  Autres guides
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
