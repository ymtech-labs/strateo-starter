---
url: /strateo-starter/guide/coding-agents.md
---
# Agents de code

Un agent de code produit du CSS en quelques secondes. La difficulté n'est plus d'écrire ce CSS, mais
de garder un projet cohérent quand plusieurs personnes et plusieurs agents y contribuent. Strateo CSS
donne à un agent le même cadre qu'à un développeur : des règles écrites, des tokens listés et des
vérifications automatiques.

Les modèles connaissent bien moins Strateo CSS que Tailwind ou Bootstrap. Le starter compense ce retard
en leur donnant un contexte explicite, dans le dépôt même, plutôt qu'en comptant sur ce qu'ils ont
appris.

## `AGENTS.md`, livré avec le starter

[`AGENTS.md`](https://agents.md/) est un format ouvert, lu automatiquement par la plupart des agents de
code avant qu'ils ne travaillent dans un dépôt. Celui de Strateo fait partie des fichiers du starter :
un projet créé à partir de `strateo-starter` guide donc ses agents dès le premier jour. Il est écrit pour
le projet, pas pour la maintenance de Strateo. Il leur indique :

* quoi lire avant d'écrire : les tokens de `settings/`, puis un composant d'exemple ;
* dans quelle couche ITCSS placer chaque style, et comment créer et déclarer un composant ;
* le nommage BEM, le préfixe configurable et les classes d'état ;
* les fonctions à utiliser pour chaque token (`color()`, `spacing()`, `token()`…) et quoi faire
  quand une valeur manque ;
* quand un modifier, un objet ou un utilitaire est le bon choix ;
* de lancer `pnpm lint:styles` et `pnpm format:check`, et de corriger chaque erreur avant de terminer.

Comme les composants, ce fichier appartient au projet : complétez-le avec ce qui lui est propre (noms
de domaine, composants maison, conventions d'équipe), en gardant ses règles de base.

La dernière consigne est la plus importante. Les [garde-fous Stylelint](./linting) rendent les autres
vérifiables : un agent qui lance le lint corrige lui-même ses écarts, sans relecture humaine pour chaque
valeur en dur.

## `MIGRATION.md`, pour un projet existant

Un second fichier, [`MIGRATION.md`](https://github.com/ymtech-labs/strateo-starter/blob/main/MIGRATION.md),
décrit l'ajout de Strateo à un projet qui a déjà des styles. L'agent lit d'abord le projet, vous pose ses
questions en une fois et attend vos réponses avant de modifier un fichier. Il règle ensuite les tokens
sur les valeurs du site, isole l'ancien CSS dans un layer `legacy` et migre les composants un par un. Il est séparé
d'`AGENTS.md` parce qu'il ne sert qu'une fois : un agent n'a pas à le lire à chaque tâche. Un nouveau
projet peut le supprimer.

## Documentation lisible par les machines

Pour un agent qui cherche une information hors du dépôt, ce site publie aussi :

| Ressource        | Contenu                                                            |
| ---------------- | ------------------------------------------------------------------ |
| `/llms.txt`      | Résumé du starter et liens vers la version Markdown de chaque page |
| `/llms-full.txt` | Toute la documentation en un seul fichier Markdown                 |
| `/<page>.md`     | Version Markdown d'une page, par exemple `/guide/philosophy.md`    |
| `/tokens.json`   | Tous les tokens par défaut : custom property, appel SCSS et valeur |

Ces fichiers sont générés à chaque build de la documentation à partir des pages et du SCSS compilé :
ils ne divergent jamais du code. Dans un projet, les valeurs qui font foi restent celles de
`src/scss/settings/`, que le projet a pu modifier.

## Ce que Strateo CSS ne fait pas

Strateo CSS ne fournit ni CLI de vérification ni serveur MCP. Stylelint couvre déjà l'essentiel des
vérifications, et `AGENTS.md` suffit comme contexte. Ces outils ne viendront que si un besoin réel
apparaît à l'usage.
