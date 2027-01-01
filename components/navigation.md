---
url: /strateo-starter/components/navigation.md
---
# Navigation

Liste de liens de navigation. Horizontale à partir du breakpoint `md` ; en dessous, la liste s'ouvre
dans un panneau grâce à l'**API Popover native** : aucun JavaScript, fermeture au clic extérieur et à
la touche Échap incluses.

::: info Exemple à copier et adapter
Ce composant montre la méthode du starter, ce n'est pas une API stable. Dans un projet, adaptez-le,
renommez-le ou supprimez-le : son code appartient au projet (voir
[Démarrer](../guide/getting-started#supprimer-ce-qui-ne-sert-pas)).
:::

Passez l'aperçu en largeur Mobile puis cliquez sur « Menu » pour ouvrir le panneau.

## Anatomie

| Classe                | Rôle                                                        |
| --------------------- | ----------------------------------------------------------- |
| `.navigation`         | Bloc. Sur `<nav>` avec un `aria-label`                      |
| `.navigation__toggle` | Bouton d'ouverture du panneau (masqué à partir de `md`)     |
| `.navigation__list`   | Liste des liens ; avec `popover`, devient le panneau mobile |
| `.navigation__link`   | Lien ; `aria-current="page"` marque la page courante        |

## Modifiers

| Modifier                | Effet                       |
| ----------------------- | --------------------------- |
| `.navigation--vertical` | Liens empilés verticalement |

Sans `popover` ni bouton, la liste est toujours visible (pied de page, barre latérale).

## Accessibilité

* Le bouton est relié à la liste par `popovertarget` : le navigateur gère l'état ouvert, le focus et
  la touche Échap.
* `aria-current="page"` annonce la page courante aux lecteurs d'écran, en plus du style visuel.
* `role="list"` conserve la sémantique de liste malgré `list-style: none` dans Safari.

Import seul : `@include meta.load-css("strateo/components/navigation")` dans `@layer components`.
