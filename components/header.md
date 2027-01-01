---
url: /strateo-starter/components/header.md
---
# Header

En-tête de site : marque, navigation et actions. Il reste collé en haut de la page au défilement
(`position: sticky`), avec un fond légèrement translucide.

::: info Exemple à copier et adapter
Ce composant montre la méthode du starter, ce n'est pas une API stable. Dans un projet, adaptez-le,
renommez-le ou supprimez-le : son code appartient au projet (voir
[Démarrer](../guide/getting-started#supprimer-ce-qui-ne-sert-pas)).
:::

En largeur Mobile, la navigation devient un bouton « Menu » qui ouvre un panneau (voir
[Navigation](./navigation)).

## Anatomie

| Classe             | Rôle                                                       |
| ------------------ | ---------------------------------------------------------- |
| `.header`          | Bloc. Sur `<header>`                                       |
| `.header__inner`   | Rangée flex, à combiner avec `o-container` pour la largeur |
| `.header__brand`   | Logo ou nom du site                                        |
| `.header__actions` | Boutons ou liens secondaires (connexion, panier…)          |

## Modifiers

| Modifier          | Effet                             |
| ----------------- | --------------------------------- |
| `.header--static` | Désactive le comportement collant |

## Accessibilité

* Un seul `<header>` de premier niveau par page porte le rôle `banner`.
* Donnez un `aria-label` à la navigation quand la page en contient plusieurs.

Import seul : `@include meta.load-css("strateo/components/header")` dans `@layer components`. Le HTML
d'exemple utilise aussi [`o-container`](../reference/objects#container),
[Navigation](./navigation) et [Button](./button).
