# Styles du projet

Styles SCSS créés à partir de [Strateo CSS](https://ymtech-labs.github.io/strateo-starter/) :
architecture ITCSS, composants BEM, design tokens et garde-fous Stylelint. Tout ce dossier appartient
au projet : tokens, composants d'exemple, `AGENTS.md` et skills sont faits pour être modifiés.

**BEM d'abord, ITCSS pour structurer, SCSS pour mutualiser, utilitaires avec parcimonie.**

## Commandes

Prérequis : [Node.js](https://nodejs.org/) 22 ou plus et [pnpm](https://pnpm.io/) 10
(`corepack enable`).

```sh
pnpm install
pnpm dev               # recompile dist/strateo.css à chaque modification
pnpm build             # dist/strateo.css (avec source map) et dist/strateo.min.css
pnpm lint              # Stylelint + Prettier, à faire passer avant chaque commit
pnpm lint:styles:fix   # corrige ce que Stylelint sait corriger
pnpm format            # formate avec Prettier
```

## Premières étapes

1. Renommez le projet dans `package.json`, puis commitez le `pnpm-lock.yaml` créé par `pnpm install`.
2. Adaptez les tokens dans `src/scss/settings/` : couleur `primary` et typographie d'abord.
3. Supprimez les composants d'exemple inutiles : le fichier dans `src/scss/components/` et sa ligne
   dans `src/scss/components/_index.scss`.
4. Complétez `AGENTS.md` avec ce qui est propre au projet. Les agents de code le lisent avant
   d'écrire du CSS.
5. Supprimez `MIGRATION.md`, la skill `.agents/skills/migrate-to-strateo/` et la section d'`AGENTS.md`
   qui y renvoie : ils ne servent qu'à ajouter Strateo à un projet existant.

## Utiliser les styles

**Sans bundler** (site statique, CMS, templates serveur) : liez le CSS compilé par `pnpm build`.

```html
<link rel="stylesheet" href="/css/strateo.min.css" />
```

**Avec un bundler** (Vite, React, Vue, Svelte, Astro, Next.js, Nuxt…) : ajoutez `sass-embedded` en
dépendance de développement, puis importez le point d'entrée une seule fois, depuis le fichier
d'entrée de l'application. Le bundler compile le SCSS avec le reste.

```ts
import './scss/main.scss'; // ou le chemin relatif vers src/scss/main.scss
```

| Outil            | Où importer `main.scss`                                     |
| ---------------- | ----------------------------------------------------------- |
| Vite, React, Vue | `src/main.ts` (ou `main.tsx`, `main.js`)                    |
| Next.js          | `app/layout.tsx` (App Router)                               |
| Nuxt             | `css: ['~/scss/main.scss']` dans `nuxt.config.ts`           |
| Astro            | Le layout principal : `import '../scss/main.scss';`         |
| SvelteKit        | `src/routes/+layout.svelte` : `import '../scss/main.scss';` |

Pour ajouter ces styles à un projet existant, suivez [MIGRATION.md](MIGRATION.md).

## Agents de code

Les trois skills de travail courant sont dans `.agents/skills/` : `create-component`,
`manage-design-tokens` et `compose-layout`. Un agent compatible les charge selon la tâche. Les autres
agents peuvent lire directement les fichiers `SKILL.md` référencés dans `AGENTS.md`. Les règles et les
vérifications d'`AGENTS.md` restent obligatoires.

## Documentation

- [Démarrer](https://ymtech-labs.github.io/strateo-starter/guide/getting-started)
- [Personnalisation des tokens](https://ymtech-labs.github.io/strateo-starter/guide/customization)
- [Garde-fous Stylelint](https://ymtech-labs.github.io/strateo-starter/guide/linting)
- [Référence des fonctions](https://ymtech-labs.github.io/strateo-starter/reference/functions) et
  [des mixins](https://ymtech-labs.github.io/strateo-starter/reference/mixins)
