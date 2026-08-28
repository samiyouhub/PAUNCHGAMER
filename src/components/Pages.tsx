import { useState, type FormEvent } from "react";
import { ARTICLES, CATS, CAT_ORDER, TEAM, byCat, type Article, type Category, type Route } from "../data/content";
import { useI18n } from "../i18n";
import { Reveal } from "./motion";
import { ArticleCard, Newsletter, SectionHead } from "./Cards";
import { IconArrowUpRight, IconBolt, IconShield, IconTarget, IconUsers, IconWrench } from "./icons";
import { SocialX, SocialYT, SocialTwitch } from "./icons";

/* ================= CATEGORY ================= */
export function CategoryPage({ cat, navigate }: { cat: Category; navigate: (r: Route) => void }) {
  const { t } = useI18n();
  const info = CATS[cat];
  const articles = byCat(cat);
  const pillar = articles.find((a) => a.pillar);
  const rest = articles.filter((a) => a.id !== pillar?.id);

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <header className="relative overflow-hidden border border-line/70 bg-panel/40">
        <div className="stripe-red absolute inset-0 opacity-30" style={{ opacity: 0.12 }} />
        <div className="relative p-8 sm:p-12">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em]" style={{ color: info.color }}>
            <span className="inline-block h-[3px] w-8" style={{ backgroundColor: info.color }} />
            Category · {articles.length} {t("articlesLabel")}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold italic uppercase leading-tight tracking-wide text-paper sm:text-5xl">
            {info.seoTitle}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-fog">{info.seoDescription}</p>
        </div>
        <div className="h-1" style={{ backgroundColor: info.color }} />
      </header>

      {pillar && (
        <section className="mt-10">
          <Reveal>
            <button
              onClick={() => navigate({ page: "article", id: pillar.id })}
              className="group relative block w-full overflow-hidden border border-line text-left"
            >
              <img src={pillar.image} alt={pillar.imageAlt} className="aspect-[21/8] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
              <div className="absolute bottom-0 left-0 p-7 sm:p-9">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="clip-tag px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.18em]" style={{ backgroundColor: info.color, color: "#0D0F17" }}>
                    {t(`nav_${cat}`)}
                  </span>
                  <span className="clip-tag border border-gold/70 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                    ◆ {t("pillar")}
                  </span>
                </div>
                <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold uppercase leading-tight tracking-wide text-paper transition-colors group-hover:text-punch sm:text-4xl">
                  {pillar.title}
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-paper/75">{pillar.excerpt}</p>
              </div>
            </button>
          </Reveal>
        </section>
      )}

      <section className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((a, i) => (
          <Reveal key={a.id} delay={(i % 3) * 90}>
            <ArticleCard article={a} navigate={navigate} />
          </Reveal>
        ))}
      </section>

      <div className="mt-16">
        <Newsletter />
      </div>
    </main>
  );
}

/* ================= ABOUT ================= */
export function AboutPage({ navigate }: { navigate: (r: Route) => void }) {
  const { t } = useI18n();
  const method = [
    { Icon: IconShield, tt: t("method1t"), xx: t("method1x"), c: "#FF3366" },
    { Icon: IconTarget, tt: t("method2t"), xx: t("method2x"), c: "#00D2FF" },
    { Icon: IconWrench, tt: t("method3t"), xx: t("method3x"), c: "#FFC145" },
    { Icon: IconBolt, tt: t("method4t"), xx: t("method4x"), c: "#3DDC97" },
  ];

  const intentColor: Record<string, string> = { Informational: "#00D2FF", Commercial: "#FF3366", Transactional: "#FFC145" };
  const statusColor: Record<string, string> = { Published: "#3DDC97", "In progress": "#FFC145", Planned: "#9AA3B8" };

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      {/* mission */}
      <header className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal variant="left">
          <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-punch">
            <span className="inline-block h-[3px] w-8 bg-punch" />
            {t("missionKicker")}
          </p>
          <h1 className="font-display text-5xl font-bold italic uppercase leading-[1.02] tracking-wide text-paper sm:text-6xl">
            {t("missionTitle")}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-fog">{t("missionText")}</p>
          <button
            onClick={() => navigate({ page: "contact" })}
            className="btn-cut mt-7 inline-flex items-center gap-3 bg-punch px-7 py-3.5 font-display text-sm font-bold uppercase tracking-[0.2em] text-paper transition-all hover:brightness-110"
          >
            {t("contactTitle")}
            <IconArrowUpRight className="h-4 w-4" />
          </button>
        </Reveal>
        <Reveal variant="right" delay={120}>
          <div className="grid grid-cols-2 gap-4">
            {method.map((m) => (
              <div key={m.tt} className="notch-tr border border-line/70 bg-panel/50 p-6 transition-all hover:-translate-y-1 hover:border-line">
                <m.Icon className="h-6 w-6" />
                <p className="mt-3 font-display text-base font-bold uppercase tracking-wide" style={{ color: m.c }}>{m.tt}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-fog">{m.xx}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </header>

      {/* editorial plan */}
      <section className="mt-20">
        <Reveal>
          <SectionHead kicker={t("quickWins")} title={t("editorialPlan")} accent="#00D2FF" />
        </Reveal>
        <Reveal delay={100}>
          <p className="-mt-4 mb-6 max-w-3xl text-sm leading-relaxed text-fog">{t("editorialPlanNote")} <span className="text-neon">{t("quickWinsNote")}</span></p>
        </Reveal>
        <div className="overflow-x-auto border border-line/70">
          <table className="w-full min-w-[860px] text-sm">
            <thead>
              <tr className="bg-panel text-left">
                {["#", "Article", t("keyword"), t("intent"), t("volume"), t("kd"), t("cpc"), t("priority"), t("status")].map((h) => (
                  <th key={h} className="whitespace-nowrap px-4 py-3 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-fog">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line/50">
              {ARTICLES.map((a, i) => (
                <tr key={a.id} className="transition-colors hover:bg-panel/50">
                  <td className="px-4 py-3 font-display text-xs font-bold text-fog">{String(i + 1).padStart(2, "0")}</td>
                  <td className="max-w-[300px] px-4 py-3">
                    <button onClick={() => navigate({ page: "article", id: a.id })} className="text-left font-display text-[13px] font-semibold uppercase leading-snug tracking-wide text-paper transition-colors hover:text-punch line-clamp-2">
                      {a.title}
                    </button>
                    <span className="mt-0.5 block text-[10px] uppercase tracking-[0.18em]" style={{ color: CATS[a.category].color }}>
                      {t(`nav_${a.category}`)} · /{a.category}/{a.slug}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-neon">{a.seo.focusKw}</td>
                  <td className="px-4 py-3">
                    <span className="clip-tag inline-block px-2 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider" style={{ backgroundColor: intentColor[a.seo.intent], color: "#0D0F17" }}>
                      {a.seo.intent}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-paper">{a.seo.volume.toLocaleString("en-US")}/mo</td>
                  <td className="px-4 py-3 text-paper">{a.seo.kd}</td>
                  <td className="px-4 py-3 text-paper">${a.seo.cpc.toFixed(2)}</td>
                  <td className="px-4 py-3">
                    <span className="flex gap-1">
                      {[1, 2, 3].map((p) => (
                        <span key={p} className={`h-2.5 w-2.5 rotate-45 ${a.seo.priority >= p ? "bg-punch" : "bg-line"}`} />
                      ))}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider" style={{ color: statusColor[a.seo.status] }}>
                      <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: statusColor[a.seo.status] }} />
                      {a.seo.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* team */}
      <section className="mt-20">
        <Reveal>
          <SectionHead kicker="E-E-A-T" title={t("teamTitle")} accent="#FFC145" />
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.id} delay={i * 90}>
              <div className="group flex h-full flex-col border border-line/70 bg-panel/50 p-6 transition-all hover:-translate-y-1 hover:border-line">
                <span className="grid h-14 w-14 place-items-center rounded-full font-display text-lg font-bold text-ink transition-transform duration-300 group-hover:scale-110" style={{ backgroundColor: m.color }}>
                  {m.initials}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-wide text-paper">{m.name}</h3>
                <p className="text-[11px] uppercase tracking-[0.2em]" style={{ color: m.color }}>{m.role}</p>
                <p className="mt-3 flex-1 text-[13px] leading-relaxed text-fog">{m.bio}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {m.favs.map((f) => (
                    <span key={f} className="border border-line/70 bg-ink/50 px-2 py-0.5 text-[10px] uppercase tracking-wider text-fog">
                      {f}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex gap-2 border-t border-line/60 pt-4">
                  <a href={m.x} target="_blank" rel="noreferrer noopener" aria-label={`${m.name} on X`} className="text-fog transition-colors hover:text-punch"><SocialX /></a>
                  {m.yt && <a href={m.yt} target="_blank" rel="noreferrer noopener" aria-label={`${m.name} on YouTube`} className="text-fog transition-colors hover:text-punch"><SocialYT /></a>}
                  {"twitch" in m && m.twitch && <a href={m.twitch} target="_blank" rel="noreferrer noopener" aria-label={`${m.name} on Twitch`} className="text-fog transition-colors hover:text-punch"><SocialTwitch /></a>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="mt-16">
        <Newsletter />
      </div>
    </main>
  );
}

/* ================= CONTACT ================= */
export function ContactPage() {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: "", email: "", subject: "", msg: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "A valid email is required.";
    if (form.subject.trim().length < 3) errs.subject = "A subject is required.";
    if (form.msg.trim().length < 20) errs.msg = "Give us at least 20 characters of detail.";
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSent(true);
  };

  const field = "notch-tr w-full border bg-ink/60 px-4 py-3 text-sm text-paper placeholder:text-fog/60 focus:outline-none";

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[1fr_420px]">
        <div>
          <Reveal>
            <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-punch">
              <span className="inline-block h-[3px] w-8 bg-punch" />
              Newsroom
            </p>
            <h1 className="font-display text-5xl font-bold italic uppercase tracking-wide text-paper">{t("contactTitle")}</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-fog">{t("contactLead")}</p>
          </Reveal>

          <Reveal delay={120}>
            {sent ? (
              <div className="notch-tr mt-8 border border-mint/50 bg-mint/10 p-8">
                <p className="font-display text-2xl font-bold uppercase tracking-wide text-mint">✓ {t("sentTitle")}</p>
                <p className="mt-2 text-sm leading-relaxed text-paper/85">{t("sentText")}</p>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-8 max-w-xl space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t("fName")} aria-label={t("fName")} className={`${field} ${errors.name ? "border-punch" : "border-line"}`} />
                    {errors.name && <p className="mt-1 text-xs text-punch">{errors.name}</p>}
                  </div>
                  <div>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder={t("fEmail")} aria-label={t("fEmail")} className={`${field} ${errors.email ? "border-punch" : "border-line"}`} />
                    {errors.email && <p className="mt-1 text-xs text-punch">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder={t("fSubject")} aria-label={t("fSubject")} className={`${field} ${errors.subject ? "border-punch" : "border-line"}`} />
                  {errors.subject && <p className="mt-1 text-xs text-punch">{errors.subject}</p>}
                </div>
                <div>
                  <textarea rows={6} value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} placeholder={t("fMsg")} aria-label={t("fMsg")} className={`${field} resize-y ${errors.msg ? "border-punch" : "border-line"}`} />
                  {errors.msg && <p className="mt-1 text-xs text-punch">{errors.msg}</p>}
                </div>
                <button type="submit" className="btn-cut bg-punch px-8 py-3.5 font-display text-sm font-bold uppercase tracking-[0.2em] text-paper transition-all hover:brightness-110">
                  {t("send")}
                </button>
              </form>
            )}
          </Reveal>
        </div>

        <Reveal variant="right" delay={150}>
          <aside className="space-y-5">
            <div className="notch-tr border border-line/70 bg-panel/50 p-6">
              <p className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.2em] text-punch">
                <IconUsers className="h-4 w-4" /> Newsroom desk
              </p>
              <ul className="mt-3 space-y-2 text-sm text-fog">
                <li>Tips & leaks — <a href="mailto:tips@punchgamer.gg" className="text-paper transition-colors hover:text-punch">tips@punchgamer.gg</a></li>
                <li>Corrections — <a href="mailto:corrections@punchgamer.gg" className="text-paper transition-colors hover:text-punch">corrections@punchgamer.gg</a></li>
                <li>Press — <a href="mailto:press@punchgamer.gg" className="text-paper transition-colors hover:text-punch">press@punchgamer.gg</a></li>
                <li>Partnerships — <a href="mailto:partners@punchgamer.gg" className="text-paper transition-colors hover:text-punch">partners@punchgamer.gg</a></li>
              </ul>
            </div>
            <div className="stripe-blue border border-neon/30 bg-ink/60 p-6">
              <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-neon">Embargo protocol</p>
              <p className="mt-2 text-[13px] leading-relaxed text-fog">
                Under embargo? Put “EMBARGO + date” in the subject line. Embargoed material is handled by the editor-in-chief only and never forwarded.
              </p>
            </div>
          </aside>
        </Reveal>
      </div>
    </main>
  );
}

/* ================= LEGAL & PRIVACY ================= */
function LegalShell({ title, kicker, children }: { title: string; kicker: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-punch">
        <span className="inline-block h-[3px] w-8 bg-punch" />
        {kicker}
      </p>
      <h1 className="font-display text-4xl font-bold italic uppercase tracking-wide text-paper sm:text-5xl">{title}</h1>
      <div className="mt-8 space-y-8">{children}</div>
    </main>
  );
}

function LawBlock({ n, h, children }: { n: string; h: string; children: React.ReactNode }) {
  return (
    <section className="border border-line/70 bg-panel/40 p-6 sm:p-8">
      <h2 className="flex items-baseline gap-3 font-display text-xl font-bold uppercase tracking-wide text-paper">
        <span className="font-display text-sm font-bold text-punch">{n}</span> {h}
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-fog">{children}</div>
    </section>
  );
}

export function LegalPage() {
  const { t } = useI18n();
  return (
    <LegalShell title={t("legalTitle")} kicker="PunchGamer · 2026">
      <LawBlock n="01" h="Publisher">
        <p>PunchGamer is published by Punch Media SAS, share capital €10,000, registered in Paris (RCS 923 456 789). Registered office: 14 rue du Pixel, 75011 Paris, France. Publication director: Alex Moreau.</p>
      </LawBlock>
      <LawBlock n="02" h="Hosting">
        <p>Site hosted by OVHcloud, 2 rue Kellermann, 59100 Roubaix, France. The demo build you are viewing is served statically; no user account system is required to read any content.</p>
      </LawBlock>
      <LawBlock n="03" h="Intellectual property">
        <p>All original text, photography and annotated screenshots are © Punch Media SAS. Game artwork remains the property of its respective publishers and is shown for review purposes. Reproduction requires written permission.</p>
      </LawBlock>
      <LawBlock n="04" h="Affiliate disclosure">
        <p>Some outbound links (notably hardware price checks) are affiliate links carrying the <code className="text-neon">rel="nofollow sponsored"</code> attribute per Google's guidelines. Purchasing through them may earn PunchGamer a commission at no extra cost to you. Affiliate revenue never influences scores — the published test protocol is the only input to a review.</p>
      </LawBlock>
      <LawBlock n="05" h="Liability & contact">
        <p>Content is provided “as is” for information purposes. For any legal matter: <a href="mailto:legal@punchgamer.gg" className="text-paper hover:text-punch">legal@punchgamer.gg</a>.</p>
      </LawBlock>
    </LegalShell>
  );
}

export function PrivacyPage() {
  const { t } = useI18n();
  return (
    <LegalShell title={t("privacyTitle")} kicker="GDPR · Cookies · Analytics">
      <LawBlock n="01" h="What we collect">
        <p>PunchGamer is readable with zero account and zero mandatory tracking. We collect only: anonymized analytics events (page views, scroll depth), your interface language preference (stored in localStorage as <code className="text-neon">pg-lang</code>), and data you voluntarily send via the contact form.</p>
      </LawBlock>
      <LawBlock n="02" h="Cookies">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] border border-line/60 text-sm">
            <thead>
              <tr className="bg-panel text-left">
                {["Cookie", "Purpose", "Lifetime"].map((h) => (
                  <th key={h} className="px-4 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-fog">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line/50">
              <tr><td className="px-4 py-2.5 text-paper">pg-lang</td><td className="px-4 py-2.5">Remembers EN/FR/ES/JP choice</td><td className="px-4 py-2.5">12 months</td></tr>
              <tr><td className="px-4 py-2.5 text-paper">_ga (Google Analytics 4)</td><td className="px-4 py-2.5">Anonymized audience measurement</td><td className="px-4 py-2.5">13 months</td></tr>
              <tr><td className="px-4 py-2.5 text-paper">eu-consent</td><td className="px-4 py-2.5">Stores your cookie banner choice</td><td className="px-4 py-2.5">6 months</td></tr>
            </tbody>
          </table>
        </div>
        <p>Analytics cookies are only set after explicit consent (opt-in banner). You can withdraw consent at any time via the cookie icon in the footer.</p>
      </LawBlock>
      <LawBlock n="03" h="Your rights (GDPR)">
        <p>You have rights of access, rectification, erasure, portability and objection over any personal data you sent us. Exercise them by emailing <a href="mailto:dpo@punchgamer.gg" className="text-paper hover:text-punch">dpo@punchgamer.gg</a> — we answer within 30 days. You may also lodge a complaint with the CNIL.</p>
      </LawBlock>
      <LawBlock n="04" h="Retention & changes">
        <p>Contact-form messages are deleted 24 months after the last exchange. This policy may evolve; material changes are announced in The Punch Report newsletter 14 days before taking effect.</p>
      </LawBlock>
    </LegalShell>
  );
}
