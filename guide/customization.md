---
url: /strateo-starter/guide/customization.md
---
# Personnalisation

Le starter est neutre : sa palette et ses échelles sont des valeurs de départ, à remplacer pour chaque
projet. Deux niveaux de personnalisation existent.

| Niveau          | Quand ?                                                      | Comment                           |
| --------------- | ------------------------------------------------------------ | --------------------------------- |
| **Compilation** | Identité du projet, échelles, breakpoints                    | Maps SCSS de `src/scss/settings/` |
| **Exécution**   | Thème par section, réglage dynamique, préférence utilisateur | Custom properties CSS             |

## Configurer les settings

Dans un projet créé à partir du starter, **modifiez directement les valeurs par défaut** de
`src/scss/settings/` : `$-default-colors` dans `_colors.scss`, `$-default-spacing` dans `_spacing.scss`,
et ainsi de suite. Cette copie appartient au projet, et c'est là que vos agents de code iront lire les
tokens. Par exemple, pour la couleur principale (extrait, les autres rôles restent dans la map) :

```scss [src/scss/settings/_colors.scss]
$-default-colors: (
  primary: #0f766e,
  primary-contrast: #fff,
);
```

### Depuis un autre projet

Quand les sources sont copiées dans un projet existant (voir
[Démarrer](./getting-started#dans-un-projet-existant)), on peut aussi les laisser intactes et les
configurer de l'extérieur. Chargez `strateo/settings` avec vos valeurs **avant** `strateo/main`. Les
maps sont fusionnées avec les valeurs par défaut : vous ne déclarez que ce qui change.

```scss
@use 'strateo/settings' with (
  $colors: (
    primary: #0f766e,
    primary-contrast: #fff,
  ),
  $colors-dark: (
    primary: #5eead4,
    primary-contrast: #042f2e,
  ),
  $spacing: (
    24: 6rem,
  ),
  $breakpoints: (
    '2xl': 96em,
  ),
  $enable-dark-theme: true
);
@use 'strateo/main';
```

Les exemples suivants utilisent cette syntaxe ; dans le starter, reportez les mêmes valeurs dans les
maps de `settings/`.

::: warning Ordre de chargement
Le compilateur Sass n'accepte la configuration d'un module qu'au premier chargement. Le
`@use … with` doit donc être le premier chargement de `strateo/settings` dans la compilation, avant
`strateo/main` et avant tout fichier qui utilise `strateo/tools`.
:::

### Variables disponibles

| Variable                 | Type   | Défaut                | Rôle                                                            |
| ------------------------ | ------ | --------------------- | --------------------------------------------------------------- |
| `$colors`                | Map    |                       | Rôles de couleur du thème clair (`primary`, `text`, `surface`…) |
| `$colors-dark`           | Map    |                       | Valeurs sombres des rôles qui changent                          |
| `$spacing`               | Map    |                       | Échelle d'espacement, base 4px (`4` = `1rem`)                   |
| `$utility-spacing-steps` | List   | `(0, 2, 4, 6, 8, 12)` | Paliers d'espacement des utilitaires `u-`                       |
| `$radii`                 | Map    |                       | Rayons de bordure                                               |
| `$shadows`               | Map    |                       | Ombres                                                          |
| `$font-families`         | Map    |                       | Piles de polices `base`, `heading`, `mono`                      |
| `$font-sizes`            | Map    |                       | Échelle typographique, paires `(min, max)` en px                |
| `$font-weights`          | Map    |                       | Graisses                                                        |
| `$line-heights`          | Map    |                       | Interlignages                                                   |
| `$containers`            | Map    |                       | Largeurs maximales des conteneurs                               |
| `$durations`             | Map    |                       | Durées de transition                                            |
| `$easings`               | Map    |                       | Courbes d'accélération                                          |
| `$z-indexes`             | Map    |                       | Couches de z-index nommées                                      |
| `$breakpoints`           | Map    |                       | Breakpoints viewport, mobile-first                              |
| `$container-breakpoints` | Map    |                       | Breakpoints des container queries                               |
| `$root-font-size`        | Number | `16px`                | Base de conversion de `rem()`                                   |
| `$fluid-min-viewport`    | Number | `320px`               | Début de l'interpolation de `fluid()`                           |
| `$fluid-max-viewport`    | Number | `1280px`              | Fin de l'interpolation de `fluid()`                             |
| `$enable-dark-theme`     | Bool   | `true`                | Émet les couleurs sombres avec `light-dark()`                   |

Les valeurs par défaut de chaque map sont listées dans [Design tokens](../reference/tokens).

### Tailles de texte fluides

Chaque taille est une paire `(min, max)` en pixels. Deux valeurs égales donnent une taille fixe, deux
valeurs différentes une taille fluide entre `$fluid-min-viewport` et `$fluid-max-viewport`.

```scss
@use 'strateo/settings' with (
  $font-sizes: (
    '5xl': (
      48px,
      80px,
    ),
    // clamp() de 3rem à 5rem
    'caption': (
      13px,
      13px,
    ),
    // 0.8125rem fixe
  )
);
```

## Thème sombre

Avec `$enable-dark-theme: true` (par défaut), chaque couleur qui possède une valeur sombre est émise avec
[`light-dark()`](https://developer.mozilla.org/fr/docs/Web/CSS/color_value/light-dark) :

```css
--color-primary: light-dark(oklch(50% 0.13 255deg), oklch(72% 0.12 255deg));
```

Le thème suit les préférences du système. L'attribut `data-theme` le force sur n'importe quel sous-arbre :

```html demo
<div style="display: flex; gap: var(--spacing-4)">
  <div
    data-theme="light"
    style="flex: 1; padding: var(--spacing-4); border-radius: var(--radius-md); background: var(--color-surface); color: var(--color-text)"
  >
    <strong style="color: var(--color-primary)">data-theme="light"</strong>
    <p style="margin: var(--spacing-2) 0 0; color: var(--color-text-muted)">Toujours clair.</p>
  </div>
  <div
    data-theme="dark"
    style="flex: 1; padding: var(--spacing-4); border-radius: var(--radius-md); background: var(--color-surface); color: var(--color-text)"
  >
    <strong style="color: var(--color-primary)">data-theme="dark"</strong>
    <p style="margin: var(--spacing-2) 0 0; color: var(--color-text-muted)">Toujours sombre.</p>
  </div>
</div>
```

Pour un projet uniquement clair, désactivez-le :

```scss
@use 'strateo/settings' with (
  $enable-dark-theme: false
);
```

## Surcharger à l'exécution

Les tokens étant des custom properties, une valeur peut être modifiée pour une section, sans
recompiler :

```html demo
<div style="display: grid; gap: var(--spacing-3)">
  <p
    style="margin: 0; padding: var(--spacing-3); border-radius: var(--radius-md); background: var(--color-primary); color: var(--color-primary-contrast)"
  >
    Couleur primaire par défaut
  </p>
  <div style="--color-primary: oklch(55% 0.15 150deg)">
    <p
      style="margin: 0; padding: var(--spacing-3); border-radius: var(--radius-md); background: var(--color-primary); color: var(--color-primary-contrast)"
    >
      Couleur primaire surchargée sur cette section
    </p>
  </div>
</div>
```

```css
/* Dans votre CSS */
.promo {
  --color-primary: oklch(55% 0.15 150deg);
}
```

::: tip Compilation ou exécution ?
Utilisez la configuration SCSS pour l'identité du projet : les valeurs sont vérifiées à la compilation.
Réservez la surcharge des custom properties aux variations locales ou dynamiques.
:::
