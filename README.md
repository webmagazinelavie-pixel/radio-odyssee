# Radio Odyssée — Site web

Site web Next.js (App Router) pour [radioodyssee.com](https://radioodyssee.com).

## Démarrage rapide

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # build de production
npm start         # démarrer en production
```

---

## Structure du projet

```
app/               Pages (App Router)
components/        Composants réutilisables
data/              Données locales (blog, etc.)
public/            Images statiques
```

---

## Où modifier le contenu

### Textes & liens principaux
Les données fixes (URLs du stream, emails, liens Flipbook, etc.) sont directement dans les fichiers de page :

| Contenu | Fichier |
|---|---|
| Page d'accueil | `app/page.tsx` |
| Page radio | `app/radio/page.tsx` |
| Magazine | `app/magazine/page.tsx` |
| Académie | `app/academie/page.tsx` |
| Odyssée Créative | `app/services/odyssee-creative/page.tsx` |
| Banque musicale | `app/services/banque-musicale/page.tsx` |
| Publicité | `app/services/publicite/page.tsx` |
| À propos | `app/a-propos/page.tsx` |

### Ajouter des articles de blog
Éditez le fichier `data/blog.json`. Chaque article a la structure :

```json
{
  "slug": "mon-article-url",
  "titre": "Titre de l'article",
  "date": "2026-03-01",
  "auteur": "Prénom Nom",
  "categorie": "Catégorie",
  "extrait": "Résumé court affiché en listing.",
  "contenu": "<p>HTML de l'article complet.</p>",
  "image": "/images/mon-article.jpg"
}
```

### Ajouter des images
1. Placez vos images dans le dossier `public/images/`
2. Référencez-les avec `/images/mon-image.jpg` dans le code

**Image OG par défaut** : remplacez `public/og-default.svg` (ou `.jpg`) par votre image 1200×630px.

### Modifier la navigation
Éditez le tableau `nav` dans `components/Navbar.tsx`.

### Modifier le footer
Éditez `components/Footer.tsx`.

### Modifier le lecteur audio
L'URL du stream est définie dans `components/AudioPlayer.tsx` :
```ts
const STREAM_URL = 'https://a3.asurahosting.com/listen/...'
```

---

## Activer l'envoi de courriels (formulaire de contact)

1. Copiez `.env.example` vers `.env.local`
2. Remplissez les variables SMTP :

```env
SMTP_HOST=smtp.gmail.com       # ou votre fournisseur
SMTP_PORT=587
SMTP_USER=votre@gmail.com
SMTP_PASS=motdepasse_app
CONTACT_TO=info@radioodyssee.com
```

> **Sans ces variables**, le formulaire affiche automatiquement un lien `mailto:` comme fallback.

---

## Déploiement

### Vercel (recommandé)
```bash
npx vercel
```

### Cloud Run / Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

---

## Podcasts (RSS)

Les podcasts sont parsés côté serveur depuis :
`https://anchor.fm/s/d4b2bfcc/podcast/rss`

La page `/podcasts` se revalide toutes les heures (`revalidate = 3600`).

---

## Contacts emails

| Service | Email |
|---|---|
| Radio & général | info@radioodyssee.com |
| Magazine La VIE | magazinelavie@radioodyssee.com |
| Communauté / Académie | academienicolescott@gmail.com |
| Odyssée Créative | odysseecreative777@gmail.com |

---

## Stack technique

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Nodemailer (optionnel, pour formulaire contact)
- Police : Cormorant Garamond + Jost (Google Fonts)
- Zéro dépendance inutile
