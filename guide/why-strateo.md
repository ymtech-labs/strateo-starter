---
url: /strateo-starter/guide/why-strateo.md
---
# Pourquoi partir de Strateo ?

Un agent de code écrit aujourd'hui du CSS correct sans aucun starter. La question n'est donc pas « peut-on
s'en passer ? », mais « que se passe-t-il au bout de dix sessions, de trois agents et de deux personnes ? ».
Cette page compare honnêtement les deux points de départ, avec un agent dans les deux cas, et dit aussi
quand Strateo n'apporte rien.

## Le même projet, deux points de départ

### Sans rien

On ouvre un dépôt vide et on demande à un agent une page avec un en-tête, des cartes et un formulaire.

Ce qui fonctionne bien : l'agent écrit du CSS moderne et valide, il connaît BEM, et il crée même des
custom properties si on le lui demande. Le premier résultat est souvent propre.

Ce qui dérive, session après session :

* **Les noms changent.** `--primary` dans une session, `--color-brand` dans la suivante, `$main-color`
  dans un fichier SCSS ajouté plus tard. Rien n'indique lequel fait foi.
* **Les échelles se multiplient.** Un espacement de `12px` ici, `0.75rem` là, `spacing(3)` ailleurs. Les
  breakpoints passent de `768px` à `48em` selon le composant.
* **Les valeurs en dur passent.** Un `16px` ou un `#333` glissé dans un composant ne casse rien : il
  reste là jusqu'à ce qu'une personne le remarque en revue, ou jamais.
* **Les doublons apparaissent.** Deux cartes presque identiques, écrites à deux moments, avec des
  valeurs légèrement différentes.
* **Le contexte s'efface.** Les conventions vivent dans le prompt d'une session. La session suivante
  ne les a plus, sauf à les répéter à chaque fois.

Aucune de ces dérives n'est grave isolément. Ensemble, elles rendent le CSS coûteux à relire et à
faire évoluer, et chaque correction demande une intervention humaine.

### Avec Strateo

On crée le projet à partir du starter, on adapte les tokens, puis on fait la même demande à l'agent.

* **Les choix sont déjà écrits.** Les tokens existent dans `src/scss/settings/`, avec leurs noms,
  leurs échelles et leurs breakpoints. L'agent les réutilise au lieu d'en inventer.
* **Les règles sont lues à chaque session.** [`AGENTS.md`](./coding-agents) est chargé automatiquement
  par la plupart des agents : où placer un style, comment le nommer, quelle fonction utiliser pour
  chaque token. Rien à répéter dans le prompt.
* **Les écarts échouent.** Les [garde-fous Stylelint](./linting) refusent une valeur en dur, un nom hors
  BEM ou un `@import`, dans `pnpm lint` comme dans la CI. Les fonctions de token (`color(primary)`,
  `spacing(4)`) font échouer la compilation sur une faute de frappe. L'agent corrige lui-même avant
  de rendre la main.
* **Les exemples montrent la forme attendue.** Les composants fournis servent de modèles concrets :
  un nouveau composant ressemble aux autres.

### En résumé

|                             | Sans rien                                              | Avec Strateo                                          |
| --------------------------- | ------------------------------------------------------ | ----------------------------------------------------- |
| Noms et échelles de tokens  | Choisis par chaque session                             | Fixés dans `settings/`, adaptés une fois              |
| Conventions (couches, BEM)  | À répéter dans chaque prompt                           | Écrites dans `AGENTS.md`, lues à chaque session       |
| Valeur en dur, nom hors BEM | Détectés en revue, si quelqu'un les voit               | Refusés par `pnpm lint` et par la CI                  |
| Token mal orthographié      | Une `var()` qui ne résout rien, vue dans le navigateur | Erreur de compilation SCSS                            |
| Nouveau composant           | Forme libre                                            | Calqué sur des exemples existants                     |
| Coût de départ              | Nul                                                    | Adapter les tokens et supprimer les exemples inutiles |

## Ce que Strateo coûte

Partir d'un starter n'est pas gratuit. Les limites à connaître :

* **Il faut adopter sa méthode.** BEM, ITCSS et les cascade layers demandent un peu d'apprentissage, et
  un lint strict refuse des raccourcis qui passeraient ailleurs.
* **Les modèles le connaissent mal.** Ils ont appris Tailwind ou Bootstrap, pas Strateo. `AGENTS.md`
  compense ce retard, mais un agent peut encore proposer une solution hors méthode : le lint l'arrête,
  il ne l'empêche pas.
* **On hérite de code à trier.** Les composants d'exemple ne conviennent pas à tous les projets : ceux
  qui ne servent pas sont à supprimer.
* **Pas de mises à jour automatiques.** Un projet créé à partir du starter s'en détache aussitôt. Une
  amélioration du starter se reporte à la main, si elle en vaut la peine.

## « Un simple `AGENTS.md` ne suffirait pas ? »

C'est l'objection la plus sérieuse. Un fichier d'instructions écrit à la main donne déjà une bonne
partie du cadre, et il ne coûte presque rien.

Ce qu'il ne donne pas : des instructions sans vérification restent des conseils. Un agent les suit la
plupart du temps, et rien ne signale la fois où il ne les suit pas. La valeur de Strateo tient à
l'ensemble : des tokens réels auxquels les instructions renvoient, des exemples qui montrent la forme
attendue, et un lint qui rend chaque règle vérifiable. Retirez le lint, et il ne reste effectivement
qu'un `AGENTS.md`.

## Quand Strateo n'est pas utile

* **Prototype jetable, maquette d'un jour.** Le cadre coûte plus qu'il ne rapporte sur un code destiné
  à être jeté. Écrivez du CSS libre, ou utilisez Tailwind.
* **Projet déjà sous Tailwind.** Les deux méthodes s'opposent : mélanger les deux ajoute des règles
  contradictoires sans bénéfice. Gardez Tailwind et donnez ses conventions à vos agents.
* **Interface entièrement faite d'une bibliothèque de composants** (MUI, shadcn/ui, Vuetify…). Le style
  vit déjà dans la bibliothèque et son thème : Strateo n'aurait presque rien à cadrer.
* **Quelques dizaines de lignes de CSS.** Une page unique ou un outil interne minimal n'a pas besoin de
  sept couches ITCSS.
* **Pas de lint dans le flux de travail.** Si personne ne lance `pnpm lint` et que la CI est désactivée,
  la moitié de la valeur disparaît.
* **E-mails HTML.** Les clients mail gèrent mal les custom properties et les cascade layers.

Pour la comparaison détaillée avec Tailwind CSS selon le type de projet, voir
[Philosophie](./philosophy#quel-outil-pour-quel-projet).

## Pour aller plus loin

* [Démarrer](./getting-started) un projet à partir du starter.
* [Agents de code](./coding-agents) : ce que contient `AGENTS.md` et ce que publie cette documentation.
* [Garde-fous Stylelint](./linting) : la liste des règles vérifiées.
