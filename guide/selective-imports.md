---
url: /strateo-starter/guide/selective-imports.md
---
# Imports à la carte

`@use "strateo/main"` charge tout le starter, ce qui convient à la plupart des projets (environ 20 Ko
minifié, 4,5 Ko après gzip). Quand un projet n'a besoin que d'une partie, vous pouvez charger
**uniquement certaines couches, voire certains composants**, sans rien perdre de l'ordre de la cascade.

::: info Dans un projet créé à partir du starter
Le code appartient au projet : pour retirer un composant, le plus simple est de le supprimer (voir
[Démarrer](./getting-started#supprimer-ce-qui-ne-sert-pas)). Cette page sert surtout quand les sources
sont copiées dans un projet existant, ou quand plusieurs points d'entrée (une feuille par page, par
exemple) chargent des parties différentes.
:::

::: tip Pourquoi c'est simple ici
Strateo CSS ne génère pas de classes à la demande : chaque fichier produit un CSS fixe et connu. Choisir
ce que l'on charge revient donc à choisir des fichiers. Voir [Philosophie](./philosophy).
:::

## Configurer les tokens une seule fois

Avant de choisir quoi charger, centralisez la configuration dans un fichier dédié. Il expose les settings
configurés et les outils SCSS, et chaque fichier du projet l'utilise.

```scss [src/styles/_theme.scss]
@forward 'strateo/settings' with (
  $colors: (
    primary: #0f766e,
  ),
  $colors-dark: (
    primary: #5eead4,
  ),
  $spacing: (
    24: 6rem,
  )
);
@forward 'strateo/tools';
```

```scss [src/styles/main.scss]
@use 'theme'; // la configuration, toujours en premier
@use 'strateo/main'; // ou une sélection, voir plus bas
```

```scss [src/components/hero.scss]
@use 'theme' as *; // settings configurés + fonctions et mixins

.hero {
  padding-block: spacing(24);
  color: color(primary);

  @include media-up(md) {
    padding-block: spacing(16);
  }
}
```

Chaque compilation qui commence par `@use "theme"` voit la même configuration. C'est utile avec Vite, où
chaque fichier `.scss` et chaque bloc `<style lang="scss">` d'un composant est compilé séparément.
`theme` ne génère aucun CSS : l'utiliser partout n'alourdit pas le résultat.

::: warning Un seul fichier de configuration
Le compilateur Sass n'accepte la configuration d'un module qu'à son premier chargement. Ne mettez
`with (…)` que dans `_theme.scss`, et faites de `@use "theme"` le premier chargement de chaque point d'entrée.
:::

## Charger certaines couches

Chaque couche ITCSS a son point d'entrée :

| Module               | Contenu                                                         | CSS   |
| -------------------- | --------------------------------------------------------------- | ----- |
| `strateo/settings`   | Tokens et configuration                                         | Aucun |
| `strateo/tools`      | Fonctions et mixins                                             | Aucun |
| `strateo/generic`    | Box-sizing, reset, custom properties des tokens sur `:root`     | Oui   |
| `strateo/elements`   | Focus clavier, typographie, liens, images, champs de formulaire | Oui   |
| `strateo/objects`    | `o-container`, `o-stack`, `o-grid`                              | Oui   |
| `strateo/components` | Tous les composants BEM                                         | Oui   |
| `strateo/utilities`  | Utilitaires `u-`                                                | Oui   |
| `strateo/main`       | Tout ce qui précède                                             | Oui   |

Exemple : un projet qui garde ses propres styles d'éléments et n'utilise pas les utilitaires.

```scss
@use 'theme';
@use 'strateo/generic';
@use 'strateo/objects';
@use 'strateo/components';
```

Chaque point d'entrée place ses styles dans sa [cascade layer](./architecture#cascade-layers) et déclare
l'ordre des layers avant tout le reste. L'ordre de vos `@use` n'a donc aucune importance, et un module
chargé par plusieurs fichiers n'est émis qu'une fois.

## Charger certains composants

Pour ne prendre que quelques composants, chargez leurs fichiers dans la layer `components` avec
`meta.load-css()` :

```scss
@use 'sass:meta';
@use 'theme';
@use 'strateo/layers'; // ordre des layers
@use 'strateo/generic'; // tokens : indispensable
@use 'strateo/objects'; // o-stack, utilisé par la carte

@layer components {
  @include meta.load-css('strateo/components/button');
  @include meta.load-css('strateo/components/card');
}
```

Ici, la modale, l'accordéon et les autres composants ne sont pas dans le CSS final. Ce même exemple pèse
environ 9 Ko minifié, contre 20 Ko pour le starter complet.

::: danger Toujours dans une layer
Sans le bloc `@layer components { … }`, le composant serait émis hors layer et passerait devant les
utilitaires et les objets. Et contrairement à `@use`, `meta.load-css()` émet le CSS à chaque appel :
chargez chaque composant une seule fois, dans le point d'entrée.
:::

Les objets et les utilitaires se chargent de la même façon, dans leur layer :

```scss
@layer objects {
  @include meta.load-css('strateo/objects/container');
}

@layer utilities {
  @include meta.load-css('strateo/utilities/spacing');
}
```

## Dépendances à connaître

| Module                             | A besoin de                                                            |
| ---------------------------------- | ---------------------------------------------------------------------- |
| Toute couche qui génère du CSS     | `strateo/generic`, qui émet les custom properties des tokens           |
| Composants interactifs             | `strateo/elements` pour l'anneau de focus (sinon, celui du navigateur) |
| `components/form`                  | `strateo/elements` (styles des champs natifs)                          |
| `components/header`                | `objects/container` et `components/navigation`, dans le HTML d'exemple |
| `components/card`, `form`, `modal` | `components/button` pour leurs actions, dans le HTML d'exemple         |

Les dépendances « dans le HTML d'exemple » ne cassent pas la compilation : elles concernent seulement le
balisage proposé dans le commentaire en tête de chaque fichier.

La carte et le formulaire s'appuient aussi sur les objets : chargez `objects/stack` pour les deux, et
`objects/grid` pour `form__row`. Sans eux, leurs colonnes et leurs rangées ne sont pas mises en page.
