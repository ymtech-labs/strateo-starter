---
url: /strateo-starter/guide/philosophy.md
---
# Philosophie

> **BEM d'abord, ITCSS pour structurer, SCSS pour mutualiser, utilitaires avec parcimonie.**

Strateo CSS est un **starter** : un point de départ pour écrire son propre CSS de façon structurée,
que ce CSS soit écrit par une personne ou par un agent de code. Ce n'est ni une bibliothèque à installer
ni une boîte de classes à assembler dans le HTML. Cette page présente ce choix et le compare à l'approche utility-first de
[Tailwind CSS](https://tailwindcss.com/). Le but n'est pas de désigner un gagnant : chaque point donne
les avantages **et** les limites des deux approches, et le [tableau final](#quel-outil-pour-quel-projet)
recommande l'une ou l'autre selon le projet.

## Pensé pour les agents de code

C'est le fil conducteur du starter. Sa valeur tient moins au code qu'il évite d'écrire qu'aux règles
qu'il permet de faire respecter : chaque style a une couche, chaque classe suit BEM, chaque valeur vient
d'un token.

Ce cadre compte davantage quand une partie du CSS est générée par des agents de code. Produire du CSS ne
coûte presque plus rien ; le garder cohérent, si. Sans cadre, deux agents créent deux cartes presque
identiques avec des valeurs légèrement différentes. Avec Strateo CSS, ils partent des mêmes tokens et
des mêmes conventions, que `AGENTS.md` leur décrit, et les [garde-fous Stylelint](./linting) refusent
une valeur en dur ou un nom hors BEM.

Les quatre principes ci-dessous ne sont donc pas seulement des préférences de style : ce sont des règles
assez simples pour être écrites dans un fichier, lues par un agent et vérifiées par un lint.

La limite est réelle : les modèles connaissent bien mieux Tailwind que Strateo CSS. Le starter la
compense en donnant ses règles explicitement, dans le dépôt et dans une documentation lisible par les
machines (`llms.txt`, catalogue de tokens en JSON). Voir [Agents de code](./coding-agents), et
[Pourquoi partir de Strateo ?](./why-strateo) pour la comparaison avec un projet qui part de rien.

## Les quatre principes

1. **BEM d'abord.** Une interface se construit avec des composants nommés (`.card`, `.card__title`,
   `.card--featured`) qui encapsulent leurs styles. Une variante récurrente devient un modifier.
2. **ITCSS pour structurer.** Les styles sont rangés par portée et par spécificité, de `settings` à
   `utilities`, et placés dans des cascade layers natives. Voir [Architecture](./architecture).
3. **SCSS pour mutualiser.** Tokens, maps, fonctions et mixins évitent de répéter les valeurs, et
   vérifient à la compilation qu'un token existe.
4. **Utilitaires avec parcimonie.** Quelques classes `u-` pour un ajustement ponctuel, jamais pour
   reconstruire un composant.

## Ce qui distingue Strateo CSS

Deux points font la différence en pratique. Ils sont formulés ici avec leurs nuances.

**Un style de composants portable.** Tailwind fonctionne lui aussi avec n'importe quel framework, ou
sans framework. Ce qui devient dépendant d'un framework, c'est le design system construit avec lui : la
réutilisation vit dans des composants React ou Vue, et le style est écrit dans leur JSX ou leur template.
Avec Strateo CSS, **le style des composants lui-même** (`.card`, `.button--outline`) est du CSS
autonome : il se réutilise tel quel dans un projet React, un thème WordPress, un site Astro ou une page
HTML, sans réécriture.

**Un DOM lisible.** Un nom de classe BEM dit l'intention de l'élément (`card card--featured`) plutôt que
la liste de ses propriétés, ce qui facilite la lecture du HTML et le débogage dans les outils de
développement. C'est en partie une question de préférence : les partisans de Tailwind trouvent plus clair
de voir le style directement dans le balisage, et cet argument se défend tout autant.

## Vue d'ensemble

|                  | Strateo CSS                                    | Tailwind CSS                                                              |
| ---------------- | ---------------------------------------------- | ------------------------------------------------------------------------- |
| Unité de travail | Le composant BEM, écrit en SCSS                | La classe utilitaire, composée dans le HTML                               |
| Où vit le style  | Dans les feuilles de style                     | Dans les attributs `class` du balisage                                    |
| Poids du CSS     | Socle fixe, puis grandit avec chaque composant | Généré à la demande, grandit avec le nombre d'utilitaires distincts       |
| Design tokens    | Maps SCSS, émises en custom properties         | Variables de thème (`@theme`), émises en custom properties                |
| Réutilisation    | Un composant = un nom de classe                | Un composant du framework JS, ou `@apply`                                 |
| Outillage requis | Un compilateur Sass                            | Le moteur Tailwind dans la chaîne de build                                |
| Écosystème       | Personnel, à documenter et maintenir soi-même  | Très large : documentation, plugins, kits de composants, outils d'éditeur |
| À apprendre      | BEM, ITCSS, SCSS, et nommer les choses         | Le vocabulaire des utilitaires et des variantes (`hover:`, `md:`…)        |

## Les points de comparaison

### Poids du CSS

**Strateo CSS.** Le socle complet pèse environ 20 Ko minifié, 4,5 Ko après gzip (mesuré sur la
version 0.1). Ce n'est qu'un point de départ : **chaque composant ajouté par le projet ajoute son propre
CSS**, donc le poids augmente avec la taille du design system. Plusieurs leviers limitent cette
croissance :

* la compression (gzip, brotli) est très efficace sur du CSS BEM, qui répète beaucoup les mêmes motifs ;
* les objets (`o-stack`, `o-grid`, `o-container`) et les tokens évitent de réécrire la mise en page et les
  valeurs dans chaque composant ;
* les [imports à la carte](./selective-imports) et le découpage par page ne chargent que ce qui sert ;
* un fichier CSS stable reste en cache entre les pages et les visites.

Aucun chiffre ne remplace une mesure sur le projet réel : l'ordre de grandeur dépend surtout de la
discipline de l'équipe (réutiliser objets et tokens plutôt que dupliquer).

**Tailwind CSS.** Le moteur analyse les sources et n'émet que les classes utilisées. Comme les mêmes
utilitaires reviennent partout, **le CSS tend à plafonner** quand le projet grandit ; la documentation de
Tailwind indique que la plupart des projets envoient moins de 10 Ko de CSS compressé. En contrepartie, le
poids se déplace en partie dans le **HTML**, plus long, qui est souvent moins mis en cache que le CSS
(mais se compresse bien lui aussi).

**En résumé :** sur un gros design system, Tailwind produit généralement un CSS plus léger. Strateo CSS
reste raisonnable si l'on mutualise, mais il faut le surveiller.

### Où vit le style et lisibilité du HTML

**Strateo CSS.** Le HTML décrit **ce qu'est** un élément, la feuille de style **à quoi il ressemble** :

```html
<article class="card card--featured">
  <h2 class="card__title">Titre</h2>
</article>
```

Le DOM est lisible dans les outils de développement et le balisage reste stable quand le style change.
Limites : il faut nommer chaque bloc et élément, naviguer entre le HTML et le SCSS, et du CSS mort peut
s'accumuler si l'on supprime un composant sans supprimer ses styles.

**Tailwind CSS.** Le style est visible là où il s'applique : pas de nom à inventer, pas de fichier à
ouvrir, et supprimer un élément supprime son style, donc pas de CSS mort. Limites : les listes de
classes deviennent longues, se relisent moins bien en revue de code et dans le DOM, et décrivent
l'apparence plutôt que le rôle de l'élément.

### « Avec React, un composant Tailwind se modifie aussi à un seul endroit »

C'est vrai. Dans une application React, Vue ou Svelte, le composant JavaScript isole déjà le balisage et
ses classes : changer toutes les cartes d'un design system se fait dans `Card.tsx`, une seule fois.
L'argument du « style à un seul endroit » ne départage donc pas les deux approches dans ce contexte.

Les différences qui restent :

* **Indépendance vis-à-vis du framework.** Le même `.card` fonctionne avec React, Vue, Astro, Twig,
  WordPress ou du HTML pur. Un design system en composants React + Tailwind reste lié à React. Les
  classes Tailwind sont elles aussi portables, mais la réutilisation, elle, vit dans les composants JS.
* **Séparation des rôles.** Avec Strateo CSS, un changement visuel produit un diff dans le SCSS sans
  toucher à la logique. Avec Tailwind, structure et apparence évoluent dans le même fichier, ce que
  beaucoup d'équipes considèrent justement comme un avantage (tout est au même endroit).
* **Variantes.** Strateo CSS exprime une variante par un modifier qui ajuste des custom properties, sans
  JavaScript. Avec Tailwind, les variantes passent souvent par des classes conditionnelles assemblées en
  JavaScript (`clsx`, `cva`), outillage bien rodé mais supplémentaire. Tailwind v4 expose lui aussi ses
  tokens en custom properties : la différence porte sur les variantes de composant, pas sur les tokens.

### Tokens et thèmes

Les deux approches émettent leurs tokens en custom properties, ce qui permet un thème à l'exécution
(mode sombre, thème par section). Strateo CSS ajoute une vérification à la compilation : `token(radius,
xxl)` fait échouer le build si le token n'existe pas. Tailwind offre l'équivalent côté éditeur
(autocomplétion, avertissements de l'extension officielle) plutôt qu'à la compilation.

### Outillage, écosystème et maintenance

**Strateo CSS** ne demande qu'un compilateur Sass, sans moteur de génération dans la chaîne de build.
En contrepartie, c'est un starter personnel : pas de communauté, pas de kits de composants tout
faits, pas de plugin d'éditeur dédié. La documentation, les mises à jour et la formation des nouveaux
arrivants reposent sur le projet lui-même.

**Tailwind CSS** dispose d'un écosystème très large et d'une documentation de référence, ce qui facilite
le recrutement et l'intégration de nouveaux développeurs. En contrepartie, le projet dépend d'un outil
tiers dont les versions majeures peuvent demander une migration.

### Courbe d'apprentissage

BEM et ITCSS demandent de la rigueur : bien découper les blocs, choisir la bonne couche, résister à la
tentation d'un sélecteur trop spécifique. Les règles Stylelint du projet aident, mais ne remplacent pas
la revue. Tailwind se prend en main vite pour qui connaît CSS, mais son vocabulaire et ses variantes
représentent aussi un apprentissage, et un code Tailwind mal factorisé en composants devient vite
répétitif.

## Quel outil pour quel projet ?

| Type de projet                                            | Recommandation                    | Pourquoi                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| --------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Site vitrine, landing page                                | Les deux conviennent              | Peu de composants : le poids n'est pas un enjeu. Choisir selon les habitudes de l'équipe.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| CMS ou templates serveur (WordPress, Twig, Blade…)        | **Strateo CSS**                   | Pas de composants JS pour factoriser les classes : des classes sémantiques évitent de dupliquer de longues listes d'utilitaires dans les templates.                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| HTML produit par des rédacteurs ou un éditeur riche       | **Strateo CSS**                   | Le style doit s'appliquer à un balisage simple que l'on ne contrôle pas classe par classe.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Application SPA en React, Vue ou Svelte                   | **Tailwind CSS**, en général      | Les composants JS portent déjà la réutilisation, et l'écosystème (kits, `cva`) y est très mature.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Design system partagé entre plusieurs frameworks          | **Strateo CSS**                   | Un CSS indépendant de tout framework se réutilise tel quel en React, Vue, PHP ou HTML pur.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Équipe déjà formée à Tailwind                             | **Tailwind CSS**                  | Le coût du changement dépasse rarement le bénéfice, sauf besoin couvert par une autre ligne (CMS, multi-frameworks).                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Équipe à l'aise avec CSS, SCSS et BEM                     | **Strateo CSS**                   | L'équipe exploite directement ses compétences, sans couche d'abstraction supplémentaire.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Prototypage rapide, MVP                                   | **Tailwind CSS**                  | On itère sur le style sans quitter le balisage ni nommer les choses.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Projet long terme, plusieurs équipes                      | Selon le contexte                 | Strateo CSS si le design system doit survivre aux changements de framework ; Tailwind si l'enjeu principal est de recruter et d'intégrer vite.                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Très grand design system, poids du CSS critique           | **Tailwind CSS**, en général      | Son CSS plafonne, alors que celui de Strateo CSS grandit avec chaque composant.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Micro-frontends (plusieurs équipes, plusieurs frameworks) | **Strateo CSS**, avec précautions | Architecture surtout pertinente dans les grandes organisations. Le shell charge un seul CSS partagé, les tokens en variables CSS thèment toutes les équipes et les layers laissent chaque équipe surcharger sans conflit de spécificité. Avec Tailwind, chaque micro-frontend compile souvent son propre CSS (doublons, preflights concurrents), sauf build partagé ou option `prefix`. Précautions : une seule version de Strateo pilotée par le shell, CSS à injecter dans chaque shadow root (les variables CSS, elles, le traversent), et le préfixe `$prefix` contre les collisions de noms. |
| E-mails HTML                                              | Aucun des deux tel quel           | Les clients mail gèrent mal les custom properties et les cascade layers : il faut un outil dédié qui inline le CSS.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Projet sans chaîne de build JavaScript                    | **Strateo CSS**, de peu           | Un compilateur Sass suffit, voire le CSS compilé seul. Tailwind fonctionne aussi avec sa CLI autonome, en scannant les templates.                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

## Les utilitaires dans Strateo CSS

Les classes `u-` existent pour les cas où écrire un modifier serait disproportionné :

```html
<!-- Un espacement en plus, sur une seule page -->
<section class="card u-mt-8">…</section>
```

Dès qu'une même combinaison revient, elle appartient au composant. Le jeu d'utilitaires reste
volontairement petit (espacements, visibilité, quelques helpers). Il n'a pas de préfixes d'état ou de
breakpoint (`hover:`, `md:`…) : seuls deux helpers de visibilité dépendent de la largeur d'écran.

::: info Pourquoi « Strateo » ?
Le nom vient de *strate*, une couche. Il rappelle l'empilement des couches ITCSS et des cascade layers
natives sur lesquelles repose le starter. Le suffixe *-eo* en fait un nom court et facile à retenir.
:::

Pour les évolutions envisagées, voir la [feuille de route](/roadmap) : une vision
indicative, sans engagement.
