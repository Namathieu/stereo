# Stéréopoly — Guide & Répertoire des Métiers

🌐 **Site en ligne :** https://namathieu.github.io/stereo/

Un guide communautaire non officiel conçu pour **faciliter la compréhension des métiers dans [Stéréopoly](https://stereopoly.fr)** et aider les joueurs — débutants comme confirmés — à choisir et maîtriser leur carrière.

---

## À propos du projet

Ce site regroupe de façon claire et accessible l'ensemble des **28 métiers** de Stéréopoly répartis en **8 domaines professionnels**, dont **5 métiers accessibles sans diplôme**.

Pour chaque profession, vous trouverez une fiche dédiée détaillant :
- les **diplômes et spécialisations** requis ;
- les **étapes de démarrage** et prérequis ;
- les **missions quotidiennes** et bonnes pratiques ;
- le fonctionnement de la **rémunération** ;
- le **cadre légal** applicable (basé sur les lois officielles analysées).

Le répertoire propose également une **recherche instantanée**, des **filtres rapides** (sans diplôme, secteur public, secteur privé) ainsi qu'un **thème clair / sombre**.

---

## Transparence : développement assisté par IA

Le **contenu** de ce guide (informations, explications et suivi des métiers) est **rédigé et maintenu par mes soins**. Le **code et l'implémentation technique du site** (HTML, CSS, JavaScript et mise en page) sont quant à eux **codés et implémentés à l'aide d'une intelligence artificielle**, afin de proposer une interface claire, lisible et rapide à consulter.

Comme Stéréopoly évolue régulièrement, **vos retours et corrections restent précieux** pour garder ce guide fiable et à jour.

---

## Contribuer

**Toutes les contributions sont les bienvenues !** Que vous soyez joueur occasionnel, expert d'un métier ou développeur, vous pouvez aider de plusieurs façons :

- **Signaler une erreur ou un changement de règle** en ouvrant une [Issue](https://github.com/Namathieu/stereo/issues) (diplôme modifié, nouvelle loi, salaire ajusté, coquille…).
- **Modifier ou enrichir une fiche métier** directement dans le dossier `metiers/` via une *Pull Request*.
- **Améliorer l'interface ou les fonctionnalités** (`index.html`, `css/`, `js/`).
- **Proposer de nouvelles idées** pour rendre le guide encore plus utile à la communauté.

### Structure du dépôt

```text
.
├── index.html          # Page d'accueil et répertoire filtrable des métiers
├── metiers/            # Les 28 fiches détaillées (une page HTML par métier)
├── css/                # Feuilles de style
├── js/                 # Recherche, filtres et gestion du thème
└── assets/             # Logo et captures d'écran illustrant les fiches
```

### Prévisualiser en local

Aucune installation ni compilation n'est nécessaire : ouvrez simplement `index.html` dans votre navigateur, ou lancez un serveur local :

```bash
python3 -m http.server 8000
```

Puis rendez-vous sur `http://localhost:8000`.
