---
url: /strateo-starter/components/accordion.md
---
# Accordion

Liste de sections repliables, en CSS pur, construite sur les éléments natifs `<details>` et
`<summary>` : clavier et lecteurs d'écran fonctionnent sans JavaScript.

::: info Exemple à copier et adapter
Ce composant montre la méthode du starter, ce n'est pas une API stable. Dans un projet, adaptez-le,
renommez-le ou supprimez-le : son code appartient au projet (voir
[Démarrer](../guide/getting-started#supprimer-ce-qui-ne-sert-pas)).
:::

## Anatomie

| Classe                | Rôle                                                 |
| --------------------- | ---------------------------------------------------- |
| `.accordion`          | Bloc. Regroupe les sections                          |
| `.accordion__item`    | Une section, sur `<details>`                         |
| `.accordion__summary` | Titre cliquable, sur `<summary>`, avec un indicateur |
| `.accordion__content` | Contenu révélé                                       |

## États

* **Ouvert** : attribut `open` sur `<details>`.
* **Exclusif** : un même attribut `name` sur plusieurs `<details>` n'en laisse qu'un ouvert à la fois
  (comportement natif du navigateur).
* **Animation** : l'ouverture est animée là où `::details-content` est pris en charge, instantanée
  ailleurs (amélioration progressive).

## Accessibilité

`<details>` et `<summary>` sont annoncés comme un bouton dépliable, ouvrable à la touche Entrée ou
Espace. Ne remplacez pas `<summary>` par un autre élément.

Import seul : `@include meta.load-css("strateo/components/accordion")` dans `@layer components`.
