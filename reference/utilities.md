---
url: /strateo-starter/reference/utilities.md
---
# Utilitaires

Un petit jeu de classes `u-` pour les **ajustements ponctuels**. Elles sont placées dans la dernière
cascade layer : elles l'emportent sur les composants sans `!important`. Les listes ci-dessous sont
générées depuis le starter compilé.

::: warning À utiliser avec parcimonie
Un utilitaire corrige un cas isolé. Si la même combinaison revient, elle appartient au composant,
sous forme d'élément ou de modifier BEM. Voir [Philosophie](../guide/philosophy#les-utilitaires-dans-strateo-css).
:::

## Espacements

Les paliers viennent de `$utility-spacing-steps` (`0, 2, 4, 6, 8, 12` par défaut), volontairement
courts : chaque palier ajoute une classe par utilitaire.

```scss
// Ajouter un palier
@use 'strateo/settings' with (
  $utility-spacing-steps: (
    0,
    2,
    4,
    6,
    8,
    12,
    16,
  )
);
```

## Visibilité

Les deux seuls utilitaires responsive du starter : afficher ou masquer un bloc autour du breakpoint
`md` est un besoin ponctuel fréquent.

## Typographie et mise en page
