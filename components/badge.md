---
url: /strateo-starter/components/badge.md
---
# Badge

Étiquette courte pour un statut, une catégorie ou un compteur.

::: info Exemple à copier et adapter
Ce composant montre la méthode du starter, ce n'est pas une API stable. Dans un projet, adaptez-le,
renommez-le ou supprimez-le : son code appartient au projet (voir
[Démarrer](../guide/getting-started#supprimer-ce-qui-ne-sert-pas)).
:::

## Anatomie

| Classe   | Rôle                                                  |
| -------- | ----------------------------------------------------- |
| `.badge` | Bloc. Sur un élément en ligne (`<span>`, `<strong>`…) |

## Modifiers

| Modifier                                             | Effet                                            |
| ---------------------------------------------------- | ------------------------------------------------ |
| `.badge--neutral`                                    | Ton neutre (`text-muted`)                        |
| `.badge--success`, `--warning`, `--danger`, `--info` | Ton associé au rôle de couleur du même nom       |
| `.badge--solid`                                      | Fond plein de la couleur du ton, texte contrasté |

Sans modifier de ton, le badge utilise la couleur primaire. Le fond et le texte sont dérivés de la
couleur du ton avec `color-mix()` : ils restent lisibles en thème clair comme en thème sombre.

## Accessibilité

Un badge qui transmet une information (statut, nombre de notifications) doit rester compréhensible
sans la couleur : son texte doit suffire, ou être complété par un texte masqué
(`<span class="u-visually-hidden">notifications non lues</span>`).

## Personnaliser

Le ton est porté par une seule custom property :

```scss
.badge--premium {
  --badge-color: oklch(60% 0.15 300deg);
}
```

Import seul : `@include meta.load-css("strateo/components/badge")` dans `@layer components` (voir
[imports à la carte](../guide/selective-imports)).
