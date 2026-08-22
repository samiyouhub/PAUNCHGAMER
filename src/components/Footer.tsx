import { ARTICLES, CATS, routeFor, type Category, type Route } from "../data/content";
import { Logo, SocialDiscord, SocialTwitch, SocialX, SocialYT } from "./icons";

const CAT_ORDER: Category[] = ["news", "tests", "tech", "guides", "esport"];

export function Footer({ navigate }: { navigate: (r: Route) => void }) {
  const mostRead = ["gta6", "rtx5080", "minecraft-castle", "worlds"].map(
    (id) => ARTICLES.find((a) => a.id === id)!
  );

  return (
    <footer className="relative border-t border-line bg-ink/70">
      <div className="stripe-red pointer-events-none absolute inset-x-0 top-0 h-1" />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* marque */}
          <div>
            <button onClick={() => navigate({ page: "home" })} className="group flex items-center gap-3">
              <Logo className="h-10 w-10 transition-transform duration-300 group-hover:-rotate-6" />
              <span className="font-display text-2xl font-bold italic tracking-wide">
                PUNCH<span className="text-punch">GAMER</span>
              </span>
            </button>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fog">
              Tests sans complaisance, bancs d'essai au protocole publié et guides forgés manette en main. Indépendant
              depuis le premier jour.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { Icon: SocialX, href: "https://x.com/punchgamer", label: "PunchGamer sur X" },
                { Icon: SocialYT, href: "https://youtube.com/@punchgamer", label: "PunchGamer sur YouTube" },
                { Icon: SocialTwitch, href: "https://twitch.tv/punchgamer", label: "PunchGamer sur Twitch" },
                { Icon: SocialDiscord, href: "https://discord.gg/punchgamer", label: "Discord PunchGamer" },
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

          {/* rubriques */}
          <nav aria-label="Rubriques">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-paper">Rubriques</p>
            <ul className="mt-4 space-y-2.5">
              {CAT_ORDER.map((c) => (
                <li key={c}>
                  <button
                    onClick={() => navigate({ page: "category", cat: c })}
                    className="group flex items-center gap-2.5 text-sm text-fog transition-colors hover:text-paper"
                  >
                    <span className="inline-block h-1.5 w-1.5 rotate-45 transition-colors group-hover:bg-punch" style={{ backgroundColor: CATS[c].color }} />
                    {CATS[c].label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* la rédac */}
          <nav aria-label="La rédaction">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-paper">La rédac</p>
            <ul className="mt-4 space-y-2.5 text-sm text-fog">
              <li>
                <button onClick={() => navigate({ page: "about" })} className="transition-colors hover:text-paper">
                  L'équipe & notre charte
                </button>
              </li>
              <li>
                <button onClick={() => navigate({ page: "review", id: "gta6" })} className="transition-colors hover:text-paper">
                  Comment nous testons
                </button>
              </li>
              <li>
                <button onClick={() => navigate({ page: "guide" })} className="transition-colors hover:text-paper">
                  Le guide du moment
                </button>
              </li>
              <li>
                <a href="mailto:redaction@punchgamer.fr" className="transition-colors hover:text-paper">
                  Écrire à la rédaction
                </a>
              </li>
              <li>
                <a href="mailto:presse@punchgamer.fr" className="transition-colors hover:text-paper">
                  Espace presse
                </a>
              </li>
            </ul>
          </nav>

          {/* les plus lus */}
          <nav aria-label="Articles les plus lus">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-paper">Les plus lus</p>
            <ul className="mt-4 space-y-3.5">
              {mostRead.map((a) => (
                <li key={a.id}>
                  <button
                    onClick={() => navigate(routeFor(a))}
                    className="group text-left font-display text-[13px] font-medium uppercase leading-snug tracking-wide text-fog transition-colors hover:text-punch line-clamp-2"
                  >
                    <span
                      className="mr-2 inline-block h-1.5 w-1.5 rotate-45 align-middle"
                      style={{ backgroundColor: CATS[a.category].color }}
                    />
                    {a.title}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* barre basse */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[11px] uppercase tracking-[0.18em] text-fog">
          <p>© 2026 PunchGamer — indépendant depuis le premier jour</p>
          <div className="flex gap-5">
            <a href="mailto:legal@punchgamer.fr" className="transition-colors hover:text-paper">
              Mentions légales
            </a>
            <a href="mailto:legal@punchgamer.fr" className="transition-colors hover:text-paper">
              Confidentialité
            </a>
            <a href="mailto:ads@punchgamer.fr" className="transition-colors hover:text-paper">
              Publicité (transparency first)
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
