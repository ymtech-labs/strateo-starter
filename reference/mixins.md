---
url: /strateo-starter/reference/mixins.md
---
# Mixins

Les mixins sont exposés par le module `tools`. Le starter ne fournit que des mixins qui regroupent
plusieurs déclarations ou génèrent des règles : aucun ne se contente de recopier une propriété CSS.

```scss
@use 'strateo/tools' as *;
```

| Mixin                                                  | Rôle                                                  |
| ------------------------------------------------------ | ----------------------------------------------------- |
| [`media-up($from)`](#media-up)                         | Media query à partir d'un breakpoint                  |
| [`media-down($until)`](#media-down)                    | Media query en dessous d'un breakpoint                |
| [`media-between($from, $until)`](#media-between)       | Media query entre deux breakpoints                    |
| [`container-up($from, $name)`](#container-up)          | Container query                                       |
| [`visually-hidden`](#visually-hidden)                  | Masque visuellement, reste lisible au lecteur d'écran |
| [`focus-ring`](#focus-ring)                            | Indicateur de focus clavier                           |
| [`utilities($name, $properties, $values)`](#utilities) | Génère des classes `u-*`                              |

## Responsive

Le starter est mobile-first : on écrit les styles du petit écran, puis on les enrichit à partir d'un
breakpoint. Les media queries utilisent la syntaxe range (`width >= 48em`).

### media-up()

Applique les styles à partir d'un breakpoint (inclus). C'est le mixin à utiliser par défaut.

```scss
.card {
  padding: spacing(4);

  @include media-up(md) {
    padding: spacing(8);
  }
}
```

```css
.card {
  padding: var(--spacing-4);
}
@media (width >= 48em) {
  .card {
    padding: var(--spacing-8);
  }
}
```

Une longueur fonctionne aussi pour un cas isolé : `@include media-up(700px) { … }`.

### media-down()

Applique les styles en dessous d'un breakpoint (exclu). À utiliser avec parcimonie.

```scss
.navigation__label {
  @include media-down(md) {
    display: none;
  } // @media (width < 48em)
}
```

### media-between()

Applique les styles entre deux breakpoints : `$from` inclus, `$until` exclu.

```scss
.grid {
  @include media-between(md, lg) {
    grid-template-columns: repeat(2, 1fr);
  } // @media (48em <= width < 64em)
}
```

### container-up()

Applique les styles quand le conteneur atteint une taille. À réserver aux composants dont la mise en
page dépend de la place disponible plutôt que de l'écran. Le conteneur doit déclarer
`container-type: inline-size`.

| Paramètre | Type             | Défaut | Description                                   |
| --------- | ---------------- | ------ | --------------------------------------------- |
| `$from`   | String | Number |        | Clé de `$container-breakpoints` ou longueur   |
| `$name`   | String           | `null` | Nom du conteneur ciblé (le plus proche sinon) |

```scss
.card-list {
  container: card-list / inline-size;
}

.card {
  @include container-up(md, card-list) {
    display: grid;
    grid-template-columns: 1fr 2fr;
  }
}
```

```css
@container card-list (width >= 40rem) {
  .card {
    display: grid;
    grid-template-columns: 1fr 2fr;
  }
}
```

## Accessibilité

### visually-hidden

Masque un élément visuellement tout en le laissant accessible aux technologies d'assistance. Avec
`$focusable: true`, l'élément reprend sa place dans la page au focus. Pour un lien d'évitement, utilisez
plutôt le composant [Skip link](../components/skip-link), qui passe au-dessus d'un en-tête fixe.

| Paramètre    | Type | Défaut  |
| ------------ | ---- | ------- |
| `$focusable` | Bool | `false` |

```scss
.navigation__label {
  @include visually-hidden;
}
```

### focus-ring

Indicateur de focus cohérent, affiché uniquement pour la navigation au clavier (`:focus-visible`).
Le starter l'applique déjà à tous les éléments dans `elements/_focus.scss` : ne l'incluez dans un
composant que pour adapter sa couleur ou son décalage, par exemple vers l'intérieur quand le parent
masque ce qui dépasse.

| Paramètre | Type   | Défaut         |
| --------- | ------ | -------------- |
| `$color`  | Color  | `color(focus)` |
| `$offset` | Number | `2px`          |

```scss
.accordion__summary {
  @include focus-ring($offset: -2px);
}

.button--danger {
  @include focus-ring(color(danger));
}
```

## Génération

### utilities()

Génère un jeu contrôlé de classes `.u-{name}-{key}` à partir d'une map explicite : seules les valeurs
listées produisent une classe. La cascade layer `utilities` l'emporte déjà sur les composants : le
`!important` est donc optionnel, à réserver aux cas où un utilitaire doit aussi battre les styles du
projet écrits hors layer.

| Paramètre     | Type           | Défaut  | Description                     |
| ------------- | -------------- | ------- | ------------------------------- |
| `$name`       | String         |         | Infixe de la classe, ex. `mt`   |
| `$properties` | String | List |         | Une ou plusieurs propriétés CSS |
| `$values`     | Map            |         | Clé de classe => valeur         |
| `$important`  | Bool           | `false` | Ajoute `!important`             |

```scss
@include utilities(
  mt,
  margin-block-start,
  (
    2: spacing(2),
    4: spacing(4),
  )
);
@include utilities(
  px,
  (padding-inline-start, padding-inline-end),
  (
    4: spacing(4),
  )
);
```

```css
.u-mt-2 {
  margin-block-start: var(--spacing-2);
}
.u-mt-4 {
  margin-block-start: var(--spacing-4);
}
.u-px-4 {
  padding-inline-start: var(--spacing-4);
  padding-inline-end: var(--spacing-4);
}
```

::: warning Garder un jeu restreint
Ne générez que les valeurs dont un projet a réellement besoin. Si une même combinaison d'utilitaires
revient, elle appartient à un composant BEM.
:::
