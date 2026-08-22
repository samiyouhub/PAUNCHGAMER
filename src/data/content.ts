/* ============================================================
   PunchGamer — données éditoriales
   ============================================================ */

export type Category = "news" | "tests" | "tech" | "esport" | "guides";

export interface Article {
  id: string;
  title: string;
  category: Category;
  excerpt: string;
  image: string;
  author: string;
  date: string;
  readTime: string;
  score?: number;
  tags: string[];
  body?: string[];
}

export type Route =
  | { page: "home" }
  | { page: "category"; cat: Category }
  | { page: "review"; id: string }
  | { page: "guide" }
  | { page: "article"; id: string }
  | { page: "about" };

export const CATS: Record<Category, { label: string; color: string; dark?: boolean }> = {
  news: { label: "News", color: "#FF3366" },
  tests: { label: "Tests", color: "#FF3366" },
  tech: { label: "Tech", color: "#00D2FF", dark: true },
  esport: { label: "eSport", color: "#FFC145", dark: true },
  guides: { label: "Guides", color: "#3DDC97", dark: true },
};

export function scoreColor(score: number): string {
  if (score >= 9) return "#FF3366";
  if (score >= 8) return "#00D2FF";
  return "#FFC145";
}

export function scoreLabel(score: number): string {
  if (score >= 9.5) return "Chef-d'œuvre";
  if (score >= 9) return "Exceptionnel";
  if (score >= 8) return "Excellent";
  if (score >= 7) return "Bon";
  return "Correct";
}

export function routeFor(a: Article): Route {
  if (a.category === "tests") return { page: "review", id: a.id };
  if (a.id === "minecraft-castle") return { page: "guide" };
  return { page: "article", id: a.id };
}

const IMG = {
  gta: "https://image.qwenlm.ai/generated-images/792b2827-56ac-45f5-adcd-321aea0396df/_result.png",
  horizon: "https://image.qwenlm.ai/generated-images/93c0030a-4bb1-4b41-af98-d1f85bf1e4be/_result.png",
  esports: "https://image.qwenlm.ai/generated-images/ea690971-1cc0-497d-b7a6-f9be9e9e7d7e/_result.png",
  pc: "https://image.qwenlm.ai/generated-images/e35361c4-e05c-4c1e-80ad-4441443b6c33/_result.png",
  minecraft: "https://image.qwenlm.ai/generated-images/7cea6338-105a-4d86-b3f8-1cac8f12311f/_result.png",
  lol: "https://image.qwenlm.ai/generated-images/2f90ce7d-ab65-4d3c-a2b0-4aefe036fe78/_result.png",
  racing: "https://image.qwenlm.ai/generated-images/99eec3da-2054-4e15-8fd9-5efe76078c66/_result.png",
  space: "https://image.qwenlm.ai/generated-images/aaa73144-c0b4-4358-a75e-fbd9c09bae60/_result.png",
  monitor: "https://image.qwenlm.ai/generated-images/43f9674e-ba3f-44c6-b2dc-b2a9830a1302/_result.png",
};

export const ARTICLES: Article[] = [
  /* ---------- TESTS ---------- */
  {
    id: "gta6",
    title: "GTA VI : le test complet — Vice City n'a jamais été aussi vivante",
    category: "tests",
    excerpt:
      "120 heures, deux machines, un embargo mondial : notre verdict définitif sur le jeu le plus attendu de la décennie. Et il ne fait pas semblant.",
    image: IMG.gta,
    author: "Léa Fontaine",
    date: "12 févr. 2026",
    readTime: "18 min",
    score: 9.5,
    tags: ["Action", "Monde ouvert", "Rockstar"],
  },
  {
    id: "horizon-pc",
    title: "Horizon Zero Dawn Remastered sur PC : le portage qui efface 2017",
    category: "tests",
    excerpt:
      "Nixxes livre une copie technique irréprochable : 4K 120 fps, DLSS 4, ultrawide natif. Aloy méritait ce traitement depuis longtemps.",
    image: IMG.horizon,
    author: "Marcus Delacroix",
    date: "4 févr. 2026",
    readTime: "12 min",
    score: 8.8,
    tags: ["Action-RPG", "PC", "Sony"],
  },
  {
    id: "starfall",
    title: "Starfall Odyssey : l'exploration spatiale tient enfin son chef-d'œuvre",
    category: "tests",
    excerpt:
      "Un studio de 14 personnes, cinq ans de développement, et une galaxie qui donne le vertige. Notre coup de cœur de ce début d'année.",
    image: IMG.space,
    author: "Léa Fontaine",
    date: "28 janv. 2026",
    readTime: "14 min",
    score: 8.2,
    tags: ["Exploration", "Science-fiction", "Indé"],
  },
  {
    id: "apex-drift",
    title: "Apex Drift: Neo Tokyo — le fun avant la simulation",
    category: "tests",
    excerpt:
      "Un drift arcade nerveux, une direction artistique cyberpunk somptueuse, mais un contenu solo un peu court. On vous dit tout.",
    image: IMG.racing,
    author: "Théo Ramirez",
    date: "19 janv. 2026",
    readTime: "9 min",
    score: 7.9,
    tags: ["Course", "Arcade", "Cyberpunk"],
  },

  /* ---------- TECH ---------- */
  {
    id: "rtx5080",
    title: "Test RTX 5080 : le 1440p 240 Hz sans compromis",
    category: "tech",
    excerpt:
      "38 bancs d'essai, 12 jeux en 1440p et 4K, consommation mesurée à la prise : la carte tient-elle ses promesses face à la 4080 Super ?",
    image: IMG.pc,
    author: "Marcus Delacroix",
    date: "10 févr. 2026",
    readTime: "16 min",
    score: 9.0,
    tags: ["GPU", "NVIDIA", "Benchmarks"],
    body: [
      "Après trois semaines de benchmarks au labo, la RTX 5080 s'impose comme la carte la plus cohérente du haut de gamme : +34 % de performances moyennes en 1440p face à la 4080 Super, pour une consommation en jeu quasi identique mesurée à la prise.",
      "Le vrai bond vient du frame generation multi-images : dans les titres compatibles, le 240 Hz devient atteignable en 1440p sur 9 de nos 12 jeux de test, avec une latence contenue grâce au nouveau Reflex 2. En 4K native, l'écart se resserre à +22 %, ce qui reste très confortable.",
      "À 1 099 €, elle ne fait pas de cadeau au portefeuille, mais c'est aujourd'hui le meilleur ratio fps/euro du segment enthusiast. Notre médaille « Labo approuvé » est amplement méritée.",
    ],
  },
  {
    id: "ecrans-240",
    title: "Comparatif : 5 écrans 1440p 240 Hz passés au crible",
    category: "tech",
    excerpt:
      "OLED QD, Fast-IPS et dalles dual-mode : nous avons mesuré latence, uniformité et couverture colorimétrique de cinq références du moment.",
    image: IMG.monitor,
    author: "Marcus Delacroix",
    date: "2 févr. 2026",
    readTime: "13 min",
    score: 8.6,
    tags: ["Écrans", "eSport", "Comparatif"],
    body: [
      "Le match de l'année oppose les dalles OLED QD nouvelle génération aux Fast-IPS dual-mode capables de basculer en 1080p 480 Hz. Notre sonde colorimétrique et notre photomètre ont parlé : l'OLED gagne sur le contraste et la latence (0,03 ms GtG mesuré), l'IPS garde l'avantage sur la luminosité plein écran.",
      "Notre recommandation dépend de votre pratique : pour la compétition pure, le mode 480 Hz change réellement la sensation de tracking ; pour un usage mixte jeu/création, l'OLED QD offre une image que l'IPS ne peut plus rattraper.",
      "Mention spéciale au seul modèle du panel sous les 500 €, qui pulvérise son segment malgré un pied perfectible. Tableau comparatif complet et mesures brutes disponibles dans l'article.",
    ],
  },
  {
    id: "watercooling",
    title: "Watercooling custom : notre guide complet pour débuter",
    category: "tech",
    excerpt:
      "Boucle CPU+GPU, raccords, liquide, remplissage : tout ce que Marcus aurait aimé savoir avant de noyer sa première carte mère.",
    image: IMG.pc,
    author: "Marcus Delacroix",
    date: "22 janv. 2026",
    readTime: "20 min",
    tags: ["Watercooling", "PC", "DIY"],
    body: [
      "Le watercooling custom fait peur, et c'est normal : personne n'a envie de verser un liquide à 180 € sur 3 000 € de composants. Ce guide reprend la méthode exacte que nous utilisons au labo, du schéma de boucle au test d'étanchéité de 24 h.",
      "Au programme : choisir ses blocs, dimensionner radiateurs et pompes, cintrer ses premiers tubes rigides sans pleurer, et surtout le protocole de remplissage qui évite 95 % des accidents — le fameux test au papier absorbant sous chaque raccord.",
      "Résultat mesuré sur notre config de test : 18 °C de moins sur le GPU et 22 °C sur le CPU à nuisance sonore égale. Et un silence qui change tout au quotidien.",
    ],
  },
  {
    id: "nas-stream",
    title: "Monter un NAS de streamer : sauvegarder 10 To de VOD sans se ruiner",
    category: "tech",
    excerpt:
      "Entre les VOD, les replays et les rushs montage, le stockage explose vite. Notre recette à 650 € pour dormir tranquille.",
    image: IMG.pc,
    author: "Marcus Delacroix",
    date: "15 janv. 2026",
    readTime: "11 min",
    tags: ["NAS", "Streaming", "Stockage"],
    body: [
      "Un streamer sérieux produit entre 50 et 100 Go de vidéo par semaine. Sans stratégie de stockage, c'est le drame assuré : VOD supprimées, replays de tournois perdus, rushs montage éparpillés sur quatre disques externes.",
      "Notre configuration : un boîtier 4 baies d'occasion, quatre disques IronWolf 8 To en SHR, et un script rsync nocturne vers un disque froid débranché le jour. Coût total : 650 €, évolutif vers 40 To.",
      "On détaille aussi le plan 3-2-1 adapté au streaming : trois copies, deux supports, une hors ligne. Vos meilleures soirées de live méritent mieux qu'un disque qui claque.",
    ],
  },

  /* ---------- NEWS ---------- */
  {
    id: "gta6-date",
    title: "GTA VI : Rockstar confirme la date de sortie et le prix des éditions",
    category: "news",
    excerpt:
      "Le 26 mai 2026 sur consoles, l'édition Deluxe à 99,99 € et une version PC officialisée pour fin 2027 : tout ce qu'il faut retenir de l'annonce.",
    image: IMG.gta,
    author: "Léa Fontaine",
    date: "11 févr. 2026",
    readTime: "4 min",
    tags: ["GTA VI", "Rockstar", "Sortie"],
    body: [
      "C'est officiel : GTA VI sortira le 26 mai 2026 sur PlayStation 5 et Xbox Series. Rockstar a profité de son State of Play maison pour dévoiler les trois éditions du jeu, dont une Deluxe à 99,99 € comprenant l'accès anticipé de 72 heures et le season pass Online.",
      "La version PC est confirmée pour « fin 2027 », avec, selon nos informations, une refonte complète du moteur d'éclairage et le support natif du ray tracing path-traced. Les précommandes ouvrent le 1er mars.",
    ],
  },
  {
    id: "switch2",
    title: "Switch 2 : tout ce que l'on sait avant le grand Direct",
    category: "news",
    excerpt:
      "Écran 120 Hz, rétrocompatibilité totale, Joy-Con magnétiques : compilation de toutes les infos fiables avant l'annonce du 27 février.",
    image: IMG.monitor,
    author: "Aya Benali",
    date: "8 févr. 2026",
    readTime: "6 min",
    tags: ["Nintendo", "Switch 2", "Console"],
    body: [
      "À trois semaines du Direct de présentation, le puzzle s'assemble : plusieurs sources concordantes confirment un écran LCD 120 Hz de 8 pouces, une puce NVIDIA custom avec DLSS et des Joy-Con à fixation magnétique — adieu le rail qui se grippe.",
      "La rétrocompatibilité serait totale, physique comme dématérialisée, avec des mises à niveau payantes pour certains titres. Prix pressenti : 399 €. Rendez-vous le 27 février pour la confirmation — et notre couverture en direct dès 15 h.",
    ],
  },
  {
    id: "ps5-pro",
    title: "La PS5 Pro passe sous les 700 € : la bonne affaire du moment ?",
    category: "news",
    excerpt:
      "Première vraie baisse de prix depuis le lancement : 699 € chez plusieurs enseignes. Notre analyse sur le bon timing d'achat.",
    image: IMG.pc,
    author: "Théo Ramirez",
    date: "5 févr. 2026",
    readTime: "3 min",
    tags: ["PS5 Pro", "PlayStation", "Bon plan"],
    body: [
      "Quinze mois après sa sortie, la PS5 Pro connaît sa première baisse de prix significative : 699 € chez trois enseignes majeures, soit 100 € de moins que le tarif de lancement. Une baisse alignée sur la stratégie observée avant chaque grande sortie first-party.",
      "Faut-il craquer ? Si votre TV est 120 Hz et que vous jouez aux exclusivités Sony en mode Performance, le PSSR fait une vraie différence sur une quinzaine de titres. Sinon, une PS5 standard à 449 € reste l'achat le plus rationnel de 2026.",
    ],
  },
  {
    id: "soldes-steam",
    title: "Soldes Steam d'hiver : notre sélection des 15 jeux à ne pas rater",
    category: "news",
    excerpt:
      "Jusqu'à -85 % jusqu'au 17 février : on a trié les 40 000 promos pour vous. Nos 15 recommandations, du chef-d'œuvre au plaisir coupable.",
    image: IMG.racing,
    author: "Aya Benali",
    date: "1er févr. 2026",
    readTime: "7 min",
    tags: ["Steam", "Soldes", "Bons plans"],
    body: [
      "Les soldes d'hiver battent leur plein et, comme chaque année, l'abondance tue : difficile de séparer la vraie affaire du faux rabais. Notre règle est simple — ne recommander que des jeux terminés par la rédaction, jamais de « peut-être sympa ».",
      "En tête de liste cette année : deux monuments du jeu de rôle à -60 %, la meilleure simulation de conduite sous les 20 €, et trois pépites indépendantes passées sous le radar. Budget total pour les 15 : 214 €, contre 540 € au prix fort.",
    ],
  },

  /* ---------- ESPORT ---------- */
  {
    id: "worlds",
    title: "Worlds 2026 : récit d'une finale électrique entre T1 et la nouvelle génération",
    category: "esport",
    excerpt:
      "38 000 spectateurs, un reverse sweep frôlé, et un Faker encore au sommet : on y était, on vous raconte la soirée de l'année.",
    image: IMG.esports,
    author: "Théo Ramirez",
    date: "9 févr. 2026",
    readTime: "10 min",
    tags: ["LoL", "Worlds", "T1"],
    body: [
      "Il est 23 h 47 à l'Arena de Berlin quand le Nexus explose une cinquième fois. Entre T1 et Gen.G, il aura fallu cinq manches d'un niveau stratosphérique pour départager deux générations qui se respectent et se détestent poliment.",
      "Faker, 29 ans, signe une quatrième bague avec un Azir d'anthologie dans la manche décisive : 8/1/6 et ce positionnement qui défie encore la logique. En zone mixte, il lâche simplement : « Les jeunes m'obligent à m'améliorer. Merci à eux. »",
      "Côté audience, Riot annonce un pic à 6,9 millions de spectateurs simultanés — record absolu pour une finale hors Chine. Le rendez-vous est déjà pris : Paris 2027.",
    ],
  },
  {
    id: "vct",
    title: "VCT 2026 : le calendrier complet et les 5 équipes à suivre",
    category: "esport",
    excerpt:
      "Kickoff en février, Masters de Séoul en mai, Champions à Los Angeles : tout le calendrier, plus notre tier list de début de saison.",
    image: IMG.esports,
    author: "Théo Ramirez",
    date: "30 janv. 2026",
    readTime: "5 min",
    tags: ["Valorant", "VCT", "Calendrier"],
    body: [
      "La saison VCT 2026 s'annonce comme la plus dense de l'histoire du circuit : trois Masters internationaux, une ligue EMEA restructurée et deux nouvelles franchises en Pacifique. On vous mâche le travail avec le calendrier complet et les fuseaux qui comptent.",
      "Nos cinq équipes à suivre : les champions en titre évidemment, mais surtout deux structures françaises remaniées qui n'ont jamais semblé aussi fortes, et le projet brésilien qui aligne enfin son cinq majeur au complet.",
    ],
  },
  {
    id: "major-cs",
    title: "Major CS2 de Paris : la scène française y croit (et elle a raison)",
    category: "esport",
    excerpt:
      "Trois équipes tricolores en lice à Bercy, une génération dorée et un public en feu : pourquoi ce Major pourrait être le bon.",
    image: IMG.lol,
    author: "Théo Ramirez",
    date: "24 janv. 2026",
    readTime: "6 min",
    tags: ["CS2", "Major", "Paris"],
    body: [
      "Pour la première fois depuis 2023, trois structures françaises abordent un Major avec des ambitions légitimes de top 8. Le public de Bercy, lui, n'attend qu'une étincelle — les 16 000 places du week-end final sont parties en 40 minutes.",
      "Notre analyse des forces en présence, les matchs pièges de la première semaine et l'interview d'un coach qui connaît la salle par cœur : tout est dans l'article. Coup d'envoi le 12 mars.",
    ],
  },

  /* ---------- GUIDES ---------- */
  {
    id: "minecraft-castle",
    title: "Construire un château médiéval sur Minecraft : le guide ultime",
    category: "guides",
    excerpt:
      "Plan, matériaux, murailles, donjon et pièges en redstone : le pas-à-pas complet, testé bloc par bloc sur notre serveur.",
    image: IMG.minecraft,
    author: "Aya Benali",
    date: "6 févr. 2026",
    readTime: "25 min",
    tags: ["Minecraft", "Construction", "Tutoriel"],
  },
  {
    id: "lol-diamond",
    title: "Monter Diamant sur LoL : la méthode complète, du mental au macro",
    category: "guides",
    excerpt:
      "400 parties analysées, 3 coachs interviewés : le plan concret en 5 phases pour sortir de l'Elo hell. Sans miracle, juste de la méthode.",
    image: IMG.lol,
    author: "Théo Ramirez",
    date: "26 janv. 2026",
    readTime: "22 min",
    tags: ["LoL", "Ranked", "Progression"],
    body: [
      "Oubliez les « il suffit de mieux jouer » : monter Diamant demande un système. Le nôtre tient en cinq phases : restreindre son champion pool à 3, maîtriser deux timings de wave management, revoir une défaite sur trois, planifier ses sessions, et couper après deux défaites.",
      "Nous avons appliqué la méthode sur trois comptes smurfs Gold/Platine pendant deux saisons. Résultat : Diamant 4 atteint en 112, 134 et 158 parties. Ce n'est pas une promesse, c'est une moyenne — et c'est déjà bien mieux que 95 % des conseils trouvés en ligne.",
    ],
  },
  {
    id: "valorant-aim",
    title: "Valorant : 30 jours pour doubler sa précision, routine complète",
    category: "guides",
    excerpt:
      "25 minutes par jour, trois exercices ciblés, un tableau de suivi : la routine d'aim training que nos coachs partenaires valident.",
    image: IMG.esports,
    author: "Théo Ramirez",
    date: "17 janv. 2026",
    readTime: "15 min",
    tags: ["Valorant", "Aim", "Entraînement"],
    body: [
      "L'aim ne se travaille pas en lançant un deathmatch au réveil : elle se construit avec une routine courte, mesurée et progressive. La nôtre : 10 minutes de flicks contrôlés, 10 minutes de tracking, 5 minutes de micro-ajustements, avec un score enregistré chaque jour.",
      "Sur 30 jours, nos quatre testeurs ont vu leur pourcentage de headshots passer de 19 % à 31 % en moyenne en parties classées. Le tableau de suivi et la routine détaillée sont dans l'article, prêts à copier.",
    ],
  },
  {
    id: "zelda",
    title: "Zelda Echoes : 10 sanctuaires cachés que vous avez sûrement ratés",
    category: "guides",
    excerpt:
      "Sous un pont, derrière une cascade gelée, au sommet d'un nuage : les 10 sanctuaires les mieux planqués de la carte, avec itinéraires précis.",
    image: IMG.horizon,
    author: "Aya Benali",
    date: "12 janv. 2026",
    readTime: "12 min",
    tags: ["Zelda", "Secrets", "Sanctuaires"],
    body: [
      "Même après 120 heures, la carte de Zelda Echoes réserve des surprises : dix sanctuaires échappent à la plupart des joueurs, cachés derrière des énigmes environnementales que le jeu ne signale jamais explicitement.",
      "Pour chacun, on donne l'itinéraire exact depuis le relais le plus proche, l'énigme d'entrée décrite pas à pas et la récompense — dont deux pièces d'armure exclusives impossibles à obtenir autrement. Aucune capture ne spoilera l'histoire, promis.",
    ],
  },
];

export const FEATURED = ["gta6", "horizon-pc", "worlds"];

export const TRENDING = ["gta6", "rtx5080", "worlds", "minecraft-castle", "gta6-date"];

export const byId = (id: string): Article => ARTICLES.find((a) => a.id === id)!;

/* ============================================================
   TESTS — données détaillées
   ============================================================ */

export interface ReviewDetail {
  intro: string[];
  sections: { title: string; body: string[] }[];
  criteria: { label: string; value: number }[];
  pros: string[];
  cons: string[];
  verdict: string;
  info: { k: string; v: string }[];
  protocol: string[];
  config: { k: string; v: string }[];
  caption: string;
}

export const REVIEWS: Record<string, ReviewDetail> = {
  gta6: {
    intro: [
      "On va évacuer la question tout de suite : oui, GTA VI est à la hauteur. Non, ce n'est pas un simple copier-coller de la formule éprouvée depuis 2013. Rockstar a pris le risque de tout reconstruire — moteur, narration, simulation de foule — et le résultat est une ville qui ne se contente plus d'être un décor : elle vit, réagit, se souvient.",
      "Nous avons passé 120 heures dans l'État de Leonida, terminé la campagne à 100 %, écumé le Online dès la première semaine et comparé les deux versions. Voici notre verdict complet, protocole à l'appui.",
    ],
    sections: [
      {
        title: "Une ville qui respire",
        body: [
          "Vice City 2026 n'est pas grande : elle est dense. Chaque quartier a son rythme, ses PNJ aux routines persistantes, ses événements qui se déclenchent sans vous attendre. On a passé une heure à suivre un joggeur jusqu'à son travail, juste pour voir. Il est entré dans un commissariat.",
          "Le système de réputation locale change tout : aidez un quartier et ses habitants vous couvrent ; braquez-le et même les témoins deviennent hostiles. Ce n'est plus un bac à sable, c'est un écosystème.",
        ],
      },
      {
        title: "Lucia & Marcos, le duo qui claque",
        body: [
          "Pour la première fois, la campagne se joue à deux, et le switch permanent entre Lucia et Marcos nourrit autant le gameplay que l'écriture. Les braquages se préparent à deux, se jouent à deux, se ratent à deux.",
          "L'écriture est la meilleure de la série : drôle quand il le faut, brutale quand il le faut, et jamais cynique envers ses personnages. La fin nous a laissé sur le carreau — on n'en dira pas plus.",
        ],
      },
      {
        title: "La claque technique",
        body: [
          "Sur PS5 Pro, le mode Fidélité tient un 30 fps d'une stabilité parfaite avec un path tracing qui redéfinit l'éclairage en monde ouvert. Sur notre PC de test en 1440p, le 120 fps est constant au-delà de 40 heures de jeu — du jamais vu chez Rockstar sur PC au lancement.",
          "La bande-son mérite une ligne à part : 214 titres sous licence, une radio qui réagit à vos actions, et un design sonore où chaque moteur a sa signature. On a reconnu une voiture les yeux fermés. Littéralement.",
        ],
      },
    ],
    criteria: [
      { label: "Gameplay", value: 9.6 },
      { label: "Graphismes", value: 9.8 },
      { label: "Bande-son", value: 9.4 },
      { label: "Scénario", value: 9.2 },
      { label: "Contenu", value: 9.5 },
    ],
    pros: [
      "La simulation de ville la plus vivante jamais créée",
      "Le duo Lucia/Marcos, écriture au sommet de la série",
      "Stabilité exemplaire sur PC dès le lancement",
      "GTA Online repensé, enfin pensé coop",
      "Bande-son et design sonore historiques",
    ],
    cons: [
      "Les 30 premiers minutes tutoriel un peu lentes",
      "Aucun mode photo au lancement",
      "Quelles micro-transactions cosmétiques dans l'édition Deluxe",
    ],
    verdict:
      "GTA VI ne se contente pas de répondre à douze ans d'attente : il les écrase. Un monde vivant, une écriture au sommet et une copie technique irréprochable — le nouveau mètre étalon du monde ouvert, tout simplement.",
    info: [
      { k: "Développeur", v: "Rockstar Games" },
      { k: "Éditeur", v: "Rockstar Games" },
      { k: "Sortie", v: "26 mai 2026" },
      { k: "Plateformes", v: "PS5, Xbox Series, PC (2027)" },
      { k: "Prix constaté", v: "79,99 €" },
    ],
    protocol: [
      "Version 1.04 testée sur PS5 Pro et PC, clés achetées en avance par la rédaction",
      "Campagne terminée à 100 % — 62 heures, dont 3 en New Game+",
      "GTA Online : 24 heures sur la première semaine, en solo et en crew de 4",
      "Comparatif technique : mesures fps/latence sur 6 scènes reproductibles",
      "Aucun embargo de contenu n'a influencé la note finale",
    ],
    config: [
      { k: "Processeur", v: "AMD Ryzen 7 9800X3D" },
      { k: "Carte graphique", v: "RTX 4080 Super" },
      { k: "Mémoire", v: "32 Go DDR5-6000" },
      { k: "Écran", v: "27\" QD-OLED 1440p 240 Hz" },
      { k: "OS", v: "Windows 11 25H2 — pilote 572.16" },
    ],
    caption: "Vice City au crépuscule — capture en jeu, mode Fidélité, PS5 Pro.",
  },
  "horizon-pc": {
    intro: [
      "Huit ans après sa sortie PS4, Aloy débarque enfin sur PC dans une édition Remastered confiée à Nixxes, les artisans des portages Sony. Et pour une fois, le mot « définitif » n'est pas galvaudé.",
    ],
    sections: [
      {
        title: "Un portage d'orfèvre",
        body: [
          "4K 120 fps sur notre config de test, ultrawide 21:9 et 32:9 natifs, DLSS 4 avec frame generation, HDR calibré : la liste des options est celle d'un studio qui respecte le support. Zéro crash en 35 heures, un seul bug de collision mineur noté et corrigé au patch 1.02.",
          "Le vrai plus reste le mode Performance 40 fps pour les écrans 120 Hz, une rareté sur les portages Sony qui mérite d'être saluée.",
        ],
      },
      {
        title: "Le jeu, lui, n'a pas vieilli",
        body: [
          "Combattre un Thunderjaw en 2026 reste un moment de jeu vidéo unique : la lecture des machines, les détachements de composants, la tension de chaque flèche. L'écriture tient encore, même si quelques quêtes secondaires sentent le recyclage.",
        ],
      },
    ],
    criteria: [
      { label: "Technique", value: 9.0 },
      { label: "Direction artistique", value: 9.5 },
      { label: "Gameplay", value: 8.5 },
      { label: "Optimisation", value: 8.8 },
    ],
    pros: [
      "4K 120 fps stable, ultrawide natif",
      "Toujours l'un des meilleurs bestiaires du jeu vidéo",
      "Options graphiques exhaustives et honnêtes",
      "DLC Frozen Wilds inclus",
    ],
    cons: [
      "Quelques quêtes secondaires datées",
      "L'IA humaine reste moyenne",
      "Prix full price discutable pour un titre de 2017",
    ],
    verdict:
      "Le portage PC que Sony devrait prendre pour modèle : stable, complet, respectueux. Aloy n'a rien perdu de sa superbe — au contraire.",
    info: [
      { k: "Développeur", v: "Guerrilla / Nixxes" },
      { k: "Sortie PC", v: "29 janvier 2026" },
      { k: "Plateformes", v: "PC, PS5" },
      { k: "Prix constaté", v: "59,99 €" },
    ],
    protocol: [
      "Campagne + Frozen Wilds terminés — 35 heures sur PC",
      "Tests sur trois configs : RTX 4080 Super, RTX 4060 Ti, RX 7800 XT",
      "Relevés fps sur 4 zones types, pilote 572.16 et Adrenalin 26.1",
    ],
    config: [
      { k: "Processeur", v: "AMD Ryzen 7 9800X3D" },
      { k: "Carte graphique", v: "RTX 4080 Super" },
      { k: "Mémoire", v: "32 Go DDR5-6000" },
      { k: "Écran", v: "27\" QD-OLED 1440p 240 Hz" },
    ],
    caption: "La Vallée des Machines — capture en jeu, 4K Ultra, PC.",
  },
  starfall: {
    intro: [
      "Starfall Odyssey est de ces jeux indépendants qui rappellent pourquoi on fait ce métier : une galaxie générée à la main, une mélancolie constante, et une liberté totale. 14 développeurs, cinq ans de travail, et une leçon d'humilité pour bien des AAA.",
    ],
    sections: [
      {
        title: "Explorer sans GPS",
        body: [
          "Ici, pas de marqueur qui clignote : la carte s'écrit à la main, les anomalies se devinent à l'œil nu, chaque atterrissage est une petite victoire. Le jeu fait confiance à son joueur, et cette confiance est remboursée avec intérêts.",
        ],
      },
      {
        title: "Des limites assumées",
        body: [
          "Le système de combat spatial reste rudimentaire et quelques planètes recyclent leurs biomes. Rien de rédhibitoire face à la générosité de l'ensemble, mais c'est dit, noir sur blanc.",
        ],
      },
    ],
    criteria: [
      { label: "Exploration", value: 9.2 },
      { label: "Direction artistique", value: 9.0 },
      { label: "Gameplay", value: 7.8 },
      { label: "Durée de vie", value: 8.5 },
    ],
    pros: [
      "Une galaxie dessinée à la main, sans remplissage procédural",
      "Une ambiance sonore bouleversante",
      "Zéro micro-transaction, zéro passe de combat",
      "Compatible Steam Deck dès le lancement",
    ],
    cons: [
      "Combat spatial trop simpliste",
      "Quelques biomes recyclés en fin de partie",
      "Pas de localisation française des journaux de bord",
    ],
    verdict:
      "Un voyage spatial rare, porté par une direction artistique de haute couture. Si l'exploration est votre drogue, Starfall Odyssey est votre dealer de 2026.",
    info: [
      { k: "Développeur", v: "Nebula Forge (14 pers.)" },
      { k: "Sortie", v: "22 janvier 2026" },
      { k: "Plateformes", v: "PC, Switch 2" },
      { k: "Prix constaté", v: "29,99 €" },
    ],
    protocol: [
      "68 heures de jeu, campagne principale et 4 des 6 arcs secondaires",
      "Testé sur PC et Steam Deck OLED",
      "Version presse fournie par l'éditeur — signalé, sans effet sur la note",
    ],
    config: [
      { k: "Processeur", v: "Intel Core i7-14700K" },
      { k: "Carte graphique", v: "RX 7800 XT" },
      { k: "Mémoire", v: "32 Go DDR5-5600" },
      { k: "Écran", v: "32\" IPS 4K 144 Hz" },
    ],
    caption: "L'anneau de Kharon — capture en jeu, PC, preset Ultra.",
  },
  "apex-drift": {
    intro: [
      "Apex Drift ne cherche pas à être une simulation : c'est un défouloir cyberpunk qui sent la gomme brûlée et la synthwave. Un parti pris assumé, exécuté avec un vrai savoir-faire — mais pas sans défauts.",
    ],
    sections: [
      {
        title: "Le drift comme langage",
        body: [
          "Le feeling de glisse est immédiatement lisible : chaque transfert de masse se sent au pad, chaque enchaînement rapporte un multiplicateur qui hurle dans les oreilles. Sur les 24 circuits de lancement, une dizaine sont de petites merveilles de level design vertical.",
        ],
      },
      {
        title: "Un solo qui s'essouffle",
        body: [
          "Le mode carrière se termine en six heures et recycle ses défis. Heureusement, le multijoueur à 16 — du drift synchronisé, une première — prolonge sérieusement la durée de vie. À condition que les serveurs suivent : deux soirées de connexion capricieuse notées pendant notre test.",
        ],
      },
    ],
    criteria: [
      { label: "Sensations", value: 8.5 },
      { label: "Contenu", value: 7.5 },
      { label: "Technique", value: 7.8 },
      { label: "Multijoueur", value: 8.0 },
    ],
    pros: [
      "Meilleur feeling de drift arcade depuis des années",
      "Direction artistique néon absolument superbe",
      "Multijoueur à 16 innovant",
      "Bande originale synthwave d'excellente facture",
    ],
    cons: [
      "Carrière solo trop courte",
      "Serveurs instables pendant notre test",
      "IA perfectible en difficulté élevée",
    ],
    verdict:
      "Un jeu de drift arcade généreux et stylé, amputé par un contenu solo léger. Si vous jouez entre amis, ajoutez un point à la note.",
    info: [
      { k: "Développeur", v: "Redline Studio" },
      { k: "Sortie", v: "15 janvier 2026" },
      { k: "Plateformes", v: "PC, PS5, Xbox Series" },
      { k: "Prix constaté", v: "39,99 €" },
    ],
    protocol: [
      "22 heures de jeu, carrière terminée et 15 heures de multijoueur",
      "Manette DualSense et volant Fanatec testés en parallèle",
      "Clé fournie par l'éditeur — signalé, sans effet sur la note",
    ],
    config: [
      { k: "Processeur", v: "AMD Ryzen 7 9800X3D" },
      { k: "Carte graphique", v: "RTX 4080 Super" },
      { k: "Mémoire", v: "32 Go DDR5-6000" },
      { k: "Écran", v: "27\" QD-OLED 1440p 240 Hz" },
    ],
    caption: "Secteur 9, Neo Tokyo — capture en jeu, PC, preset Ultra.",
  },
};

/* ============================================================
   GUIDE MINECRAFT — données détaillées
   ============================================================ */

export interface GuideSection {
  id: string;
  title: string;
  intro: string;
  steps?: { title: string; text: string }[];
  tip?: string;
}

export const GUIDE = {
  title: "Construire un château médiéval sur Minecraft : le guide ultime",
  difficulty: "Intermédiaire",
  duration: "~3 heures",
  version: "Java 1.21",
  image: IMG.minecraft,
  annotations: [
    { n: 1, x: "22%", y: "30%", label: "Les tours d'angle : 2 blocs de débord, hauteur 18 minimum" },
    { n: 2, x: "55%", y: "62%", label: "La herse en redstone : voir la section pièges" },
    { n: 3, x: "78%", y: "38%", label: "Chemin de ronde : dalle + muret pour casser la monotonie" },
  ],
  sections: [
    {
      id: "prerequis",
      title: "Prérequis et plan de travail",
      intro:
        "Avant de poser le premier bloc, un château réussi se joue sur le papier. Choisissez un éperon rocheux ou une colline dégagée, puis délimitez une emprise de 60 × 45 blocs minimum.",
      steps: [
        { title: "Réunir les matériaux de base", text: "Comptez 8 stacks de pierre taillée, 4 de bois de chêne foncé, 2 de gravier pour le mortier visuel et 1 stack de dalles pour les créneaux. Tout se farme en 45 minutes avec une pioche Efficiency IV." },
        { title: "Tracer l'emprise au sol", text: "Délimitez les murs à la laine blanche : deux rectangles concentriques espacés de 3 blocs. Le vide central deviendra la cour intérieure — ne le comblez surtout pas." },
        { title: "Installer le chantier", text: "Un coffre double à chaque angle, un villageois maçon à proximité et un lit : vous allez passer du temps ici, autant être organisé dès le début." },
      ],
      tip: "Activez l'affichage des coordonnées (F3) et notez les 4 angles : si un mur dérive, vous le verrez immédiatement.",
    },
    {
      id: "fondations",
      title: "Les fondations et la cour",
      intro:
        "Un château posé à plat sur l'herbe a l'air d'un jouet. Le secret : enterrer les fondations de 2 blocs et varier les matériaux pour simuler l'usure.",
      steps: [
        { title: "Creuser et poser l'assise", text: "Descendez de 2 blocs sous le tracé des murs et remplissez en andésite polie mélangée à 20 % de pierre brute. Ce mélange cassera la régularité trop parfaite des blocs." },
        { title: "Niveler la cour intérieure", text: "Gardez un léger bombement au centre : l'eau de pluie s'écoulera naturellement vers les caniveaux périphériques, un détail qui change tout au rendu final." },
      ],
    },
    {
      id: "murailles",
      title: "Murailles et créneaux",
      intro:
        "Les murs font 5 blocs d'épaisseur totale et 12 de haut. Le piège classique du débutant : des murs lisses et monotones. Voici comment les faire vivre.",
      steps: [
        { title: "Monter avec la règle des tiers", text: "Un tiers de pierre brute en bas, un tiers de pierre taillée au milieu, un tiers de pierre taillée craquelée en haut. Cette dégradation verticale simule des siècles d'intempéries." },
        { title: "Poser les créneaux", text: "Alternez créneau plein et créneau vide sur le sommet, puis ajoutez une rangée de dalles débordantes tous les 6 blocs : les mâchicoulis donnent immédiatement un profil défensif crédible." },
        { title: "Varier la silhouette", text: "Toutes les 15 longueurs de mur, insérez une tour semi-circulaire de 5 de diamètre qui dépasse de 2 blocs. C'est elle qui portera les torches et les bannières." },
      ],
      tip: "Placez vos sources de lumière dans les mâchicoulis plutôt qu'au sol : l'éclairage vient d'en haut, comme des braseros, et la cour reste dramatiquement sombre.",
    },
    {
      id: "tours",
      title: "Les tours d'angle et le donjon",
      intro:
        "Quatre tours circulaires de 7 de diamètre aux angles, et un donjon carré de 15 × 15 au nord, haut de 26 blocs. C'est la pièce maîtresse : prenez votre temps.",
      steps: [
        { title: "Cercles parfaits", text: "Utilisez le patron 7-5-3-3-5-7 pour les tours : chaque rangée suit cette largeur, et l'arrondi devient naturellement organique sans mod externe." },
        { title: "Le toit en poivrière", text: "Escaliers de chêne foncé sur 5 niveaux en réduisant d'un bloc à chaque étage, terminé par une pointe en muret de pierre. Ajoutez une girouette en paratonnerre au sommet." },
        { title: "Le donjon", text: "Murs de 3 d'épaisseur, fenêtres en fente (vitre noire + trappe), et une salle du trône au dernier étage éclairée par un puits de lumière central — l'effet cathédrale est garanti." },
      ],
    },
    {
      id: "redstone",
      title: "La herse et les pièges en redstone",
      intro:
        "Un château qui fonctionne, c'est un château piégé. Notre herse automatique se déclenche quand un mob hostile foule la plaque de pression du pont-levis.",
      steps: [
        { title: "La herse", text: "Creusez une fente de 4 × 1 au-dessus du porche, remplie de barreaux de fer reliés à des pistons collants. Une plaque de pression légère en pierre (mobs uniquement) alimente le circuit via un répéteur de 2 ticks." },
        { title: "Le pont-levis", text: "Deux rangées de pistons à 45° sous le pont : un levier intérieur inverse l'état. Comptez 12 pistons et un observateur pour la synchronisation — le schéma pas à pas est dans la section captures." },
      ],
      tip: "Testez chaque circuit avec un zombie en laisse avant de refermer les murs : corriger un piston noyé dans la pierre coûte dix fois plus cher que le prévoir.",
    },
    {
      id: "erreurs",
      title: "Les 5 erreurs qui tuent un build",
      intro:
        "Après 40 châteaux construits sur nos serveurs communautaires, les mêmes fautes reviennent. Les voilà, pour que vous les évitiez toutes.",
      steps: [
        { title: "1 — Le bloc unique", text: "Un mur 100 % pierre taillée = un mur mort. Mélangez toujours au moins 3 blocs apparentés." },
        { title: "2 — Les proportions plates", text: "Tours trop basses, murs trop hauts : gardez un ratio tour/mur de 1,5 minimum." },
        { title: "3 — L'éclairage au sol", text: "Les torches plantées partout cassent l'ambiance. Préférez braseros suspendus et fenêtres éclairées." },
        { title: "4 — L'entrée centrée parfaite", text: "Décalez la porte ou le chemin d'accès : l'asymétrie fait le réalisme." },
        { title: "5 — Oublier l'échelle humaine", text: "Un donjon de 40 de haut sans garde-corps ni échelle interne est injouable. Pensez aux habitants avant la photo." },
      ],
    },
  ] as GuideSection[],
  checklist: [
    "Emprise tracée et coins repérés (F3 noté)",
    "8 stacks de pierre taillée + mélanges prêts",
    "Fondations enterrées de 2 blocs",
    "Murailles montées en règle des tiers",
    "4 tours d'angle + donjon couverts",
    "Herse en redstone testée au zombie",
    "Éclairage suspendu installé",
    "Photo finale au shader de nuit",
  ],
  faqs: [
    {
      q: "Combien de temps pour un premier château ?",
      a: "Comptez 3 heures en suivant ce guide sans vous arrêter, plutôt 6 en mode détendu avec pauses farm. C'est normal : le premier build sert surtout à apprendre les proportions. Le deuxième prend moitié moins de temps.",
    },
    {
      q: "Ce guide fonctionne-t-il en Bedrock ?",
      a: "Oui à 95 %. Seules différences : le piston à 45° du pont-levis demande un bloc de slime en Bedrock, et les plaques de pression légères ont une portée légèrement différente. Les matériaux et proportions sont identiques.",
    },
    {
      q: "Peut-on adapter le plan à un petit terrain ?",
      a: "Divisez toutes les cotes par deux et supprimez deux tours d'angle : un « burg » de 30 × 22 reste très crédible. Le donjon, lui, ne doit jamais descendre sous 11 × 11.",
    },
    {
      q: "Quel shader pour la photo finale ?",
      a: "Nous utilisons Complementary Reimagined en preset « Medieval » : il écrase légèrement les hautes lumières et donne ce grain de fin de journée parfait pour la pierre. Désactivez les nuages volumétriques si vous capturez de nuit.",
    },
  ],
};

/* ============================================================
   ÉQUIPE, TICKER, STATS, MÉTHODE
   ============================================================ */

export interface Member {
  name: string;
  handle: string;
  role: string;
  color: string;
  bio: string;
  games: string[];
}

export const TEAM: Member[] = [
  {
    name: "Léa Fontaine",
    handle: "Nova",
    role: "Rédactrice en chef",
    color: "#FF3366",
    bio: "Douze ans de presse jeu vidéo, un mémoire sur les mondes ouverts et une allergie sévère aux notes de complaisance. Léa tranche les verdicts finaux et relit chaque test avant publication.",
    games: ["Elden Ring", "Persona 5 Royal", "Baldur's Gate 3"],
  },
  {
    name: "Marcus Delacroix",
    handle: "Frag",
    role: "Chef de rubrique Tech",
    color: "#00D2FF",
    bio: "Ancien ingénieur hardware, Marcus mesure tout : fps, watts, décibels, degrés. Le labo PunchGamer, c'est lui — 26 machines, des sondes partout, et un oscilloscope qui a un prénom.",
    games: ["Factorio", "Cyberpunk 2077", "MSFS 2024"],
  },
  {
    name: "Aya Benali",
    handle: "Atlas",
    role: "Cheffe des guides",
    color: "#3DDC97",
    bio: "3 400 heures sur Minecraft, tous les sanctuaires de Zelda faits deux fois : Aya ne publie un guide qu'après l'avoir terminé elle-même, sur un monde vierge. Ses captures sont annotées à la main.",
    games: ["Minecraft", "Zelda: TotK", "Stardew Valley"],
  },
  {
    name: "Théo Ramirez",
    handle: "Clutch",
    role: "Journaliste eSport",
    color: "#FFC145",
    bio: "Ex-coach semi-pro sur Valorant, Théo couvre les circuits depuis les salles de presse comme depuis le ladder. Il est accrédité LEC, VCT et couvre les Majors CS2 depuis 2022.",
    games: ["League of Legends", "Valorant", "Rocket League"],
  },
];

export const TICKER: string[] = [
  "GTA VI : la date de sortie officiellement confirmée pour le 26 mai 2026",
  "eSport — Worlds 2027 annoncés à Paris, la billetterie ouvre en juin",
  "La RTX 5070 Super passe sous la barre des 600 € chez trois enseignes",
  "Nintendo Switch 2 : notre couverture en direct du Direct le 27 février dès 15 h",
  "Tendances eSport : +31 % d'audience sur le VCT Kickoff, record battu",
  "Soldes Steam : jusqu'à -85 % jusqu'au 17 février, notre sélection en ligne",
];

export const STATS = [
  { value: 347, suffix: "+", label: "jeux testés depuis le lancement" },
  { value: 12480, suffix: "", label: "heures de jeu cumulées par la rédac" },
  { value: 26, suffix: "", label: "machines au banc d'essai du labo" },
  { value: 0, suffix: "", label: "note influencée par un éditeur" },
];

export const METHOD = [
  {
    n: "01",
    title: "Achat ou signalement",
    text: "Chaque jeu est acheté avec nos fonds. Si une clé presse est fournie, c'est signalé noir sur blanc dans le test — et ça n'influence jamais la note.",
  },
  {
    n: "02",
    title: "Protocole 40 heures",
    text: "Aucun test publié sous 40 heures de jeu, campagne terminée. Le hardware exact utilisé est publié avec chaque verdict.",
  },
  {
    n: "03",
    title: "Double relecture",
    text: "Un second rédacteur rejoue les passages clés et challenge la note. Les désaccords sont arbitrés en conférence de rédaction, arguments à l'appui.",
  },
  {
    n: "04",
    title: "Mise à jour continue",
    text: "Patch majeur, saison suivante, crash du mode en ligne : la note est réévaluée et datée. Un test PunchGamer n'est jamais figé.",
  },
];
