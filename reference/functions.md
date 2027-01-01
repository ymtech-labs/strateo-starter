---
url: /strateo-starter/reference/functions.md
---
# Fonctions

Les fonctions sont exposées par le module `tools`. Elles ne génèrent aucun CSS.

```scss
@use 'strateo/tools' as *;
```

| Fonction                          | Retour                                            |
| --------------------------------- | ------------------------------------------------- |
| [`rem($value)`](#rem)             | Conversion px vers rem                            |
| [`fluid($min, $max)`](#fluid)     | Taille fluide avec `clamp()`                      |
| [`token($group, $name)`](#token)  | `var(--{group}-{name})`, vérifié à la compilation |
| [`color($name)`](#color)          | `var(--color-{name})`                             |
| [`spacing($step)`](#spacing)      | `var(--spacing-{step})`                           |
| [`z($layer)`](#z)                 | `var(--z-{layer})`                                |
| [`breakpoint($key)`](#breakpoint) | Valeur brute d'un breakpoint                      |

## rem()

Convertit une valeur en pixels en rem, à partir de `$root-font-size` (16px par défaut). Un nombre sans
unité est traité comme des pixels, une valeur déjà en rem est renvoyée telle quelle.

| Paramètre | Type   | Description                         |
| --------- | ------ | ----------------------------------- |
| `$value`  | Number | Valeur en `px`, `rem` ou sans unité |

```scss
.icon {
  width: rem(24px); // 1.5rem
  height: rem(24); // 1.5rem
}
```

Une autre unité (`em`, `%`…) déclenche une erreur de compilation.

## fluid()

Construit un `clamp()` qui grandit linéairement de `$min` à `$max` entre deux largeurs d'écran. Si les
deux valeurs sont égales, renvoie une valeur fixe en rem.

| Paramètre       | Type   | Défaut                | Description                        |
| --------------- | ------ | --------------------- | ---------------------------------- |
| `$min`          | Number |                       | Taille sur petit écran (px ou rem) |
| `$max`          | Number |                       | Taille sur grand écran (px ou rem) |
| `$min-viewport` | Number | `$fluid-min-viewport` | Début de l'interpolation (`320px`) |
| `$max-viewport` | Number | `$fluid-max-viewport` | Fin de l'interpolation (`1280px`)  |

```scss
.hero__title {
  font-size: fluid(32px, 56px);
  // clamp(2rem, 1.5rem + 2.5vw, 3.5rem)
}

.section {
  padding-block: fluid(2rem, 5rem, 480px, 1440px);
}
```

## token()

Renvoie la custom property d'un design token, après avoir vérifié à la compilation qu'il existe. Une
faute de frappe fait échouer le build au lieu de produire un `var()` invalide.

| Paramètre | Type             | Description                                                                                                                                     |
| --------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `$group`  | String           | Groupe : `color`, `spacing`, `radius`, `shadow`, `font-family`, `font-size`, `font-weight`, `line-height`, `container`, `duration`, `ease`, `z` |
| `$name`   | String | Number | Nom du token dans ce groupe                                                                                                                     |

```scss
.card {
  border-radius: token(radius, md); // var(--radius-md)
  box-shadow: token(shadow, sm); // var(--shadow-sm)
  font-size: token(font-size, lg); // var(--font-size-lg)
}

.card__title {
  font-size: token(font-size, '2xl'); // var(--font-size-2xl)
}
```

Un nom qui commence par un chiffre s'écrit entre guillemets : `"2xl"`, `"3xl"`, `"4xl"`. Sans eux, SCSS
lit `3xl` comme le nombre 3 suivi d'une unité.

```text
Error: Unknown radius token `xxl`. Available: none, sm, md, lg, pill, circle.
Error: Token names starting with a digit need quotes: write token(font-size, "3xl").
```

La liste complète est dans [Design tokens](./tokens).

## color()

Raccourci de `token(color, $name)`.

```scss
.alert--danger {
  color: color(danger); // var(--color-danger)
  border-color: color(border); // var(--color-border)
}
```

## spacing()

Raccourci de `token(spacing, $step)`.

```scss
.stack > * + * {
  margin-block-start: spacing(4); // var(--spacing-4)
}
```

## z()

Raccourci de `token(z, $layer)`.

```scss
.modal {
  z-index: z(modal); // var(--z-modal)
}
```

## breakpoint()

Renvoie la valeur brute d'un breakpoint. Accepte une clé de `$breakpoints` (ou de
`$container-breakpoints` avec `$container: true`) ou directement une longueur. Utilisée par les mixins
de media queries, rarement appelée directement.

| Paramètre     | Type             | Défaut  |
| ------------- | ---------------- | ------- |
| `$breakpoint` | String | Number |         |
| `$container`  | Bool             | `false` |

```scss
breakpoint(md);                   // 48em
breakpoint(md, $container: true); // 40rem
breakpoint(700px);                // 700px
```
