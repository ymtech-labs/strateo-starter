---
url: /strateo-starter/components/button.md
---
# Button

Bouton d'action, utilisable sur un `<button>` ou un lien `<a>`. Les variantes ne modifient que des
custom properties locales : créer sa propre variante tient en quelques lignes.

::: info Exemple à copier et adapter
Ce composant montre la méthode du starter, ce n'est pas une API stable. Dans un projet, adaptez-le,
renommez-le ou supprimez-le : son code appartient au projet (voir
[Démarrer](../guide/getting-started#supprimer-ce-qui-ne-sert-pas)).
:::

## Anatomie

| Classe          | Rôle                                                          |
| --------------- | ------------------------------------------------------------- |
| `.button`       | Bloc. Sur `<button type="button">` ou `<a href>`              |
| `.button__icon` | Icône (SVG), dimensionnée à `1.25em`, avant ou après le texte |

## Modifiers

| Modifier             | Effet                                        |
| -------------------- | -------------------------------------------- |
| `.button--secondary` | Couleur secondaire                           |
| `.button--danger`    | Action destructive (couleur `danger`)        |
| `.button--outline`   | Fond transparent, bordure et texte primaires |
| `.button--ghost`     | Fond transparent, sans bordure               |
| `.button--sm`        | Petite taille                                |
| `.button--lg`        | Grande taille                                |
| `.button--block`     | Occupe toute la largeur disponible           |

## États

* **Survol** : la couleur de fond est assombrie avec `color-mix()`.
* **Focus clavier** : anneau de focus visible uniquement au clavier (`:focus-visible`).
* **Désactivé** : attribut `disabled` sur un `<button>`, ou `aria-disabled="true"` sur un lien.

## Accessibilité

* Utilisez `<button type="button">` pour une action et `<a href>` pour une navigation.
* Un bouton qui ne contient qu'une icône doit avoir un `aria-label`.
* Les icônes décoratives portent `aria-hidden="true"`.

## Personnaliser

Chaque variante redéfinit les mêmes custom properties. Pour créer la vôtre :

```scss
.button--success {
  --button-fg: #{color(primary-contrast)};
  --button-bg: #{color(success)};
}
```

| Custom property           | Rôle                      |
| ------------------------- | ------------------------- |
| `--button-fg`             | Couleur du texte          |
| `--button-bg`             | Couleur de fond           |
| `--button-bg-hover`       | Couleur de fond au survol |
| `--button-border`         | Couleur de bordure        |
| `--button-padding-block`  | Padding vertical          |
| `--button-padding-inline` | Padding horizontal        |

Import seul : `@include meta.load-css("strateo/components/button")` dans `@layer components` (voir
[imports à la carte](../guide/selective-imports)).
