# Portfolio de Joël Kamo

Une rue de Yaoundé que l'on parcourt en taxi. Chaque boutique est un projet, et la journée avance avec la page.

React, TypeScript et Vite. Tous les dessins sont du SVG écrit en code, sans bibliothèque d'animation.

```sh
bun install
bun run dev
bun run build
```

## Où modifier quoi

| Fichier | Contenu |
|---|---|
| `src/data/projects.ts` | Les projets : textes FR et EN, images, liens, couleurs, enseigne |
| `src/data/content.ts` | Coordonnées, parcours, savoir-faire, textes de l'interface |
| `src/street/shops.tsx` | Le dessin de chaque boutique |
| `src/street/Street.tsx` | Le trajet : défilement, heure du jour, taxi |
| `public/cv/` | Le CV à télécharger |
| `public/projets/` | Les captures des projets |

Pour ajouter un projet : une entrée dans `projects.ts`, puis une boutique du même `id` dans `shops.tsx`.
