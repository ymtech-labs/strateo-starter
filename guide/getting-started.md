---
url: /strateo-starter/guide/getting-started.md
---
# Démarrer

Strateo CSS ne s'installe pas comme une dépendance : on **crée un projet à partir du starter**, puis tout
le code appartient au projet. Les tokens, les composants d'exemple et même `AGENTS.md` sont là pour
être modifiés.

## Prérequis

| Outil                                         | Version                 |
| --------------------------------------------- | ----------------------- |
| [Node.js](https://nodejs.org/)                | 22 ou +                 |
| [pnpm](https://pnpm.io/)                      | 10                      |
| [Dart Sass](https://sass-lang.com/dart-sass/) | 2 (`@use` / `@forward`) |

`corepack enable` active la bonne version de pnpm depuis Node.js. Dart Sass est installé par
`pnpm install`.

::: warning SCSS moderne uniquement
Le starter utilise exclusivement le système de modules (`@use`, `@forward`, `sass:map`…). LibSass,
`node-sass` et l'API legacy de Sass ne sont pas supportés.
:::

## 1. Créer le projet

Un projet part du dépôt public [`ymtech-labs/strateo-starter`](https://github.com/ymtech-labs/strateo-starter).
Il ne contient que ce qui sert au projet : les sources SCSS, `AGENTS.md`, la configuration Stylelint et
Prettier, et un `package.json` minimal. La documentation et les tests qui maintiennent Strateo n'y
sont pas.

**En ligne de commande**, avec [degit](https://github.com/Rich-Harris/degit), qui copie les fichiers
sans l'historique Git :

```sh
pnpm dlx degit ymtech-labs/strateo-starter mon-projet
cd mon-projet
git init
```

**Depuis GitHub**, le bouton **Use this template** de `strateo-starter` crée un nouveau dépôt avec ces
mêmes fichiers et un historique vierge.

Dans les deux cas, installez ensuite les dépendances :

```sh
pnpm install
```

Puis renommez le projet dans `package.json` et commitez le `pnpm-lock.yaml` créé par l'installation.

## 2. Vérifier que tout est au vert

Avant toute modification, les commandes du projet doivent passer :

```sh
pnpm lint      # Stylelint + Prettier
pnpm build     # dist/strateo.css et dist/strateo.min.css
```

Toutes les commandes sont détaillées dans [Commandes](./commands).

## 3. Les premières étapes

### Adapter les tokens

Les valeurs par défaut sont neutres. Remplacez-les **directement dans `src/scss/settings/`** : cette
copie appartient au projet, il n'y a rien à surcharger depuis l'extérieur.

| Fichier             | Maps à adapter                                                  |
| ------------------- | --------------------------------------------------------------- |
| `_colors.scss`      | `$-default-colors`, `$-default-colors-dark` (thème sombre)      |
| `_typography.scss`  | Familles, graisses, interlignages, tailles de texte             |
| `_spacing.scss`     | Échelle d'espacement, pas générés pour les utilitaires          |
| `_tokens.scss`      | Rayons, ombres, largeurs de conteneur, durées, courbes, z-index |
| `_breakpoints.scss` | Breakpoints mobile-first                                        |
| `_config.scss`      | Préfixe optionnel, thème sombre, bornes des tailles fluides     |

Commencez par la couleur `primary` et la typographie : ce sont elles qui donnent l'identité du projet.
Chaque couleur a besoin d'une valeur claire et d'une valeur sombre, avec un contraste d'au moins
4,5:1 pour le texte dans les deux thèmes. Le détail est dans [Personnalisation](./customization).

### Relire `AGENTS.md`

[`AGENTS.md`](./coding-agents) est le fichier que vos agents de code liront avant chaque tâche.
Relisez-le une fois, puis complétez-le avec ce qui est propre au projet : vocabulaire du domaine,
composants maison, conventions d'équipe. Gardez ses règles de base, que le lint vérifie.

### Supprimer ce qui ne sert pas

Les composants fournis sont des exemples. Pour retirer `accordion`, par exemple, supprimez
`src/scss/components/_accordion.scss` et sa ligne dans `src/scss/components/_index.scss`.

Supprimez aussi `MIGRATION.md` et la section d'`AGENTS.md` qui y renvoie : ils ne servent qu'à ajouter
Strateo à un projet existant.

Relancez `pnpm lint` et `pnpm build` après chaque suppression.

## 4. Utiliser le CSS dans l'application

Le starter n'impose aucune chaîne de build, ni aucun framework : il n'existe pas de variante React ou
Vue, parce que seule la ligne d'import change.

### CSS compilé

Pour un site statique, un thème de CMS ou des templates serveur, `pnpm build` produit un fichier
autonome à lier dans les pages :

```html
<link rel="stylesheet" href="/css/strateo.min.css" />
```

`pnpm dev` le recompile à chaque modification de `src/scss`.

### Avec un bundler

Si l'application vit dans le même dépôt (Vite, React, Vue, Svelte, Astro, Next.js, Nuxt…), installez
le compilateur Sass du bundler, puis importez le point d'entrée une seule fois, depuis le fichier
d'entrée de l'application :

```sh
pnpm add -D sass-embedded
```

```ts [src/main.ts]
import './scss/main.scss';
```

| Outil            | Où importer `main.scss`                                     |
| ---------------- | ----------------------------------------------------------- |
| Vite, React, Vue | `src/main.ts` (ou `main.tsx`, `main.js`)                    |
| Next.js          | `app/layout.tsx` (App Router)                               |
| Nuxt             | `css: ['~/scss/main.scss']` dans `nuxt.config.ts`           |
| Astro            | Le layout principal : `import '../scss/main.scss';`         |
| SvelteKit        | `src/routes/+layout.svelte` : `import '../scss/main.scss';` |

Les composants du projet s'écrivent dans `src/scss/components/` et se déclarent dans son `_index.scss`,
comme les exemples (voir [`AGENTS.md`](./coding-agents)).

### Dans un projet existant

Pour ajouter Strateo à un projet qui a déjà des styles, suivez
[`MIGRATION.md`](https://github.com/ymtech-labs/strateo-starter/blob/main/MIGRATION.md), livré avec
le starter. Il explique quels fichiers copier, comment régler les tokens sur les valeurs du site, comment
isoler l'ancien CSS dans un layer `legacy`, puis comment le remplacer un composant à la fois, sans casser
le site entre deux étapes. Si un agent fait la migration, il vous pose ses questions avant de commencer.

Si le projet garde durablement ses propres styles et n'utilise Strateo qu'à côté, copiez depuis
`strateo-starter` (par exemple avec `pnpm dlx degit ymtech-labs/strateo-starter strateo-tmp`) :

* `src/scss/`, par exemple dans `src/styles/strateo/` ;
* `stylelint/`, `stylelint.config.js`, et les dépendances Stylelint de `package.json` ;
* `AGENTS.md`, en adaptant ses chemins.

Déclarez ensuite le dossier parent comme chemin de chargement, pour écrire `@use "strateo/..."` depuis
n'importe quel fichier :

```ts [vite.config.ts]
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [fileURLToPath(new URL('./src/styles', import.meta.url))],
      },
    },
  },
});
```

```scss [src/styles/main.scss]
@use 'strateo/main';

// Les styles du projet, avec les fonctions et mixins du starter.
@use 'strateo/tools' as *;

.hero {
  padding-block: spacing(16);
  color: color(primary);
}
```

Sans bundler, le compilateur Sass prend la même option : `sass --load-path=src/styles …`. Si le projet
garde ses propres styles d'éléments ou n'a besoin que de quelques couches, voir
[Imports à la carte](./selective-imports).

## Avec ou sans préfixe ?

Les noms du starter (`.card`, `.button`, `.badge`, `--color-primary`…) sont volontairement courts et
courants. Si la page charge déjà d'autres styles, deux `.card` peuvent s'appliquer au même élément et
se mélanger. Le préfixe optionnel `$prefix` ajoute un espace de noms à tout le CSS pour l'éviter.

| Votre situation                                                               | Choix            |
| ----------------------------------------------------------------------------- | ---------------- |
| Nouveau projet, Strateo est la seule base CSS                                 | **Sans préfixe** |
| Projet existant migré vers Strateo avec `MIGRATION.md`                        | **Sans préfixe** |
| Projet existant qui garde son propre CSS, ou une autre librairie (Bootstrap…) | **Avec préfixe** |
| Thème de CMS (WordPress, Drupal…), widget intégré chez un tiers               | **Avec préfixe** |
| Micro-frontends qui partagent la même page                                    | **Avec préfixe** |

Pour l'activer, donnez une valeur à `$prefix` dans `src/scss/settings/_config.scss`. Elle doit se
terminer par un tiret, par exemple `'st-'`.

### Ce qui change

Le préfixe s'ajoute devant chaque classe (objets, composants, utilitaires) et chaque custom property
publique (tokens et variables des objets) :

| Sans préfixe              | Avec `$prefix: 'st-'`           |
| ------------------------- | ------------------------------- |
| `.card`, `.card__title`   | `.st-card`, `.st-card__title`   |
| `.button--outline`        | `.st-button--outline`           |
| `.o-grid`, `.o-stack--lg` | `.st-o-grid`, `.st-o-stack--lg` |
| `.u-mt-4`, `.u-hidden`    | `.st-u-mt-4`, `.st-u-hidden`    |
| `var(--color-primary)`    | `var(--st-color-primary)`       |
| `--o-grid-min`            | `--st-o-grid-min`               |

Ne changent pas : les styles des éléments HTML (`h1`, `a`, `input`…), l'attribut `data-theme`, et les
variables internes des composants (`--button-bg`, `--badge-color`), déjà isolées sur l'élément du
composant.

Dans le SCSS, rien ne change : les sélecteurs s'écrivent `.#{s.$prefix}card`, et `color(primary)`,
`spacing(4)` ou `token(radius, md)` renvoient automatiquement la variable préfixée. Seul le HTML
utilise le nom compilé :

```html
<article class="st-card st-card--featured st-u-mb-6">
  <div class="st-card__body st-o-stack">
    <h3 class="st-card__title">Titre</h3>
    <a class="st-button st-button--outline" href="#">Lire</a>
  </div>
</article>
```

## Vérifier dans le navigateur

Les tokens sont émis sur `:root`. Dans la console du navigateur :

```js
getComputedStyle(document.documentElement).getPropertyValue('--spacing-4'); // "1rem" (ou '--st-spacing-4' avec le préfixe)
```

## Étapes suivantes

* Comprendre [l'architecture](./architecture) et ses cascade layers.
* Lire les [garde-fous Stylelint](./linting) que le lint applique.
* Parcourir les [fonctions](../reference/functions) et les [mixins](../reference/mixins).
