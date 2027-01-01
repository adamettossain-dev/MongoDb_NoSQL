# MongoDB · Guide pratique

[Consulter le guide](https://adamettossain-dev.github.io/MongoDb_NoSQL/)

21 sections pour apprendre à manipuler des documents avec MongoDB. Le guide s’appuie sur une collection de voitures pour illustrer les filtres, les opérations CRUD, les agrégations et les index.

## Essayer le guide

Recherche `$group` pour retrouver les exemples d’agrégation. Dans le simulateur, avance de `$match` à `$limit` pour voir comment chaque étape transforme les résultats. Les simulations utilisent huit documents en mémoire et fonctionnent sans serveur MongoDB.

## Développement local

À la racine du dépôt, lance `python -m http.server 8000` et ouvre [localhost:8000](http://localhost:8000). Aucune compilation nécessaire.

| Fichier | Contenu |
| --- | --- |
| `index.html` | Sommaire, leçons, exemples et exercices corrigés |
| `assets/css/style.css` | Mise en page, navigation mobile, styles d’impression |
| `assets/js/data.js` | Jeu de données et fonctions partagées |
| `assets/js/sorting.js` | Simulation de `sort`, `skip` et `limit` |
| `assets/js/aggregation.js` | Pipeline pas à pas et lecture automatique |
| `assets/js/snippets.js` | Affichage et copie des exemples |
| `assets/js/navigation.js` | Recherche, navigation, suivi de lecture et impression |

Conserve l’ordre des scripts dans `index.html`. Pour ajouter une section, associe son identifiant à un lien du sommaire et renseigne `data-title` pour la recherche.

## Vérifier une modification

Teste une recherche, change les trois paramètres du tri puis compare les résultats avec le code affiché. Relis chaque étape du pipeline et vérifie le sommaire sur un écran étroit.
