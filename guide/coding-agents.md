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

## Les skills, chargées selon la tâche

Le starter livre aussi des compétences au format ouvert [Agent Skills](https://agentskills.io/),
placées dans `.agents/skills/`. Elles complètent les règles permanentes d'`AGENTS.md` par des
procédures et des exemples spécialisés.

| Skill                  | Utilisation                                      |
| ---------------------- | ------------------------------------------------ |
| `create-component`     | Créer, adapter ou supprimer un composant BEM     |
| `manage-design-tokens` | Adapter les tokens et les thèmes                 |
| `compose-layout`       | Composer les mises en page avec les objets ITCSS |
| `migrate-to-strateo`   | Migrer un projet existant avec `MIGRATION.md`    |

Un agent compatible peut sélectionner la skill pertinente et charger son `SKILL.md`. Sinon, il peut
lire le fichier directement depuis les liens d'`AGENTS.md`. Les conventions, les règles Stylelint et
les vérifications restent obligatoires quel que soit l'agent. Les skills de maintenance de Strateo
ne sont pas distribuées aux projets.

### Utiliser les skills avec plusieurs agents

Chaque skill n'existe qu'une fois, dans `.agents/skills/`. Codex, Cursor, GitHub Copilot, Gemini CLI,
Mistral Vibe et d'autres lisent directement ce dossier. Les agents qui cherchent leurs skills ailleurs,
comme Claude Code, les trouvent grâce à `AGENTS.md`, qui indique laquelle ouvrir selon la tâche. Il n'y a
donc rien à configurer.

::: warning Si le projet contient un `CLAUDE.md`
Par défaut, Claude Code lit un `CLAUDE.md` ou un `CLAUDE.local.md` **à la place** d'`AGENTS.md`
([documentation](https://code.claude.com/docs/en/memory#agents-md)). Déplacez son contenu dans `AGENTS.md`
puis supprimez-le, ou ajoutez-y la ligne `@AGENTS.md`. La lecture directe d'`AGENTS.md` demande la
version 2.1.277 ou une version plus récente.
:::

Pour qu'une skill reste utilisable par tous, gardez un contenu neutre : du Markdown, les commandes du
projet et les seuls champs du [standard](https://agentskills.io/specification), comme `name` et
`description`.

## `MIGRATION.md`, pour un projet existant

Un second fichier, [`MIGRATION.md`](https://github.com/ymtech-labs/strateo-starter/blob/main/MIGRATION.md),
décrit l'ajout de Strateo à un projet qui a déjà des styles. L'agent lit d'abord le projet, vous pose ses
questions une par une et attend vos réponses avant de modifier un fichier : répondez « fais au mieux »
pour accepter toutes les recommandations restantes. Il règle ensuite les tokens sur les valeurs du site,
isole l'ancien CSS dans un layer `legacy`, migre les composants un par un et termine par un bilan. Il est séparé
d'`AGENTS.md` parce qu'il ne sert qu'une fois : un agent n'a pas à le lire à chaque tâche. Un nouveau
projet peut le supprimer.

Le fichier commence par aider l'agent à reconnaître la situation : nouveau projet, migration complète ou
ajout à côté de styles qui restent. Si le code ne permet pas de trancher, l'agent vous pose la question. Un
projet existant n'a pas encore ces instructions :
[donnez-lui le lien du guide](./getting-started#avec-un-agent-de-code) la première fois.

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
vérifications, et `AGENTS.md` avec les skills fournit le contexte de travail. Ces outils ne viendront
que si un besoin réel apparaît à l'usage.
