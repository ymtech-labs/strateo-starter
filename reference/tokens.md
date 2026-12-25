---
url: /strateo-starter/reference/tokens.md
---

# Design tokens

Chaque token est défini dans une map de `settings/`, émis en custom property sur `:root`
(`--{groupe}-{nom}`) et accessible en SCSS avec [`token()`](./functions#token) ou un raccourci.
Les tableaux ci-dessous sont générés à partir du starter compilé : ils montrent toujours les valeurs
réelles.

Les tableaux interactifs de cette page ne figurent pas dans sa version Markdown. La liste complète des
tokens, avec leur custom property, leur appel SCSS et leur valeur par défaut, est publiée au format JSON
dans `tokens.json`, à la racine de ce site.

```scss
@use 'strateo/tools' as *;

.alert {
  padding: spacing(4); // var(--spacing-4)
  border-radius: token(radius, md); // var(--radius-md)
  color: color(text); // var(--color-text)
  transition: opacity token(duration, base); // var(--duration-base)
}
```

Pour modifier ou ajouter des valeurs, voir [Personnalisation](../guide/customization). Pour essayer
des valeurs en direct, ouvrez « Essayer en direct » sous les couleurs, les espacements et les rayons,
ou le [Playground](../playground) complet.

## Couleurs

Rôles sémantiques neutres, à remplacer par l'identité de chaque projet. Les aperçus suivent le thème
clair ou sombre de cette documentation. Map : `$colors` et `$colors-dark`.

## Espacements

Base de 4px : la clé est un multiple de la base, `spacing(4)` vaut `1rem`. Map : `$spacing`.

## Rayons

Map : `$radii`.

## Ombres

Map : `$shadows`.

## Polices

Map : `$font-families`.

## Tailles de texte

Les tailles fluides utilisent `clamp()` entre 320px et 1280px de large. Map : `$font-sizes`.

## Graisses

Map : `$font-weights`.

## Interlignages

Map : `$line-heights`.

## Conteneurs

Largeurs maximales des conteneurs. Map : `$containers`.

## Durées

Survolez une ligne pour voir l'animation. Map : `$durations`.

## Courbes d'accélération

Map : `$easings`.

## Z-index

Des couches nommées plutôt que des nombres arbitraires : `z(modal)`. Map : `$z-indexes`.

## Breakpoints

Les breakpoints ne sont pas des custom properties (elles ne fonctionnent pas dans les media queries).
Ils s'utilisent avec les mixins [`media-up()`](./mixins#media-up) et [`container-up()`](./mixins#container-up).

| Clé  | Viewport (`$breakpoints`) | Container (`$container-breakpoints`) |
| ---- | ------------------------- | ------------------------------------ |
| `sm` | `36em` (576px)            | `24rem` (384px)                      |
| `md` | `48em` (768px)            | `40rem` (640px)                      |
| `lg` | `64em` (1024px)           | `56rem` (896px)                      |
| `xl` | `80em` (1280px)           |                                      |
