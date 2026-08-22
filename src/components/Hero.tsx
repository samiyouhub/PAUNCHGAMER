import { useEffect, useState } from "react";
import { FEATURED, byId, routeFor, type Route } from "../data/content";
import { usePrefersReducedMotion, useScramble } from "./motion";
import { CategoryTag, Meta } from "./Cards";
import { IconArrowUpRight, IconChevronL, IconChevronR, IconTrophy } from "./icons";

export function Hero({ navigate }: { navigate: (r: Route) => void }) {
  const reduced = usePrefersReducedMotion();
  const slides = FEATURED.map(byId);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[index];
  const title = useScramble(slide.title, !reduced);

  useEffect(() => {
    if (reduced || paused) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), 6500);
    return () => clearTimeout(t);
  }, [index, paused, reduced, slides.length]);

  const goSlide = (i: number) => setIndex(((i % slides.length) + slides.length) % slides.length);

  return (
    <section
      aria-label="Articles à la une"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[560px] overflow-hidden md:h-[620px]">
        {slides.map((s, i) => (
          <div
            key={s.id}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <img
              src={s.image}
              alt=""
              className={`h-full w-full object-cover ${i === index && !reduced ? "kenburns" : ""}`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-ink/5" />
            <div className="absolute inset-0 bg-gradient-to-t from-base via-transparent to-ink/30" />
          </div>
        ))}

        {/* pastille verdict */}
        <div className="absolute right-6 top-8 z-10 hidden rotate-3 transition-transform duration-300 hover:rotate-0 md:block lg:right-12">
          <div className="notch-tr border border-line bg-ink/75 p-5 text-center backdrop-blur">
            {slide.score !== undefined ? (
              <>
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-fog">Verdict rédac</p>
                <p className="font-display text-5xl font-bold italic leading-none text-punch">
                  {slide.score.toFixed(1)}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-fog">/ 10</p>
              </>
            ) : (
              <>
                <IconTrophy className="mx-auto h-7 w-7 text-gold" />
                <p className="mt-2 text-[9px] font-bold uppercase tracking-[0.3em] text-fog">Dossier</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold">Sur place</p>
              </>
            )}
          </div>
        </div>

        {/* contenu */}
        <div className="absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col justify-end px-4 pb-16 sm:px-6 md:pb-20">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <CategoryTag cat={slide.category} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-fog">
                {slide.category === "tests" ? "Le test de la semaine" : "À la une"}
              </span>
            </div>
            <h1 className="min-h-[118px] font-display text-[34px] font-bold uppercase leading-[1.02] tracking-wide sm:text-5xl md:min-h-[150px] md:text-[56px] lg:text-[62px]">
              {title}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-fog sm:text-base md:text-lg line-clamp-2">
              {slide.excerpt}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigate(routeFor(slide))}
                className="btn-cut group inline-flex items-center gap-2.5 bg-punch px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.18em] text-paper transition-all hover:bg-[#ff1f57] hover:shadow-[0_0_36px_-6px_rgba(255,51,102,0.7)] active:translate-y-0.5"
              >
                {slide.category === "tests" ? "Lire le test complet" : "Lire l'article"}
                <IconArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button
                onClick={() => navigate({ page: "category", cat: slide.category })}
                className="border border-line bg-ink/50 px-6 py-3.5 font-display text-sm font-medium uppercase tracking-[0.18em] text-paper/85 backdrop-blur transition-colors hover:border-paper/50 hover:text-paper"
              >
                Toute la rubrique
              </button>
            </div>
            <Meta a={slide} className="mt-6 max-w-md" />
          </div>
        </div>

        {/* contrôles */}
        <div className="absolute bottom-6 left-4 z-20 flex items-center gap-3 sm:left-6">
          <div className="flex items-center gap-1.5">
            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => goSlide(i)}
                aria-label={`Diapositive ${i + 1}`}
                className="group relative h-4 w-11"
              >
                <span className="absolute left-0 top-1/2 h-[3px] w-full -translate-y-1/2 bg-line transition-colors group-hover:bg-fog" />
                {i === index && (
                  <span className="absolute left-0 top-1/2 h-[3px] w-full -translate-y-1/2 overflow-hidden">
                    <span
                      key={`${index}-${paused ? "p" : "r"}`}
                      className={`block h-full bg-punch ${reduced || paused ? "w-full" : "prog-bar"}`}
                    />
                  </span>
                )}
              </button>
            ))}
          </div>
          <span className="font-display text-xs font-medium italic tracking-[0.25em] text-fog">
            0{index + 1} / 0{slides.length}
          </span>
        </div>
        <div className="absolute bottom-5 right-4 z-20 flex gap-2 sm:right-6">
          <button
            onClick={() => goSlide(index - 1)}
            aria-label="Diapositive précédente"
            className="grid h-11 w-11 place-items-center border border-line bg-ink/60 text-paper/80 backdrop-blur transition-all hover:border-punch hover:text-punch"
          >
            <IconChevronL />
          </button>
          <button
            onClick={() => goSlide(index + 1)}
            aria-label="Diapositive suivante"
            className="grid h-11 w-11 place-items-center border border-line bg-ink/60 text-paper/80 backdrop-blur transition-all hover:border-punch hover:text-punch"
          >
            <IconChevronR />
          </button>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-base to-transparent" />
      </div>
    </section>
  );
}
