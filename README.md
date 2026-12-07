# Taha Zazari — E-portfolio

Site public : **https://tahazaz.github.io/**

React, TypeScript, Vite et Tailwind CSS. Versions française et anglaise, thèmes clair et sombre, filtres de projets, fiches dépliables et navigation responsive. Site statique, sans base de données ni suivi publicitaire. Les préférences de langue et de thème sont enregistrées localement dans le navigateur. Les polices sont hébergées avec le site.

## Modifier les contenus

Le fichier principal est **`src/content.ts`**. Les textes sont déclarés sous la forme `l('Français', 'English')`. Le site ne traduit pas automatiquement les nouveaux contenus : renseigner les deux versions.

1. Ouvrir `src/content.ts` dans GitHub et cliquer sur le crayon.
2. Modifier les textes, liens ou données souhaités.
3. Enregistrer avec **Commit changes** sur `main`.
4. Attendre la réussite du workflow dans l’onglet **Actions**. L’adresse publique reste identique.

### Photo, CV et pièces justificatives

Ajouter les fichiers via **Add file → Upload files** dans les dossiers indiqués, puis renseigner les chemins dans `src/content.ts` :

| Élément | Emplacement du fichier | Champ à modifier |
| --- | --- | --- |
| Photo | `public/media/portrait.jpg` | `profile.photo: 'media/portrait.jpg'` |
| CV français | `public/documents/cv-fr.pdf` | `profile.cv.fr: 'documents/cv-fr.pdf'` |
| CV anglais | `public/documents/cv-en.pdf` | `profile.cv.en: 'documents/cv-en.pdf'` |
| Rapport de projet | `public/documents/nom-rapport.pdf` | `report: 'documents/nom-rapport.pdf'` dans le projet |
| Rapport de stage | `public/documents/stage.pdf` | `profile.internshipReport: 'documents/stage.pdf'` |
| Démonstration | URL publique ou fichier dans `public/` | `demo` dans le projet |
| Dépôt source | URL publique du dépôt | `source` dans le projet |
| Email professionnel | Adresse que vous souhaitez rendre publique | `profile.email` |
| LinkedIn | URL publique du profil | `profile.linkedin` |

Une valeur `null` affiche « En cours de construction » ou un emplacement de photo, sans téléchargement fictif. La rubrique des preuves (`evidenceRows`) relie chaque compétence à son projet ou expérience. Lorsqu’un rapport est renseigné, le tableau des preuves affiche automatiquement son lien. Le rapport du projet est également accessible dans sa fiche dépliable.

Tout fichier ajouté au dépôt public ou à `public/` est public. Utiliser uniquement des documents destinés à la diffusion, sans données personnelles sensibles ni informations confidentielles du stage.

## Développer en local

Prérequis : Node.js 24 LTS et npm.

```bash
npm ci
npm run dev
```

```bash
npm run build
npm run preview
```

`build` vérifie les types TypeScript avant de produire le site dans `dist/`.

## Organisation

```text
src/content.ts                 Textes, projets, liens et données bilingues
src/App.tsx                    Sections et interactions
src/components/Visuals.tsx     Illustrations vectorielles et icônes
src/styles.css                 Thèmes, mises en page et styles responsive
public/media/                  Photo et médias futurs
public/documents/              CV et rapports futurs
.github/workflows/deploy.yml   Construction et déploiement GitHub Pages
```

Les visuels de projets sont explicitement présentés comme des illustrations conceptuelles, et non comme des captures de réalisations ou des résultats. Aucune admission, compétence supplémentaire ou performance mesurée n’a été inventée.

## Déploiement

Le dépôt `tahazaz/tahazaz.github.io` utilise **Settings → Pages → Source → GitHub Actions**. Chaque commit sur `main` déclenche une installation reproductible avec `npm ci`, la vérification TypeScript, le build Vite, puis le déploiement de `dist/` via les actions officielles GitHub Pages. Aucun secret personnel n’est nécessaire : le workflow utilise les permissions minimales `contents: read`, `pages: write`, `id-token: write`.

Le chemin de base est fourni par `actions/configure-pages`, ce qui permet aussi d’utiliser le projet dans un sous-répertoire GitHub Pages. Les sections utilisent des ancres, sans route nécessitant de redirection serveur. La version anglaise peut être partagée avec `?lang=en`.

Guides officiels : [Vite — GitHub Pages](https://vite.dev/guide/static-deploy#github-pages), [Tailwind — Vite](https://tailwindcss.com/docs/installation/using-vite).

## Éléments à compléter

Photo, CV français et anglais, coordonnées publiques souhaitées, dates de formation, rapports et preuves, descriptions détaillées des contributions, démonstrations et liens sources. Les candidatures à Cranfield University et Georgia Tech sont indiquées comme **envisagées**.
