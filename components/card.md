---
url: /strateo-starter/components/card.md
---
# Card

Conteneur de contenu : média, titre, texte et actions. La carte est une **size container** : ses
espacements et son titre s'adaptent à la largeur qu'elle reçoit (cellule de grille, barre latérale…),
pas à celle de l'écran. Changez la largeur de l'aperçu pour le voir.

::: info Exemple à copier et adapter
Ce composant montre la méthode du starter, ce n'est pas une API stable. Dans un projet, adaptez-le,
renommez-le ou supprimez-le : son code appartient au projet (voir
[Démarrer](../guide/getting-started#supprimer-ce-qui-ne-sert-pas)).
:::

## Anatomie

| Classe          | Rôle                                           |
| --------------- | ---------------------------------------------- |
| `.card`         | Bloc. Sur `<article>` pour un contenu autonome |
| `.card__media`  | Image ou vidéo, recadrée en 16/9               |
| `.card__body`   | Contenu principal, avec `o-stack`              |
| `.card__title`  | Titre                                          |
| `.card__text`   | Texte secondaire                               |
| `.card__footer` | Actions (boutons, liens)                       |

## Modifiers

| Modifier            | Effet                                                                    |
| ------------------- | ------------------------------------------------------------------------ |
| `.card--featured`   | Bordure primaire et ombre                                                |
| `.card--horizontal` | Média à côté du contenu dès que les deux tiennent à 16rem, empilés sinon |

## Comportement responsive

* **Container query** : à partir de 40rem de large (`container-up(md, card)`), le padding et la taille
  du titre augmentent.
* **Disposition horizontale intrinsèque** : `.card--horizontal` utilise une grille `auto-fit`, sans
  breakpoint.

## Accessibilité

* Utilisez un niveau de titre cohérent avec la page (`h2`, `h3`…).
* Une image décorative a un `alt=""` ; une image informative, un texte alternatif descriptif.

Import seul : `@include meta.load-css("strateo/components/card")` dans `@layer components`, **avec**
`strateo/objects` pour la mise en page du corps. Le pied d'exemple utilise aussi le
[bouton](./button).
