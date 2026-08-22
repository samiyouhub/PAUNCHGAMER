import { METHOD, STATS, TEAM, type Route } from "../data/content";
import { Reveal, useCountUp, useInView } from "./motion";
import { Avatar } from "./ReviewPage";
import { IconShield, IconTarget, IconUsers, SocialDiscord, SocialTwitch, SocialX, SocialYT } from "./icons";
import type { Ref } from "react";

export function AboutPage({ navigate }: { navigate: (r: Route) => void }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
      {/* manifeste */}
      <Reveal>
        <header className="max-w-4xl">
          <p className="mb-3 flex items-center gap-3">
            <span className="h-[3px] w-9 -skew-x-[24deg] bg-punch" />
            <span className="text-[11px] font-bold uppercase tracking-[0.32em] text-punch">Qui sommes-nous</span>
          </p>
          <h1 className="font-display text-4xl font-bold uppercase leading-[1.02] tracking-wide sm:text-5xl md:text-[3.6rem]">
            L'équipe derrière <span className="text-punch">PunchGamer</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-paper/85">
            PunchGamer est né d'un ras-le-bol : des tests écrits en quatre heures, des notes négociées en coulisse et
            des guides copiés-collés sans avoir lancé le jeu. Ici, chaque verdict sort d'au moins{" "}
            <span className="font-semibold text-paper">40 heures de jeu</span>, chaque banc d'essai d'un protocole
            publié, chaque guide d'un monde vierge terminé par nos soins.
          </p>
          <p className="mt-4 leading-relaxed text-fog">
            Quatre rédacteurs, un labo de 26 machines, zéro régie publicitaire sur les notes. Nos revenus viennent de
            l'abonnement communautaire et de liens d'achat clairement identifiés — jamais des éditeurs que nous notons.
          </p>
        </header>
      </Reveal>

      {/* stats */}
      <Reveal className="mt-12" delay={100}>
        <div className="grid grid-cols-2 divide-line border border-line bg-panel md:grid-cols-4 md:divide-x">
          {STATS.map((s) => (
            <StatItem key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </Reveal>

      {/* méthode */}
      <section className="mt-20">
        <Reveal>
          <h2 className="mb-9 font-display text-3xl font-semibold uppercase tracking-wide md:text-[2.6rem]">
            Notre méthode, <span className="text-neon">noir sur blanc</span>
          </h2>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {METHOD.map((m, i) => (
            <Reveal key={m.n} delay={i * 110}>
              <div className="notch-tr group h-full border border-line bg-panel p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-neon/50">
                <p className="hollow-num font-display text-5xl font-bold italic" style={{ WebkitTextStroke: "1.5px #00D2FF" }}>
                  {m.n}
                </p>
                <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-wide">{m.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-fog">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* équipe */}
      <section className="mt-20">
        <Reveal>
          <h2 className="mb-9 font-display text-3xl font-semibold uppercase tracking-wide md:text-[2.6rem]">
            Quatre plumes, <span className="text-punch">une arène</span>
          </h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 100}>
              <article className="notch-tr group flex h-full flex-col border border-line bg-panel p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_44px_-20px_rgba(0,0,0,0.8)]" style={{ borderColor: undefined }}>
                <div className="flex items-center gap-4">
                  <Avatar name={m.name} color={m.color} size="lg" />
                  <div>
                    <h3 className="font-display text-lg font-semibold uppercase leading-tight tracking-wide">{m.name}</h3>
                    <p className="font-display text-xs italic tracking-wider" style={{ color: m.color }}>
                      « {m.handle} »
                    </p>
                  </div>
                </div>
                <p
                  className="clip-tag mt-4 inline-block self-start px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.2em]"
                  style={{ backgroundColor: m.color, color: "#0D0F17" }}
                >
                  {m.role}
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-fog">{m.bio}</p>
                <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.25em] text-fog">Jeux de prédilection</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {m.games.map((g) => (
                    <span key={g} className="border border-line bg-ink/60 px-2 py-1 text-[11px] text-paper/80">
                      {g}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex gap-2 border-t border-line pt-4">
                  {[
                    { Icon: SocialX, href: "https://x.com/punchgamer", label: `X de ${m.name}` },
                    { Icon: SocialYT, href: "https://youtube.com/@punchgamer", label: `YouTube de ${m.name}` },
                    { Icon: SocialTwitch, href: "https://twitch.tv/punchgamer", label: `Twitch de ${m.name}` },
                    { Icon: SocialDiscord, href: "https://discord.gg/punchgamer", label: "Discord PunchGamer" },
                  ].map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={label}
                      className="grid h-9 w-9 place-items-center border border-line text-fog transition-all hover:-translate-y-0.5 hover:border-punch hover:text-punch"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* éthique */}
      <section className="mt-20">
        <Reveal variant="scale">
          <div className="notch-tr stripe-blue relative border border-line bg-panel p-8 md:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
              <div>
                <h2 className="font-display text-3xl font-semibold uppercase tracking-wide md:text-4xl">
                  Nos trois <span className="text-neon">lignes rouges</span>
                </h2>
                <ul className="mt-7 space-y-6">
                  {[
                    {
                      Icon: IconShield,
                      t: "Zéro note sponsorisée",
                      d: "Aucun éditeur ne connaît nos notes avant publication. Les clés presse sont signalées, jamais décisives.",
                    },
                    {
                      Icon: IconTarget,
                      t: "Testé, pas regardé",
                      d: "40 heures minimum, campagne terminée, config publiée. Un test sans manette en main n'existe pas chez nous.",
                    },
                    {
                      Icon: IconUsers,
                      t: "Indépendance capitalistique",
                      d: "Aucun groupe média ni éditeur au capital. La rédaction répond à ses lecteurs, point final.",
                    },
                  ].map(({ Icon, t, d }) => (
                    <li key={t} className="flex gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center border border-neon/40 bg-ink text-neon">
                        <Icon />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold uppercase tracking-wide">{t}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-fog">{d}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-center border-line lg:border-l lg:pl-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-fog">Une question, un tuyau, un droit de réponse ?</p>
                <p className="mt-3 font-display text-2xl font-semibold uppercase tracking-wide">
                  La porte du labo est <span className="text-punch">ouverte</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-fog">
                  Nous répondons à chaque mail lecteur sous 48 h — oui, même pour contester une note. Surtout pour
                  contester une note.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="mailto:redaction@punchgamer.fr"
                    className="btn-cut bg-punch px-6 py-3 font-display text-[13px] font-semibold uppercase tracking-[0.18em] text-paper transition-all hover:bg-[#ff1f57] active:translate-y-0.5"
                  >
                    redaction@punchgamer.fr
                  </a>
                  <button
                    onClick={() => navigate({ page: "home" })}
                    className="border border-line px-6 py-3 font-display text-[13px] font-medium uppercase tracking-[0.18em] text-paper/85 transition-colors hover:border-paper/50"
                  >
                    Retour à l'accueil
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const n = useCountUp(value, inView);
  return (
    <div ref={ref as Ref<HTMLDivElement>} className="p-6 text-center md:p-8">
      <p className="font-display text-4xl font-bold italic leading-none text-paper md:text-5xl">
        {n.toLocaleString("fr-FR")}
        <span className="text-punch">{suffix}</span>
      </p>
      <p className="mt-2.5 text-[11px] uppercase leading-relaxed tracking-[0.14em] text-fog">{label}</p>
    </div>
  );
}
