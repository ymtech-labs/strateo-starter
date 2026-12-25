---
url: /strateo-starter/guide/architecture.md
---
# Architecture

Strateo CSS suit une philosophie simple : **BEM d'abord, ITCSS pour structurer, SCSS pour mutualiser,
utilitaires avec parcimonie** (voir [Philosophie](./philosophy)).

## Les couches ITCSS

Les fichiers sont rangés de la portée la plus large et la spécificité la plus faible vers la plus étroite.

| Couche       | Contenu                                    | Convention                | CSS généré |
| ------------ | ------------------------------------------ | ------------------------- | ---------- |
| `settings`   | Design tokens et maps de configuration     | Variables SCSS `!default` | Non        |
| `tools`      | Fonctions et mixins                        | SCSS                      | Non        |
| `generic`    | Reset, box-sizing, custom properties       | `:root`, `*`              | Oui        |
| `elements`   | Éléments HTML nus                          | `h1`, `a`, `img`…         | Oui        |
| `objects`    | Structures de mise en page sans décoration | Préfixe `o-`              | Oui        |
| `components` | Composants d'interface                     | BEM, sans préfixe         | Oui        |
| `utilities`  | Ajustements ponctuels                      | Préfixe `u-`              | Oui        |

```text
src/scss/
├── settings/    tokens et maps de configuration
├── tools/       fonctions et mixins
├── generic/     reset, box-sizing, custom properties sur :root
├── elements/    éléments HTML
├── objects/     objets de layout (o-container, o-grid, o-stack)
├── components/  composants BEM
├── utilities/   utilitaires u-
├── _layers.scss ordre des cascade layers
└── main.scss    point d'entrée complet
```

## Cascade layers

Les couches qui génèrent du CSS sont placées dans des [cascade layers](https://developer.mozilla.org/fr/docs/Web/CSS/@layer)
natives, déclarées dans l'ordre ITCSS :

```css
@layer generic, elements, objects, components, utilities;
```

Deux conséquences pratiques :

1. Un utilitaire passe toujours devant un composant, quelle que soit la spécificité des sélecteurs.
2. **Le CSS de votre projet, écrit hors de toute layer, passe devant tout le starter.** Pour surcharger
   un composant, il suffit d'écrire la règle : pas besoin d'augmenter la spécificité ni d'utiliser
   `!important`.

```scss
@use 'strateo/main';

// Hors layer : gagne sur `.button` défini dans la layer components.
.button {
  text-transform: uppercase;
}
```

## Conventions de nommage

| Type       | Exemple                                  | Règle                             |
| ---------- | ---------------------------------------- | --------------------------------- |
| Block      | `.card`                                  | Un composant autonome             |
| Element    | `.card__title`                           | Une partie du bloc, `__`          |
| Modifier   | `.card--featured`, `.card__title--large` | Une variante, `--`                |
| Objet      | `.o-container`                           | Layout générique, préfixe `o-`    |
| Utilitaire | `.u-mt-4`                                | Ajustement ponctuel, préfixe `u-` |
| État       | `.is-open`, `.has-error`                 | État piloté par JavaScript        |

```html
<article class="card card--featured">
  <h2 class="card__title">Titre</h2>
  <p class="card__body">Contenu</p>
</article>
```

Ces règles sont vérifiées par Stylelint : `pnpm lint` échoue sur un nom de classe non conforme.

## Quand utiliser un utilitaire ?

Un utilitaire sert à un ajustement ponctuel dans un contexte précis, par exemple un espacement
supplémentaire au-dessus d'un bloc sur une seule page. Dès qu'une même combinaison revient, elle
appartient au composant, sous forme d'élément ou de modifier BEM.

```html
<!-- Oui : ajustement ponctuel -->
<section class="card u-mt-8">…</section>

<!-- Non : le composant est reconstruit avec des utilitaires -->
<section class="u-p-4 u-rounded-md u-shadow-md u-bg-surface">…</section>
```
