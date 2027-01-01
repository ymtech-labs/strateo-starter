---
url: /strateo-starter/reference/objects.md
---

# Objets

Les objets sont des structures de mise en page **sans décoration** : ils placent les éléments, sans
leur donner de couleur ni de bordure. Préfixe `o-`, couche `objects`. Les fonds colorés des aperçus
ne servent qu'à rendre les zones visibles.

## Ajuster un objet

Chaque objet lit des custom properties, comme `--o-stack-gap`. Pour une valeur qui n'a pas de modifier,
le composant placé **sur le même élément** la définit en SCSS, jamais dans un attribut `style` :

```html
<section class="hero o-stack">…</section>
```

```scss
.#{s.$prefix}hero {
  --#{s.$prefix}o-stack-gap: #{spacing(6)};
}
```

La couche `components` passe après `objects` : le composant l'emporte sur la valeur par défaut et sur
les modifiers de l'objet.

Ces propriétés ne se transmettent pas aux objets imbriqués : chaque objet repart de ses valeurs par
défaut. Les définir sur un parent qui n'est pas l'objet lui-même n'a donc aucun effet.

## Container

Centre le contenu et limite sa largeur, avec une gouttière latérale fluide (de 16px à 32px).

| Classe                                     | Effet                                   |
| ------------------------------------------ | --------------------------------------- |
| `.o-container`                             | Largeur max `container-lg` (64rem)      |
| `.o-container--sm`, `--md`, `--lg`, `--xl` | Une classe par largeur de `$containers` |
| `.o-container--full`                       | Pleine largeur, gouttière seulement     |

Custom property : `--o-container-max` (largeur maximale).

## Stack

Rythme vertical entre éléments frères, sans marge sur les enfants (`gap` sur une colonne flex).

| Classe                                 | Espacement                   |
| -------------------------------------- | ---------------------------- |
| `.o-stack`                             | `spacing(4)`                 |
| `.o-stack--xs`, `--sm`, `--lg`, `--xl` | `spacing(1)`, `2`, `8`, `12` |

Custom property : `--o-stack-gap` (espacement).

## Grid

Grille CSS générique, en deux modes, tous deux mobile-first.

| Classe                                    | Effet                                                                                         |
| ----------------------------------------- | --------------------------------------------------------------------------------------------- |
| `.o-grid`                                 | Autant de colonnes que possible, chacune d'au moins `--o-grid-min` (16rem). Sans media query. |
| `.o-grid--cols-2`, `--cols-3`, `--cols-4` | Une colonne sur petit écran, N colonnes à partir de `md`                                      |

Custom properties : `--o-grid-min` (largeur minimale en mode intrinsèque) et `--o-grid-gap`
(espacement, `spacing(4)` par défaut).

::: tip Intrinsèque d'abord
Le mode intrinsèque s'adapte à la place réellement disponible, y compris dans une colonne étroite. Les
colonnes fixes sont utiles quand le nombre de colonnes fait partie du design.
:::

## Imbriquer des objets

Une page combine ces objets : un container, un stack pour les blocs, une grille dans ce stack, puis un
stack dans chaque colonne. Changez l'espacement du stack extérieur : celui des stacks intérieurs (A1 et
A2, B1 et B2) ne bouge pas.

* **Stack et grille** : un `o-stack` placé dans un `o-stack--lg` garde `spacing(4)`. Pour l'écarter aussi,
  ajoutez le modifier sur lui.
* **Container** : la classe `intro` réduit la largeur de son propre container. Le reste de la section
  garde celle du container extérieur.

Voir [Ajuster un objet](#ajuster-un-objet) pour la règle générale.
