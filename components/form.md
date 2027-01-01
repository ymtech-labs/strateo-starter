---
url: /strateo-starter/components/form.md
---
# Form

Mise en page d'un formulaire : champs, libellés, aide, erreurs et actions. Les contrôles natifs
(`input`, `select`, `textarea`) sont stylés par la couche `elements` : le composant ne gère que
l'organisation autour.

::: info Exemple à copier et adapter
Ce composant montre la méthode du starter, ce n'est pas une API stable. Dans un projet, adaptez-le,
renommez-le ou supprimez-le : son code appartient au projet (voir
[Démarrer](../guide/getting-started#supprimer-ce-qui-ne-sert-pas)).
:::

## Anatomie

| Classe           | Rôle                                                                             |
| ---------------- | -------------------------------------------------------------------------------- |
| `.form`          | Bloc. Sur `<form>`, avec `o-stack` pour empiler les champs                       |
| `.form__field`   | Un libellé, son contrôle et ses messages, avec `o-stack`                         |
| `.form__row`     | Plusieurs champs côte à côte quand la place le permet (14rem min), avec `o-grid` |
| `.form__label`   | Libellé                                                                          |
| `.form__hint`    | Texte d'aide                                                                     |
| `.form__error`   | Message d'erreur                                                                 |
| `.form__check`   | Case à cocher ou bouton radio avec son libellé                                   |
| `.form__actions` | Boutons de validation                                                            |

## Modifiers

| Modifier                 | Effet                                 |
| ------------------------ | ------------------------------------- |
| `.form__label--required` | Ajoute un astérisque après le libellé |

## États

* **Erreur** : `aria-invalid="true"` sur le contrôle colore le champ et son libellé (`:has()`), sans
  classe supplémentaire.
* **Désactivé** : attribut `disabled` natif.

## Accessibilité

* Chaque contrôle a un `<label for>` associé.
* Aide et erreur sont reliées au contrôle par `aria-describedby`, pour être lues avec lui.
* L'astérisque de `--required` est décoratif : gardez l'attribut `required` sur le contrôle.

Import seul : `@include meta.load-css("strateo/components/form")` dans `@layer components`, **avec**
`strateo/elements` pour le style des contrôles natifs et `strateo/objects` pour la mise en page.
