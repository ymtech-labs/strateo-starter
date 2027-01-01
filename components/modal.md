---
url: /strateo-starter/components/modal.md
---
# Modal

Fenêtre modale **sans JavaScript**, construite sur `<dialog>` et l'API Invoker Commands
(`commandfor` / `command`) : ouverture et fermeture par des boutons, focus maintenu dans la fenêtre,
fermeture par Échap et par un clic sur l'arrière-plan.

::: info Exemple à copier et adapter
Ce composant montre la méthode du starter, ce n'est pas une API stable. Dans un projet, adaptez-le,
renommez-le ou supprimez-le : son code appartient au projet (voir
[Démarrer](../guide/getting-started#supprimer-ce-qui-ne-sert-pas)).
:::

Cliquez sur « Supprimer le projet » dans l'aperçu pour ouvrir la modale.

## Anatomie

| Classe           | Rôle                                    |
| ---------------- | --------------------------------------- |
| `.modal`         | Bloc. Sur `<dialog>` avec un `id`       |
| `.modal__header` | Titre et bouton de fermeture            |
| `.modal__title`  | Titre, référencé par `aria-labelledby`  |
| `.modal__close`  | Bouton de fermeture (`command="close"`) |
| `.modal__body`   | Contenu                                 |
| `.modal__footer` | Actions                                 |

## Fonctionnement

* Un bouton avec `commandfor="id"` et `command="show-modal"` ouvre la modale ; `command="close"` la
  ferme.
* `show-modal` ouvre une vraie modale : le reste de la page devient inerte et le focus reste dans la
  fenêtre. Échap la ferme et le focus revient sur le bouton qui l'a ouverte.
* `closedby="any"` ajoute la fermeture par un clic sur l'arrière-plan.
* Ouverte avec `showModal()` en JavaScript, elle fonctionne de la même façon.

::: tip Panneau non bloquant
Le même bloc s'applique à un `<dialog popover>` ouvert par `popovertarget="id"`. Ce panneau ne rend pas
la page inerte et ne retient pas le focus : réservez-le aux contenus secondaires, pas aux
confirmations.
:::

## Accessibilité

* `aria-labelledby` associe le titre à la modale.
* Le bouton de fermeture « × » a un `aria-label`.
* Focus piégé, page inerte, Échap et retour du focus sont vérifiés par les tests d'accessibilité.

Import seul : `@include meta.load-css("strateo/components/modal")` dans `@layer components`. Le HTML
d'exemple utilise aussi [Button](./button).
