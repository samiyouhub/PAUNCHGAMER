import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Article } from "./data/content";

export type Lang = "en" | "fr" | "es" | "ja";
export const LANGS: { code: Lang; label: string; native: string }[] = [
  { code: "en", label: "EN", native: "English" },
  { code: "fr", label: "FR", native: "Français" },
  { code: "es", label: "ES", native: "Español" },
  { code: "ja", label: "JP", native: "日本語" },
];

/* ---------------- UI dictionary ---------------- */
type Dict = Record<string, string>;

const en: Dict = {
  nav_news: "News", nav_games: "Games", nav_hardware: "Hardware", nav_guides: "Guides", nav_reviews: "Reviews", nav_about: "About",
  search_ph: "Search articles…", live: "LIVE", hot: "HOT", trending: "Trending now", latestNews: "Latest news", viewAll: "View all",
  freshReviews: "Fresh reviews", hardwareLab: "The Hardware Lab", guidesHub: "Guides & tutorials", browseCats: "Browse by category",
  readMore: "Read article", minRead: "min read", by: "By", pros: "Pros", cons: "Cons", verdict: "The verdict", punchScore: "Punch Score",
  howTested: "How we tested", testConfig: "Test bench configuration", onThisPage: "On this page", checkPrice: "Check price",
  affNote: "Affiliate link", disclosureTitle: "Affiliate disclosure",
  disclosureText: "Some links in this article are affiliate links (rel=\"sponsored\"). If you buy through them we may earn a commission, at no extra cost to you. It never influences our scores — the test protocol above is the only thing that does.",
  related: "Keep reading", backTop: "Top", nlTitle: "The Punch Report", nlText: "One sharp email every Friday: the week's scores, one honest hardware take, zero sponsored fluff.",
  email_ph: "you@player.gg", subscribe: "Subscribe", subscribed: "You're in — see you Friday.", langNote: "Full articles are written in English — the interface is shown in",
  home: "Home", pillar: "Pillar article", writtenBy: "Written by", updatedOn: "Updated", keyword: "Focus keyword", intent: "Intent",
  volume: "Volume", kd: "KD", cpc: "CPC", priority: "Priority", status: "Status", editorialPlan: "Editorial plan",
  editorialPlanNote: "Every article we publish maps to a keyword with a documented intent, volume and difficulty. This is the live plan — the same table our editors work from.",
  teamTitle: "The team behind PunchGamer", methodTitle: "How we work", contactTitle: "Contact the newsroom",
  contactLead: "Tips, corrections, press or partnership — a human reads every message. Response within 48h.",
  fName: "Your name", fEmail: "Email", fSubject: "Subject", fMsg: "Message", send: "Send message", sentTitle: "Message sent",
  sentText: "Thanks — we'll get back to you within 48 hours. For urgent news tips, add “EMBARGO” to the subject.",
  legalTitle: "Legal notice", privacyTitle: "Privacy policy", articlesLabel: "articles",
  missionKicker: "Independent since day one", missionTitle: "Scores you can audit",
  missionText: "PunchGamer exists because review scores became marketing. Ours ship with the full test protocol, the exact hardware we used and the raw benchmark data. If you can't reproduce our numbers, we failed.",
  method1t: "Buy or borrow, never accept", method1x: "No review units under embargo pressure. Retail copies whenever possible.",
  method2t: "Publish the protocol", method2x: "Hours played, settings, platform — listed on every single review.",
  method3t: "Benchmark everything", method3x: "Hardware numbers come from our open test bench, never press decks.",
  method4t: "Correct in public", method4x: "Mistakes get a visible correction note, not a silent edit.",
  statGames: "games tested", statBench: "benchmark runs", statTeam: "editors, zero ads in reviews", statCom: "community members",
  ctaAbout: "Meet the editors", footerTag: "Independent gaming media: audited reviews, honest hardware, guides forged controller in hand.",
  quickWins: "Quick wins first", quickWinsNote: "We rank coverage by opportunity: medium volume, low difficulty keywords go first.",
};

const fr: Dict = {
  nav_news: "Actus", nav_games: "Jeux", nav_hardware: "Hardware", nav_guides: "Guides", nav_reviews: "Tests", nav_about: "À propos",
  search_ph: "Rechercher un article…", live: "DIRECT", hot: "CHAUD", trending: "Tendances", latestNews: "Dernières actus", viewAll: "Tout voir",
  freshReviews: "Tests récents", hardwareLab: "Le Labo Hardware", guidesHub: "Guides & tutoriels", browseCats: "Explorer par rubrique",
  readMore: "Lire l'article", minRead: "min de lecture", by: "Par", pros: "Points forts", cons: "Points faibles", verdict: "Le verdict", punchScore: "Punch Score",
  howTested: "Comment nous avons testé", testConfig: "Configuration du banc de test", onThisPage: "Sommaire", checkPrice: "Voir le prix",
  affNote: "Lien affilié", disclosureTitle: "Transparence affiliation",
  disclosureText: "Certains liens de cet article sont affiliés (rel=\"sponsored\"). Si vous achetez via ces liens, nous touchons une commission, sans surcoût pour vous. Cela n'influence jamais nos notes — seul le protocole de test ci-dessus fait foi.",
  related: "À lire ensuite", backTop: "Haut", nlTitle: "Le Punch Report", nlText: "Un email percutant chaque vendredi : les notes de la semaine, un avis hardware honnête, zéro publi-reportage.",
  email_ph: "vous@joueur.gg", subscribe: "S'abonner", subscribed: "C'est noté — à vendredi.", langNote: "Les articles complets sont rédigés en anglais — l'interface est affichée en",
  home: "Accueil", pillar: "Article pilier", writtenBy: "Écrit par", updatedOn: "Mis à jour", keyword: "Mot-clé cible", intent: "Intention",
  volume: "Volume", kd: "KD", cpc: "CPC", priority: "Priorité", status: "Statut", editorialPlan: "Plan éditorial",
  editorialPlanNote: "Chaque article publié correspond à un mot-clé avec intention, volume et difficulté documentés. Voici le plan en direct — celui que suivent nos rédacteurs.",
  teamTitle: "L'équipe derrière PunchGamer", methodTitle: "Notre méthode", contactTitle: "Contacter la rédaction",
  contactLead: "Infos, corrections, presse ou partenariats — chaque message est lu par un humain. Réponse sous 48h.",
  fName: "Votre nom", fEmail: "Email", fSubject: "Sujet", fMsg: "Message", send: "Envoyer", sentTitle: "Message envoyé",
  sentText: "Merci — réponse sous 48 heures. Pour une info urgente, ajoutez « EMBARGO » dans le sujet.",
  legalTitle: "Mentions légales", privacyTitle: "Politique de confidentialité", articlesLabel: "articles",
  missionKicker: "Indépendant depuis le premier jour", missionTitle: "Des notes que l'on peut auditer",
  missionText: "PunchGamer existe parce que les notes sont devenues du marketing. Les nôtres sont livrées avec le protocole de test complet, le matériel exact utilisé et les données brutes. Si vous ne pouvez pas reproduire nos chiffres, c'est que nous avons échoué.",
  method1t: "Acheter, jamais accepter", method1x: "Pas de versions presse sous embargo. Copies retail dès que possible.",
  method2t: "Publier le protocole", method2x: "Heures de jeu, réglages, plateforme — sur chaque test.",
  method3t: "Tout benchmarker", method3x: "Les chiffres hardware viennent de notre banc ouvert, jamais des dossiers de presse.",
  method4t: "Corriger en public", method4x: "Les erreurs reçoivent un correctif visible, pas une édition silencieuse.",
  statGames: "jeux testés", statBench: "runs de benchmark", statTeam: "rédacteurs, zéro pub dans les tests", statCom: "membres de la communauté",
  ctaAbout: "Rencontrer l'équipe", footerTag: "Média gaming indépendant : des tests auditables, du hardware honnête, des guides forgés manette en main.",
  quickWins: "Quick wins d'abord", quickWinsNote: "Nous priorisons par opportunité : volume moyen et faible difficulté d'abord.",
};

const es: Dict = {
  nav_news: "Noticias", nav_games: "Juegos", nav_hardware: "Hardware", nav_guides: "Guías", nav_reviews: "Análisis", nav_about: "Nosotros",
  search_ph: "Buscar artículos…", live: "EN VIVO", hot: "HOT", trending: "Tendencias", latestNews: "Últimas noticias", viewAll: "Ver todo",
  freshReviews: "Análisis recientes", hardwareLab: "El Laboratorio", guidesHub: "Guías y tutoriales", browseCats: "Explorar por categoría",
  readMore: "Leer artículo", minRead: "min de lectura", by: "Por", pros: "A favor", cons: "En contra", verdict: "El veredicto", punchScore: "Punch Score",
  howTested: "Cómo lo hemos probado", testConfig: "Equipo de pruebas", onThisPage: "En esta página", checkPrice: "Ver precio",
  affNote: "Enlace de afiliado", disclosureTitle: "Transparencia de afiliación",
  disclosureText: "Algunos enlaces de este artículo son de afiliado (rel=\"sponsored\"). Si compras a través de ellos podemos ganar una comisión, sin coste extra para ti. Nunca influye en nuestras notas: solo el protocolo de pruebas lo hace.",
  related: "Sigue leyendo", backTop: "Arriba", nlTitle: "The Punch Report", nlText: "Un email afilado cada viernes: las notas de la semana, una opinión honesta de hardware, cero publi.",
  email_ph: "tu@jugador.gg", subscribe: "Suscribirse", subscribed: "Dentro — nos vemos el viernes.", langNote: "Los artículos completos están en inglés — la interfaz se muestra en",
  home: "Inicio", pillar: "Artículo pilar", writtenBy: "Escrito por", updatedOn: "Actualizado", keyword: "Palabra clave", intent: "Intención",
  volume: "Volumen", kd: "KD", cpc: "CPC", priority: "Prioridad", status: "Estado", editorialPlan: "Plan editorial",
  editorialPlanNote: "Cada artículo publicado corresponde a una palabra clave con intención, volumen y dificultad documentados. Este es el plan en vivo con el que trabaja la redacción.",
  teamTitle: "El equipo detrás de PunchGamer", methodTitle: "Cómo trabajamos", contactTitle: "Contacta con la redacción",
  contactLead: "Pistas, correcciones, prensa o alianzas — un humano lee cada mensaje. Respuesta en 48h.",
  fName: "Tu nombre", fEmail: "Email", fSubject: "Asunto", fMsg: "Mensaje", send: "Enviar mensaje", sentTitle: "Mensaje enviado",
  sentText: "Gracias — respondemos en 48 horas. Para noticias urgentes, añade “EMBARGO” en el asunto.",
  legalTitle: "Aviso legal", privacyTitle: "Política de privacidad", articlesLabel: "artículos",
  missionKicker: "Independientes desde el día uno", missionTitle: "Notas que puedes auditar",
  missionText: "PunchGamer existe porque las notas se volvieron marketing. Las nuestras llegan con el protocolo de pruebas completo, el hardware exacto y los datos brutos. Si no puedes reproducir nuestros números, hemos fallado.",
  method1t: "Comprar, nunca aceptar", method1x: "Sin copias de prensa bajo embargo. Copias retail siempre que sea posible.",
  method2t: "Publicar el protocolo", method2x: "Horas jugadas, ajustes, plataforma — en cada análisis.",
  method3t: "Medirlo todo", method3x: "Los números de hardware salen de nuestro banco abierto, nunca de dossiers de prensa.",
  method4t: "Corregir en público", method4x: "Los errores reciben una corrección visible, no una edición silenciosa.",
  statGames: "juegos probados", statBench: "ejecuciones de benchmark", statTeam: "redactores, cero anuncios en análisis", statCom: "miembros de la comunidad",
  ctaAbout: "Conoce al equipo", footerTag: "Medio gaming independiente: análisis auditables, hardware honesto y guías forjadas mando en mano.",
  quickWins: "Quick wins primero", quickWinsNote: "Priorizamos por oportunidad: volumen medio y dificultad baja primero.",
};

const ja: Dict = {
  nav_news: "ニュース", nav_games: "ゲーム", nav_hardware: "ハードウェア", nav_guides: "攻略", nav_reviews: "レビュー", nav_about: "運営情報",
  search_ph: "記事を検索…", live: "ライブ", hot: "注目", trending: "トレンド", latestNews: "最新ニュース", viewAll: "すべて見る",
  freshReviews: "新着レビュー", hardwareLab: "ハードウェア・ラボ", guidesHub: "ガイド＆チュートリアル", browseCats: "カテゴリから探す",
  readMore: "記事を読む", minRead: "分で読めます", by: "執筆", pros: "長所", cons: "短所", verdict: "総評", punchScore: "パンチスコア",
  howTested: "テスト方法", testConfig: "検証環境の構成", onThisPage: "目次", checkPrice: "価格をチェック",
  affNote: "アフィリエイトリンク", disclosureTitle: "アフィリエイト開示",
  disclosureText: "本記事の一部リンクはアフィリエイトリンク(rel=\"sponsored\")です。購入された場合、追加費用なしで当サイトに報酬が発生することがあります。スコアには一切影響しません。影響するのは上記のテストプロトコルのみです。",
  related: "あわせて読む", backTop: "上へ", nlTitle: "パンチ・レポート", nlText: "毎週金曜の1通：今週のスコア、本音のハードウェア評、宣伝ゼロ。",
  email_ph: "you@player.gg", subscribe: "登録", subscribed: "登録完了 — 金曜日にお会いしましょう。", langNote: "記事本文は英語で執筆されています — 操作画面は",
  home: "ホーム", pillar: "ピラー記事", writtenBy: "執筆", updatedOn: "更新日", keyword: "狙うキーワード", intent: "検索意図",
  volume: "検索数", kd: "KD", cpc: "CPC", priority: "優先度", status: "状態", editorialPlan: "編集計画",
  editorialPlanNote: "公開するすべての記事は、意図・検索数・難易度が明確なキーワードに対応しています。これは編集部が使う計画表そのものです。",
  teamTitle: "PunchGamerを支えるチーム", methodTitle: "私たちの作り方", contactTitle: "編集部へのお問い合わせ",
  contactLead: "情報提供・訂正・取材・提携 — すべて人が読みます。48時間以内に返信します。",
  fName: "お名前", fEmail: "メールアドレス", fSubject: "件名", fMsg: "本文", send: "送信する", sentTitle: "送信しました",
  sentText: "ありがとうございます — 48時間以内にご返信します。緊急のニュース提供は件名に「EMBARGO」とお書きください。",
  legalTitle: "法的通知", privacyTitle: "プライバシーポリシー", articlesLabel: "記事",
  missionKicker: "初日から完全独立", missionTitle: "検証できるスコアを",
  missionText: "レビュースコアがマーケティングになったからこそ、PunchGamerは存在します。私たちは完全なテスト手順・使用機材・生データを公開します。数字を再現できなければ、私たちの負けです。",
  method1t: "買う。受け取らない", method1x: "エンバーゴ付きのレビュアーコピーは原則使用しません。",
  method2t: "手順を公開する", method2x: "プレイ時間・設定・機種を全レビューに記載します。",
  method3t: "すべて計測する", method3x: "数値は公開テストベンチ由来。プレス資料の数値は使いません。",
  method4t: "公開で訂正する", method4x: "ミスはこっそり直さず、見える形で訂正します。",
  statGames: "本の検証タイトル", statBench: "回のベンチマーク", statTeam: "名の編集者・レビュー内に広告なし", statCom: "人のコミュニティ",
  ctaAbout: "編集部を知る", footerTag: "独立系ゲームメディア：検証可能なレビュー、正直なハードウェア、コントローラーを握って作るガイド。",
  quickWins: "クイックウィン優先", quickWinsNote: "機会順に優先化：検索数中程度・難易度低めのキーワードから着手します。",
};

const DICTS: Record<Lang, Dict> = { en, fr, es, ja };

/* ---------------- article title/excerpt translations ---------------- */
type AT = { t: string; x: string };
export const ARTICLE_I18N: Record<string, { fr: AT; es: AT; ja: AT }> = {
  "gta6-review": {
    fr: { t: "Test GTA VI : le chef-d'œuvre de Rockstar valait chaque seconde d'attente", x: "Douze ans après GTA V, Rockstar livre enfin la suite. 90 heures dans Leonida — voici pourquoi c'est notre meilleure note historique." },
    es: { t: "Análisis de GTA VI: la obra maestra de Rockstar valió cada segundo de espera", x: "Doce años después de GTA V, Rockstar entrega la secuela. Pasamos 90 horas en Leonida: por qué es nuestra nota más alta." },
    ja: { t: "GTA VI レビュー：待った甲斐があった、ロックスターの最高傑作", x: "GTA Vから12年。ついに続編が登場。レオニダで90時間プレイした我々が、史上最高点をつけた理由を解説する。" },
  },
  "horizon-pc-review": {
    fr: { t: "Test PC d'Horizon Zero Dawn en 2026 : vaut-il toujours le coup ?", x: "Six ans après son arrivée sur PC et avec la suite disponible, l'aventure d'Aloy mérite-t-elle encore votre temps ? Nouveau test sur matériel 2026." },
    es: { t: "Análisis de Horizon Zero Dawn en PC (2026): ¿sigue valiendo la pena?", x: "Seis años después de su llegada a PC y con la secuela en la calle, ¿merece la pena la primera aventura de Aloy? Re-test en hardware de 2026." },
    ja: { t: "2026年の今、Horizon Zero Dawn PC版はまだ遊ぶ価値があるか？", x: "PC移植から6年、続編も発売された今、アーロイの最初の冒険を2026年の最新機材で再検証した。" },
  },
  "neon-drift-review": {
    fr: { t: "Test Neon Drift 2 : magnifique, rapide — et un peu creux", x: "Le racer synthwave revient avec des circuits sublimes sous la pluie et un drift ultra précis. Alors pourquoi la deuxième semaine sonne-t-elle creux ?" },
    es: { t: "Análisis de Neon Drift 2: precioso, rápido… y algo vacío", x: "El racer synthwave vuelve con circuitos impresionantes bajo la lluvia y un drift adictivo. ¿Por qué la segunda semana se siente vacía?" },
    ja: { t: "Neon Drift 2 レビュー：美麗・高速、しかし中身は少し薄い", x: "シンセウェーブ・レーサーが帰ってきた。雨に濡れるネオンのコースと極上のドリフト。なのに2週目で虚しくなるのはなぜか。" },
  },
  "best-gpus-2026": {
    fr: { t: "Meilleures cartes graphiques 2026 : top 5 sur vrais benchmarks", x: "18 jeux, 4 résolutions, tous les GPU 2026 majeurs. Le classement définitif — et la carte que la plupart des gens devraient vraiment acheter." },
    es: { t: "Mejores tarjetas gráficas de 2026: top 5 con benchmarks reales", x: "18 juegos, 4 resoluciones y todas las GPU importantes de 2026. El ranking definitivo y la tarjeta que deberías comprar de verdad." },
    ja: { t: "2026年ベストグラフィックボード Top5：実測ベンチで比較", x: "18タイトル・4解像度で2026年の主要GPUを総検証。決定版ランキングと、本当に買うべき1枚を発表する。" },
  },
  "rtx-5080-review": {
    fr: { t: "Test RTX 5080 : le juste milieu de la 4K — si vous acceptez le prix", x: "48 heures de benchmarks, thermiques et analyse de frametimes. La première carte Blackwell vraiment sensée — avec un gros bémol." },
    es: { t: "Análisis RTX 5080: el punto dulce del 4K, si aceptas el precio", x: "48 horas de benchmarks, térmicas y análisis de frametimes. La primera Blackwell realmente sensata, con una gran pega." },
    ja: { t: "RTX 5080 レビュー：4Kのスイートスポット、ただし値段を飲めれば", x: "48時間のベンチマーク、温度、フレームタイム解析。初のまともなBlackwellカードには、ひとつ大きな欠点がある。" },
  },
  "gaming-pc-guide": {
    fr: { t: "Comment choisir un PC gamer en 2026 : le guide d'achat complet", x: "Monté ou pré-assemblé ? Combien de RAM ? Quel CPU sans brider le GPU ? Toutes les décisions expliquées simplement, avec 3 configs qu'on achèterait." },
    es: { t: "Cómo elegir un PC gaming en 2026: la guía de compra completa", x: "¿Montado o por piezas? ¿Cuánta RAM? ¿Qué CPU? Cada decisión explicada en lenguaje claro, con 3 builds que compraríamos." },
    ja: { t: "2026年ゲーミングPCの選び方：完全購入ガイド", x: "BTOか自作か？メモリは？GPUの足を引っ張らないCPUは？すべての判断を平易に解説し、本当に買う3構成を提示する。" },
  },
  "top-open-world-2026": {
    fr: { t: "Top 5 des jeux en monde ouvert de 2026, après 300 heures cumulées", x: "GTA VI, Starfall Protocol et trois autres mondes se disputent la couronne. Quatre rédacteurs, un débat, un classement définitif." },
    es: { t: "Los 5 mejores mundos abiertos de 2026, tras 300 horas de juego", x: "GTA VI, Starfall Protocol y otros tres mundos pelean por la corona. Cuatro redactores, un debate y un ranking definitivo." },
    ja: { t: "2026年オープンワールドゲーム Top5：合計300時間で選出", x: "GTA VI、Starfall Protocolなど5つの世界が頂点を争う。編集者4人、合計300時間の議論の末の最終ランキング。" },
  },
  "gta6-news": {
    fr: { t: "GTA VI : tout ce que l'on sait — map, histoire, online et fenêtre PC", x: "Chaque fait confirmé, datamine et fuite crédible sur GTA VI dans un hub vivant — mis à jour dès que quelque chose tombe." },
    es: { t: "GTA VI: todo lo que sabemos — mapa, historia, online y ventana de PC", x: "Cada hecho confirmado, datamine y filtración creíble de GTA VI en un hub vivo, actualizado en cuanto algo se rompe." },
    ja: { t: "GTA VI 情報まとめ：マップ・ストーリー・オンライン・PC版発売時期", x: "GTA VIに関する確定情報、データマイニング、信憑性のあるリークをひとつに。続報が入り次第更新する生きたハブ。" },
  },
  "starfall-hands-on": {
    fr: { t: "Preview Starfall Protocol : 10 heures avec le RPG le plus ambitieux de 2026", x: "Atterrissages sans chargement, une simulation qui se souvient de vos crimes entre les systèmes — et les coutures où l'ambition craque." },
    es: { t: "Avance de Starfall Protocol: 10 horas con el RPG más ambicioso de 2026", x: "Aterrizajes sin cargas, una simulación que recuerda tus crímenes entre sistemas… y las costuras donde la ambición se muestra." },
    ja: { t: "Starfall Protocol 先行プレイ：2026年最も野心的なRPGと過ごした10時間", x: "シームレスな惑星着陸、星系をまたいで罪を覚えているシミュレーション。そして野望の綻びが見える瞬間。" },
  },
  "minecraft-castle": {
    fr: { t: "Construire un château médiéval sur Minecraft : le guide pas à pas", x: "De la grille de fondation aux bannières : notre tutoriel complet avec captures perso, checklist de matériaux et corrections des erreurs classiques." },
    es: { t: "Cómo construir un castillo medieval en Minecraft: guía paso a paso", x: "Desde la cuadrícula base hasta los estandartes: tutorial completo con capturas propias, lista de materiales y corrección de errores típicos." },
    ja: { t: "Minecraftで中世の城を建てる：完全ステップバイステップガイド", x: "基礎グリッドから旗の装飾まで。実機スクリーンショットと材料チェックリスト付きの完全チュートリアル。" },
  },
  "lol-climbing": {
    fr: { t: "Comment monter en League of Legends en 2026 : de Fer à Diamant, honnêtement", x: "Pas de conseils de smurf. Un plan de file d'attente, la règle du pool de 3 champions et la routine de replays qui a fait passer notre rédacteur d'Or à Diamant." },
    es: { t: "Cómo subir en League of Legends en 2026: de Hierro a Diamante, con honestidad", x: "Nada de consejos de smurf. Un plan de cola, la regla del pool de 3 campeones y la rutina de repeticiones que llevó a nuestro editor de Oro a Diamante." },
    ja: { t: "2026年版LoLランクの上げ方：IronからDiamondへ、正直に語る", x: "スマーフの知恵は不要。キュー時間計画、3チャンプ・プール、そしてGoldからDiamondへ上げたリプレイ習慣を公開する。" },
  },
  "hz240-settings": {
    fr: { t: "Les meilleurs réglages 240Hz pour le compétitif : la checklist complète", x: "Vous avez acheté l'écran 240Hz — maintenant débridez-le. Menus moniteur, Windows, panneaux GPU et configs en jeu, mesurés au LDAT." },
    es: { t: "Los mejores ajustes 240Hz para competitivo: la checklist completa", x: "Compraste el panel de 240Hz, ahora desbloquéalo. OSD del monitor, Windows, panel de GPU y ajustes in-game, medidos con LDAT." },
    ja: { t: "競技プレイ向け240Hz最適設定：完全チェックリスト", x: "240Hzモニターを買っただけでは終わらない。モニターOSD、Windows、GPUパネル、ゲーム内設定まで、LDAT実測で解説。" },
  },
  "gta-online-bonuses": {
    fr: { t: "GTA Online : semaine à double gain et nouveau braquage teasé pour mars", x: "Double GTA$ sur toutes les missions de contact, triple sur les nouvelles routes d'import-export — et un teaser de 14 secondes qui enflamme les dataminers." },
    es: { t: "GTA Online: semana de doble dinero y nuevo golpe anunciado para marzo", x: "Doble GTA$ en todas las misiones de contacto, triple en las nuevas rutas de importación, y un teaser de 14 segundos que enloquece a los dataminers." },
    ja: { t: "GTAオンライン：2倍ウィーク開催、3月の新強盗もティーザー公開", x: "コンタクトミッション全てでGTA$2倍、新輸出入ルートで3倍。さらにデータマイナー騒然の14秒ティーザー。" },
  },
  "worlds-2026": {
    fr: { t: "La finale des Worlds 2026 culmine à 8,4M de spectateurs, tous records battus", x: "Un thriller en cinq manches, une remontée qui n'a pas eu lieu, et une audience qui écrase tous les événements esport passés." },
    es: { t: "La final de Worlds 2026 alcanza 8,4M de espectadores y rompe todos los récords", x: "Un thriller a cinco partidas, una remontada que no fue, y una audiencia que aplasta cualquier evento de esports anterior." },
    ja: { t: "Worlds 2026決勝、同時視聴840万人で全記録を更新", x: "5ゲームに及ぶ熱戦、叶わなかったリバーススイープ。そして過去の全eスポーツイベントを凌駕する視聴者数。" },
  },
  "ps-plus-march": {
    fr: { t: "Le lineup PS Plus de mars 2026 fuite 48h en avance — et il est chargé", x: "Un listing retailer a devancé l'annonce de Sony : trois jeux, un vrai banger et le retour d'un classique culte. Ce qui est confirmé et ce qui ne l'est pas." },
    es: { t: "Se filtra el lineup de PS Plus de marzo 2026 con 48h de antelación — y viene cargado", x: "Una lista de una tienda se adelantó al anuncio de Sony: tres juegos, un bombazo y el regreso de un clásico de culto. Qué es oficial y qué no." },
    ja: { t: "PS Plus 2026年3月ラインナップが48時間前にリーク — しかも豪華", x: "小売店のリストがSonyの発表を先取り。3タイトル、本命1本、カルト的名作の復活。確定情報と未確定情報を整理する。" },
  },
  "steam-deck-2": {
    fr: { t: "Rumeurs Steam Deck 2 : OLED 90Hz, RDNA 5 — et le problème de 2027", x: "Murmures de supply chain, un brevet Valve et un listing APU très bavard : tout ce qui est crédible sur le Steam Deck 2, classé par probabilité." },
    es: { t: "Rumores de Steam Deck 2: OLED a 90Hz, RDNA 5… y el problema de 2027", x: "Susurros de la cadena de suministro, una patente de Valve y una APU muy habladora: todo lo creíble sobre Steam Deck 2, clasificado por probabilidad." },
    ja: { t: "Steam Deck 2 噂まとめ：90Hz OLED、RDNA 5、そして2027年の問題", x: "サプライチェーンの噂、Valveの特許、おしゃべりなAPUリスト。Steam Deck 2の信憑性ある情報を確度別に整理した。" },
  },
};

/* ---------------- context ---------------- */
interface I18nCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  at: (a: Article) => AT;
}

const Ctx = createContext<I18nCtx>({
  lang: "en",
  setLang: () => {},
  t: (k) => en[k] ?? k,
  at: (a) => ({ t: a.title, x: a.excerpt }),
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem("pg-lang");
    return saved === "fr" || saved === "es" || saved === "ja" ? saved : "en";
  });

  useEffect(() => {
    document.documentElement.lang = lang === "ja" ? "ja" : lang;
    localStorage.setItem("pg-lang", lang);
  }, [lang]);

  const setLang = (l: Lang) => setLangState(l);
  const t = (key: string) => DICTS[lang][key] ?? en[key] ?? key;
  const at = (a: Article): AT =>
    lang === "en" ? { t: a.title, x: a.excerpt } : ARTICLE_I18N[a.id]?.[lang] ?? { t: a.title, x: a.excerpt };

  return <Ctx.Provider value={{ lang, setLang, t, at }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  return useContext(Ctx);
}
