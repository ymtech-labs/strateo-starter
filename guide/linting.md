---
url: /strateo-starter/guide/linting.md
---
# Garde-fous Stylelint

Strateo CSS transforme ses conventions en vérifications [Stylelint](https://stylelint.io/) : un écart
échoue à `pnpm lint`, qu'il vienne d'une personne ou d'un agent de code. C'est le garde-fou qui rend
les règles d'[`AGENTS.md`](./coding-agents) vérifiables plutôt que déclaratives.

Les règles communes sont dans `stylelint/index.js`. `stylelint.config.js` les étend et contient ce qui
est propre au projet : ordre des propriétés, conventions de nommage SCSS, couches autorisées à contenir
des valeurs brutes.

## Ce qui est vérifié

| Règle                                      | Effet                                                                                                                                   |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `selector-class-pattern`                   | Nommage BEM (`block__element--modifier`), préfixe facultatif `o-` ou `u-`, classes d'état `is-*` et `has-*`                             |
| `scale-unlimited/declaration-strict-value` | Un token pour les couleurs, espacements, rayons, ombres, polices, tailles de texte, durées et `z-index`                                 |
| `at-rule-disallowed-list`                  | Pas de `@import` SCSS : uniquement `@use` et `@forward`                                                                                 |
| `strateo/layer-index`                      | Dans le `_index.scss` d'une couche, rien hors du bloc `@layer` : un composant déclaré après l'accolade passerait devant les utilitaires |
| `selector-max-id`                          | Aucun sélecteur d'identifiant                                                                                                           |
| `selector-max-compound-selectors`          | Trois sélecteurs composés au plus                                                                                                       |
| `max-nesting-depth`                        | Trois niveaux d'imbrication au plus (hors `@include`, `@media`, `@container`, `@supports`)                                              |
| `declaration-no-important`                 | Avertissement sur `!important`                                                                                                          |
| `stylelint-config-standard-scss`           | Règles CSS et SCSS modernes, sans règles de mise en forme : [Prettier](https://prettier.io/) s'occupe du formatage                      |

Un token, c'est une variable SCSS, une custom property ou une fonction : `spacing(4)`, `color(primary)`,
`token(radius, md)`, `var(--spacing-4)`, `calc()`… Les valeurs neutres restent permises : `0`, `auto`,
`none`, `normal`, `currentcolor`, `transparent` et les mots-clés globaux (`inherit`, `unset`…). Les
raccourcis sont dépliés : `padding: 0 spacing(4)` passe, `padding: 0 18px` échoue.

```scss
// ✗ Refusé
.ProductCard {
  padding: 18px;
  border-radius: 9px;
  background: #f8f8f8;
}

// ✓ Accepté
.product-card {
  padding: spacing(4);
  border-radius: token(radius, md);
  background: color(surface);

  &__title {
    font-weight: token(font-weight, semibold);
  }
}
```

Tout est déjà en place dans un projet créé à partir de Strateo : il n'y a rien à installer.

```sh
pnpm lint            # Stylelint + Prettier
pnpm lint:styles:fix # corrige ce que Stylelint sait corriger
```

## Adapter la configuration

Chaque règle se surcharge dans `stylelint.config.js`. Par exemple, pour autoriser des valeurs brutes
dans un dossier de styles tiers, ajoutez une entrée à `overrides` :

```js [stylelint.config.js]
{
  files: ['src/scss/vendor/**/*.scss'],
  rules: { 'scale-unlimited/declaration-strict-value': null },
},
```

Les couches `settings`, `tools` et `generic` sont déjà exemptées de la règle des tokens : elles
définissent et émettent les tokens, donc leurs valeurs brutes sont attendues.

Pour une exception ponctuelle, désactivez la règle sur une ligne, avec la raison :

```scss
code {
  // Relative au texte qui l'entoure, pas un palier de l'échelle typographique.
  // stylelint-disable-next-line scale-unlimited/declaration-strict-value
  font-size: 0.9em;
}
```

Une exception ne sert que pour une valeur qui n'est pas une décision de design. Pour une couleur ou un
espacement manquant, ajoutez plutôt le token dans `src/scss/settings/`.

`stylelint/index.js` exporte aussi `BEM_CLASS_PATTERN` et `TOKEN_PROPERTIES`, pour réutiliser le motif
de nommage ou la liste des propriétés dans une règle personnalisée.
