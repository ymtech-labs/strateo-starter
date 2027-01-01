---
url: /strateo-starter/roadmap.md
---

# Feuille de route

::: warning Vision indicative
Ce document décrit une direction possible, pas un engagement. Il ne fixe ni calendrier ni périmètre :
chaque étape ne sera engagée que si des projets réels en montrent le besoin, et son contenu pourra
changer d'ici là.
:::

## Positionnement

Strateo est un **starter personnel** SCSS ITCSS/BEM, conçu pour guider les agents de code. On crée un
projet à partir du dépôt public `strateo-starter` (**Use this template** ou `degit`), puis on l'adapte.
Ce dépôt est rempli par la CI à partir du dossier `template/` du dépôt de maintenance, qui garde la
documentation et les tests. Ce n'est pas un produit : il n'est pas publié sur npm et n'offre pas d'API
publique stable.

Sa valeur tient moins à un catalogue de classes qu'à un cadre :

* des **design tokens** que l'on adapte en premier, pour qu'aucune valeur ne soit inventée ;
* une **configuration Stylelint** qui transforme les conventions en erreurs (BEM, tokens obligatoires,
  pas d'`@import` ni d'ID) ;
* des **instructions pour les agents** (`AGENTS.md`, `llms.txt`, `tokens.json`) qui disent où va
  chaque règle et quelles valeurs existent.

Les composants restent des exemples de la méthode, à copier, modifier ou supprimer dans chaque projet.

## Étapes

| Phase | Objectif                                                                                                                                                                                                 | Terminé quand                                                   | Statut   |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | -------- |
| 0     | Finir les chantiers en cours : tests d'accessibilité, garde-fous Stylelint, guidage des agents et cette feuille de route.                                                                                | Les travaux ouverts sont fusionnés.                             | Terminé  |
| 1     | Aligner la documentation sur le positionnement de starter : accueil, démarrage par template, composants présentés comme des exemples.                                                                    | Plus aucune page ne promet un paquet npm ou une API stable.     | Terminé  |
| **2** | Rendre le starter prêt à l'emploi : dossier `template/` publié dans `strateo-starter`, `AGENTS.md` propre au projet, point d'entrée unique pour les surcharges de tokens, messages Stylelint explicites. | Un nouveau projet démarre en moins de 15 minutes, lint au vert. | En cours |
| 3     | Valider le guidage sur un vrai projet avec un agent de code : noter ce qu'il rate, enrichir `AGENTS.md` et Stylelint, alléger les composants inutilisés.                                                 | Un composant généré passe `pnpm lint` sans retouche manuelle.   | À venir  |

## Plus tard, si le besoin se présente

### Une source de tokens unique

Si un projet doit partager son identité visuelle entre le web et une application mobile, les tokens
pourraient être décrits une seule fois au format [DTCG](https://www.designtokens.org/) (Design Tokens
Community Group), puis transformés avec [Style Dictionary](https://styledictionary.com/) :

* en SCSS et en custom properties CSS pour le web ;
* en TypeScript pour React Native et Expo.

React Native ne lit pas le CSS : ce sont les tokens, pas les feuilles de style, qui forment le socle
commun. Chaque plateforme garderait la possibilité d'adapter certaines valeurs à ses contraintes.

Tokens concernés : couleurs, espacements, typographie (familles, tailles, graisses, interlignages),
bordures et rayons, ombres et élévations, opacités, z-index, breakpoints, durées et courbes
d'accélération, tokens sémantiques et thèmes clair et sombre.

### Autres pistes optionnelles

* Un `pnpm create strateo` unique (sans variante par framework) qui copie le starter dans un projet
  existant et fusionne les scripts de `package.json`, si cet usage devient fréquent.
* Une régression visuelle des composants, à garder seulement si son coût de maintenance reste faible.

## Ce qui n'est pas prévu

* **Paquet npm.** Il imposerait une API stable, du versionnement et de la compatibilité ascendante, sans
  bénéfice pour un usage personnel où chaque projet adapte le starter. La question ne se reposerait que
  si plusieurs projets devaient recevoir les mises à jour du socle de façon synchronisée.
* **Bibliothèque de composants exhaustive.** Un nouveau composant n'est ajouté que s'il démontre une
  technique différente (container query, popover, `:user-invalid`…).
* **Outil de catalogue dédié.** La documentation VitePress et ses démos en direct suffisent.

## Principes directeurs

* BEM d'abord, ITCSS pour structurer, SCSS pour mutualiser, utilitaires avec parcimonie.
* Des tokens, des garde-fous et des instructions plutôt que des classes.
* Architecture progressive, sans abstraction prématurée.
* Évolution guidée par les besoins de projets réels.
* Un projet qui sert aussi de terrain d'apprentissage.
