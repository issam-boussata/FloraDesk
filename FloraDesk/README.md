# FloraDesk — Gestion Intelligente de Pépinière

\<p align="center">   \<strong>Une solution web moderne pour simplifier la gestion d'une pépinière.\</strong> \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)" alt="HTML5"/>   \<img src="[https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge\&logo=tailwindcss\&logoColor=white)" alt="Tailwind CSS"/>   \<img src="[https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)" alt="JavaScript"/>   \<img src="[https://img.shields.io/badge/Open--Meteo-API-2E8B57?style=for-the-badge](https://img.shields.io/badge/Open--Meteo-API-2E8B57?style=for-the-badge)" alt="Open-Meteo"/> \</p>

---

## Présentation du projet

**FloraDesk** est une application web Front-End développée pour faciliter la gestion quotidienne d'une pépinière spécialisée dans les plantes ornementales, aromatiques et fruitières.

L'application permet de centraliser la gestion de l'inventaire, de surveiller les niveaux de stock, de consulter les conditions météorologiques en temps réel et de suivre les performances de la pépinière à travers un tableau de bord dynamique.

Développé entièrement en **JavaScript Vanilla**, sans framework JavaScript, FloraDesk propose une interface intuitive, responsive et accessible, adaptée aux besoins d'un responsable de pépinière.

## Objectifs du projet

- Digitaliser la gestion de l'inventaire d'une pépinière.
- Simplifier les opérations de gestion des plantes.
- Prévenir les ruptures de stock grâce aux alertes visuelles.
- Suivre les indicateurs clés de performance (KPIs).
- Consulter la météo selon la ville sélectionnée.
- Faciliter la recherche, le filtrage et le tri des plantes.
- Garantir une expérience utilisateur fluide sur tous les appareils.

## Fonctionnalités principales

### 1. Tableau de bord dynamique

Un tableau de bord permettant de visualiser les indicateurs essentiels de l'inventaire :

- Nombre total de références de plantes.
- Quantité globale des unités en stock.
- Valeur financière totale de l'inventaire en DH.
- Nombre total  des plantes en stock crétique.
- Mise à jour automatique des KPIs après chaque opération.

### 2. Gestion de l'inventaire (CRUD)

Gestion complète des plantes :

- **Ajouter :** création d'une nouvelle fiche plante.
- **Afficher :** consultation des plantes sous forme de cartes.
- **Modifier :** mise à jour des informations d'une plante.
- **Supprimer :** suppression avec confirmation préalable.

Chaque plante contient différentes informations :

- Nom commun.
- Nom scientifique.
- Catégorie.
- Exposition.
- Quantité disponible.
- Prix unitaire.
- URL de l'image.

### 3. Gestion du stock critique

- Détection automatique des plantes dont la quantité est inférieure ou égale à 5 unités.
- Affichage d'un badge « Stock critique ».
- Identification rapide des plantes nécessitant un réapprovisionnement.

### 4. Recherche, filtrage et tri

- Recherche dynamique par nom commun ou scientifique.
- Filtrage par catégorie de plante.
- Tri alphabétique (A-Z / Z-A).
- Tri par prix croissant et décroissant.
- Tri selon la quantité disponible.
- Affichage d'un Empty State lorsqu'aucun résultat ne correspond à la recherche.

### 5. Widget météo par ville

Intégration de l'API publique **Open-Meteo** pour consulter les conditions météorologiques selon la ville recherchée par l'utilisateur.

Informations disponibles :

- Température actuelle.
- Vitesse du vent.
- Précipitations.
- Conseils d'entretien adaptés aux conditions météorologiques.

Fonctionnalités complémentaires :

- Recherche d'une ville par son nom.
- Récupération des coordonnées géographiques.
- Affichage des données météorologiques en temps réel.
- Indicateur de chargement (Loader).
- Gestion des erreurs réseau et des villes introuvables.

### 6. Validation des formulaires

- Validation des champs à l'aide des expressions régulières (Regex).
- Vérification des noms et des informations saisies.
- Contrôle des prix positifs.
- Vérification des quantités entières.
- Validation de l'URL de l'image lorsqu'elle est renseignée.
- Affichage de messages d'erreur accessibles.

### 7. Persistance des données

Utilisation de **LocalStorage** pour :

- Sauvegarder automatiquement les modifications de l'inventaire.
- Conserver les plantes ajoutées, modifiées ou supprimées.
- Retrouver les données après le rechargement de la page.

### 8. Gestion des états de l'interface

L'application prend en charge différents états :

- Loading State : pendant le chargement des données.
- Empty State : lorsqu'aucune donnée n'est disponible.
- Error State : lorsqu'une erreur survient.
- Success Feedback : confirmation des opérations réalisées.

---

## Technologies utilisées

| Technologie             | Utilisation                        |
| ----------------------- | ---------------------------------- |
| HTML5                   | Structure sémantique               |
| Tailwind CSS v4         | Design et Responsive Design        |
| JavaScript Vanilla ES6+ | Logique et interactions            |
| Font Awesome            | Icônes                             |
| JSON                    | Données initiales des plantes      |
| Fetch API               | Récupération des données           |
| Open-Meteo API          | Informations météorologiques       |
| LocalStorage            | Persistance des données            |
| Git                     | Gestion des versions               |
| GitHub                  | Hébergement du code et déploiement |

### Concepts JavaScript appliqués

- Manipulation dynamique du DOM.
- Modules JavaScript (`import` / `export`).
- Tableaux d'objets.
- Méthodes `map()`, `filter()`, `reduce()` et `sort()`.
- Programmation asynchrone (`async / await`).
- Gestion des erreurs (`try / catch`).
- Expressions régulières (Regex).
- Gestion des événements.
- Stockage local avec LocalStorage.

---

## Architecture du projet

```text
setnance-croisee-js/
│
├── data/
│   ├── plants.json
│   └── store.js
│
├── js/
│   ├── app.js
│   ├── dashboard.js
│   ├── filters.js
│   ├── plants.js
│   ├── service.js
│   ├── validation.js
│   └── weather.js
│
├──assets/
│    └──screenshots/
│          └──Widget-météo.png
│          └──plants.png.png
│          └──kpis.png.png
│          └──Formulaire.png.png
│
│
├── index.html
│
└── README.md
```

### Description des fichiers

#### data/

- `plants.json` : contient les données initiales des plantes.
- `store.js` : centralise la gestion et le stockage des données de l'inventaire.

#### js/

- `app.js` : point d'entrée principal de l'application et initialisation des modules.
- `dashboard.js` : calcul et affichage des indicateurs clés (KPIs).
- `filters.js` : gestion de la recherche, du filtrage et du tri.
- `plants.js` : gestion de l'affichage et des opérations CRUD des plantes.
- `service.js` : gestion des services et des opérations liées aux données.
- `validation.js` : validation des formulaires avec des expressions régulières.
- `weather.js` : récupération et affichage des informations météorologiques.

#### index.html

Contient la structure HTML principale de l'application et l'intégration des ressources CSS et JavaScript.

---

## Installation et lancement

### Prérequis

- Un navigateur web moderne.
- Visual Studio Code.
- L'extension Live Server.
- Une connexion Internet pour accéder à l'API météo.

### 1. Cloner le dépôt

```bash
git clone https://github.com/issam-boussata/FloraDesk.git
```

### 2. Accéder au dossier

```bash
cd FloraDesk
```

### 3. Ouvrir le projet

```bash
code .
```

### 4. Lancer l'application

Ouvrir le fichier `index.html` avec l'extension **Live Server** dans Visual Studio Code.

L'application sera accessible sur une adresse locale fournie par Live Server.

> Important : il est recommandé d'utiliser un serveur local pour assurer le bon chargement des fichiers JSON et des modules JavaScript.

---

## APIs utilisées

### Open-Meteo Weather API

Permet de récupérer les conditions météorologiques actuelles sans clé API.

Documentation : [https://open-meteo.com/en/docs](https://open-meteo.com/en/docs)

### Open-Meteo Geocoding API

Permet de convertir le nom d'une ville en coordonnées géographiques (latitude et longitude).

Documentation : [https://open-meteo.com/en/docs/geocoding-api](https://open-meteo.com/en/docs/geocoding-api)

---

## Accessibilité et Responsive Design

FloraDesk propose une interface adaptée aux différents appareils et respecte les bonnes pratiques d'accessibilité.

- Utilisation des balises HTML5 sémantiques.
- Labels associés aux champs des formulaires.
- Attributs ARIA appropriés.
- Navigation au clavier.
- Messages de validation accessibles.
- Interface responsive avec Tailwind CSS.

Résolutions ciblées :

| Appareil | Résolution |
| -------- | ---------: |
| Mobile   |      375px |
| Tablette |      768px |
| Desktop  |     1440px |

---

## 📸 Captures d'écran

### Tableau de bord

![Tableau de bord](assets/screenshots/kpis.png)

### Gestion de l'inventaire

![Gestion de l'inventaire](assets/screenshots/plants.png)


### Widget météo

![Widget météo](assets/screenshots/Widget-météo.png)

### Formulaire de gestion des plantes

![Formulaire](assets/screenshots/Formulaire.png)

---

## Déploiement

L'application est déployée avec **GitHub Pages**.

🔗 **Accéder à FloraDesk :** [Voir l'application en ligne](https://issam-boussata.github.io/FloraDesk/)

**Dépôt GitHub :** [Consulter le code source](https://github.com/issam-boussata/FloraDesk.git)

---


\<p align="center">
&#x20;  \<strong>FloraDesk\</strong>
&#x20; \<br/>
&#x20; \<em>Simplifier la gestion, cultiver l'efficacité.\</em>
\</p>
