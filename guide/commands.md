---
url: /strateo-starter/guide/commands.md
---
# Commandes

Un projet créé à partir de `strateo-starter` a les commandes des deux premières sections. Les tests et
la documentation servent à maintenir Strateo lui-même : ils vivent dans le dépôt de maintenance et ne
sont pas copiés dans les projets.

```sh
pnpm install
```

## Compiler le CSS

| Commande     | Effet                                                                                    |
| ------------ | ---------------------------------------------------------------------------------------- |
| `pnpm dev`   | Recompile `dist/strateo.css` à chaque modification de `src/scss`                         |
| `pnpm build` | Génère `dist/strateo.css` (lisible, avec source map) et `dist/strateo.min.css` (minifié) |

Le dossier `dist/` n'est pas versionné.

## Qualité du code

| Commande               | Effet                                                                      |
| ---------------------- | -------------------------------------------------------------------------- |
| `pnpm lint`            | Lance `lint:styles` puis `format:check` : à exécuter avant chaque commit   |
| `pnpm lint:styles`     | Vérifie le SCSS avec Stylelint (nommage BEM, tokens, ordre des propriétés) |
| `pnpm lint:styles:fix` | Corrige automatiquement ce que Stylelint sait corriger                     |
| `pnpm format`          | Formate tous les fichiers avec Prettier                                    |
| `pnpm format:check`    | Vérifie le formatage sans modifier les fichiers                            |

::: tip Nommage et tokens vérifiés
Stylelint refuse toute classe qui ne suit pas `block__element--modifier`, avec un préfixe facultatif `o-`
(objets) ou `u-` (utilitaires), ainsi que les valeurs en dur là où un token existe. Une faute échoue donc
dès `pnpm lint`. Voir [Garde-fous Stylelint](./linting).
:::

## Maintenir Strateo

Le dépôt de maintenance contient le starter dans `template/`, et autour de lui les tests, la
documentation et la CI. Les commandes se lancent à sa racine : `pnpm install` installe l'outillage et
`template/` ensemble, et `pnpm lint` ou `pnpm build` s'appliquent à `template/`. À chaque push sur
`main`, le contenu de `template/` est copié dans `strateo-starter`.

### Tests

Les tests tournent avec [Playwright](https://playwright.dev/) sur des pages dédiées, une par
composant, dans `tests/fixtures/`. Le CSS est compilé depuis `template/src/scss` au lancement : pas besoin de
`pnpm build` avant.

| Commande                  | Effet                                                                           |
| ------------------------- | ------------------------------------------------------------------------------- |
| `pnpm test:install`       | Télécharge Chromium pour Playwright (une fois par version)                      |
| `pnpm test:a11y`          | Audit axe-core (WCAG 2.2 AA) et comportements clavier, en thème clair et sombre |
| `pnpm test:visual`        | Compare des captures des composants aux références, dans Docker                 |
| `pnpm test:visual:update` | Régénère les références après une modification visuelle voulue                  |
| `pnpm test`               | Lance toutes les suites (c'est ce que fait la CI)                               |
| `pnpm test:report`        | Ouvre le rapport HTML du dernier lancement (captures, différences, traces)      |

La première fois, et après chaque mise à jour de `@playwright/test`, installez le navigateur utilisé
par Playwright avec `pnpm test:install`. Sans lui, tous les tests échouent avec « Executable doesn't
exist ».

#### Accessibilité

`tests/a11y/` vérifie, sur desktop et mobile :

* l'audit **axe-core** aux niveaux WCAG 2.0, 2.1 et 2.2 A et AA (contrastes compris), en clair et en
  sombre, y compris la modale ouverte et le menu mobile ouvert ;
* un **focus visible** sur chaque élément atteint avec Tab : contour d'au moins 2px, contrasté à 3:1
  avec le fond ;
* la **modale** : focus déplacé dans la fenêtre, page inerte, fermeture par Échap, par le bouton et
  par un clic sur l'arrière-plan, focus rendu au déclencheur ;
* le **menu mobile** : ouverture au clavier, liens atteignables, fermeture par Échap ;
* les **formulaires** : chaque champ a un nom accessible, l'aide et l'erreur sont annoncées.

#### Régression visuelle

`tests/visual/` capture chaque composant (modifiers principaux, thèmes clair et sombre, desktop
1280px et mobile 390px) ainsi que quelques états : focus clavier, modale ouverte, menu mobile ouvert.
Les références sont dans `tests/visual/__screenshots__/` et la comparaison se fait au pixel près.

Le rendu des polices varie d'un système à l'autre : les captures sont donc toujours produites et
comparées dans l'image Docker officielle de Playwright, la même que la CI. `pnpm test:visual` la
lance pour vous (Docker requis) ; hors Docker et hors CI, la suite visuelle est ignorée.

::: tip Après une modification visuelle voulue
Lancez `pnpm test:visual:update`, vérifiez les images modifiées dans le diff, puis commitez-les avec
le changement de SCSS. En cas d'échec en CI, le rapport Playwright (captures attendue, obtenue et
différence) est disponible dans les artefacts du job.
:::

Les options de Playwright passent après la commande : `pnpm test:visual --grep modal`.

### Documentation

| Commande            | Effet                                                                      |
| ------------------- | -------------------------------------------------------------------------- |
| `pnpm docs:dev`     | Lance ce site en local avec rechargement à chaud (`http://localhost:5173`) |
| `pnpm docs:build`   | Génère le site statique dans `docs/.vitepress/dist`                        |
| `pnpm docs:preview` | Sert le site généré, pour le vérifier avant publication                    |

La documentation compile le starter directement depuis `template/src/scss` : les tableaux de tokens et les
exemples se mettent à jour dès que vous modifiez une valeur, sans étape manuelle.

La CI la publie sur la branche `gh-pages` de `strateo-starter`, servie par GitHub Pages sous
`/strateo-starter/`. Pour générer le site sous un sous-chemin, définissez `DOCS_BASE` au moment du
build :

```sh
DOCS_BASE=/strateo-starter/ pnpm docs:build
```
