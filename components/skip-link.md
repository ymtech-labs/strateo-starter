---
url: /strateo-starter/components/skip-link.md
---
# Skip link

Lien d'évitement : au clavier, il permet de passer l'en-tête et la navigation pour aller directement au
contenu. Il reste masqué jusqu'à ce qu'il reçoive le focus.

::: info Exemple à copier et adapter
Ce composant montre la méthode du starter, ce n'est pas une API stable. Dans un projet, adaptez-le,
renommez-le ou supprimez-le : son code appartient au projet (voir
[Démarrer](../guide/getting-started#supprimer-ce-qui-ne-sert-pas)).
:::

## Anatomie

| Classe       | Rôle                                                                     |
| ------------ | ------------------------------------------------------------------------ |
| `.skip-link` | Bloc. Sur un `<a>`, premier élément de `<body>`, vers l'`id` du `<main>` |

## États

* **Sans focus** : masqué visuellement, mais toujours atteignable avec Tab et lu par les lecteurs d'écran.
* **Avec focus** : fixé en haut de la page, au-dessus de l'en-tête (`z(skip-link)`), sans décaler le
  contenu.

## Accessibilité

* Placez-le avant tout autre élément focalisable : il répond au critère WCAG 2.4.1 (contourner des blocs).
* Il suffit que la cible ait un `id`. Après activation, la touche Tab continue depuis le contenu.
* N'utilisez pas `u-visually-hidden-focusable` à sa place : au focus, le lien reprendrait sa place dans la
  page et un en-tête fixe le recouvrirait.

Import seul : `@include meta.load-css("strateo/components/skip-link")` dans `@layer components`. Le HTML
d'exemple utilise aussi [Header](./header), [Button](./button) et
[`o-container`](../reference/objects#container).
