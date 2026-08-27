# Déploiement PunchGamer — Cloudflare Pages + sauvegarde GitHub

Le projet est prêt : le build Vite produit un site **100 % statique** dans `dist/`
(routage en hash `#/...`, donc aucun réglage serveur côté rendu n'est nécessaire).

---

## 1. Prérequis locaux

```bash
node -v        # 18+ recommandé
npm install    # si pas déjà fait
npm run build  # régénère dist/
```

---

## 2. Publier sur Cloudflare Pages

### Option A — CLI Wrangler (recommandé, 2 minutes)

```bash
# 1. Installer le CLI (une seule fois)
npm install -g wrangler

# 2. Se connecter à son compte Cloudflare (ouvre le navigateur)
wrangler login

# 3. Créer le projet Pages (une seule fois)
wrangler pages project create punchgamer --production-branch main

# 4. Déployer le dossier dist/
wrangler pages deploy dist
```

À la fin, Wrangler affiche l'URL de production : **https://punchgamer.pages.dev**
Chaque redéploiement (`wrangler pages deploy dist`) crée un nouvel *deployment*
avec rollback possible depuis le dashboard.

> Le fichier `wrangler.jsonc` à la racine indique déjà à Wrangler que le build
> sort dans `dist/`. Les fichiers `public/_headers` et `public/_redirects`
> sont copiés automatiquement dans `dist/` par Vite et appliqués par Cloudflare.

### Option B — Dashboard + Git (déploiement continu)

1. [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → onglet **Pages** → **Connect to Git**.
2. Autoriser Cloudflare à accéder au repo GitHub créé à l'étape 3.
3. Configuration du build :
   - **Framework preset** : `Vite` (ou `None`)
   - **Build command** : `npm run build`
   - **Build output directory** : `dist`
   - **Root directory** : `.` (laisser vide)
4. **Save and Deploy**.

Ensuite, chaque `git push` sur `main` redéploie automatiquement le site,
avec *preview deployments* pour les autres branches.

### Domaine personnalisé (optionnel)

Dashboard → Pages → `punchgamer` → **Custom domains** → ajouter
`punchgamer.fr` (ou autre). Si le domaine est déjà chez Cloudflare, le DNS et
le SSL sont configurés automatiquement en ~1 minute.

---

## 3. Sauvegarder sur GitHub

### Via l'interface GitHub (sans CLI)

1. Aller sur [github.com/new](https://github.com/new).
2. **Repository name** : `punchgamer-blog` — Public ou Private — **sans** README/gitignore (déjà présent).
3. Créer le dépôt, puis pousser le code local :

```bash
git init
git add .
git commit -m "PunchGamer : blog gaming complet (EN/FR/ES/JP)"
git branch -M main
git remote add origin https://github.com/VOTRE_USER/punchgamer-blog.git
git push -u origin main
```

### Via GitHub CLI (`gh`)

```bash
gh auth login
gh repo create punchgamer-blog --public --source=. --remote=origin --push
```

> Le `.gitignore` fourni exclut déjà `node_modules/`, `dist/`, `.wrangler/` et
> tous les fichiers d'environnement — rien de sensible ne part sur GitHub.

---

## 4. Vérifications post-déploiement

| Contrôle | Résultat attendu |
|---|---|
| `https://punchgamer.pages.dev` | Page d'accueil, hero carousel |
| `.../index.html` en-têtes | `X-Content-Type-Options: nosniff` présent |
| `.../assets/index-*.js` | `Cache-Control: ... immutable` |
| `.../robots.txt` | Accessible |
| Route directe type `.../reviews/xyz` | Fallback `_redirects` → app |
| Sélecteur de langue | EN / FR / ES / JP persiste après rechargement |

---

## 5. Note SEO production

Le routage actuel est en **hash** (`#/reviews/gta6-review`) : simple et fiable en
statique pur, mais les moteurs ne suivent pas les fragments `#`.
Pour la mise en production SEO réelle :

1. Passer en **history routing** (`/reviews/gta6-review`) — le `_redirects`
   fourni gère déjà le fallback SPA.
2. Ajouter un **prerender** (`vite-plugin-prerender` ou migration Astro/SSG)
   pour que chaque article ait son propre HTML servi aux crawlers.
3. Générer un `sitemap.xml` et le déclarer dans Google Search Console.

Les meta title / description sont déjà dynamiques par route dans `App.tsx`,
prêts pour cette migration.
