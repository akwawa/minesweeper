# Roadmap - Démineur

Ce fichier suit l'évolution du projet et liste les idées futures.

## ✅ Fonctionnalités Terminées

### v1.2.0 - Feature Pack (Actuel)
- [x] **Tableau des Scores (Leaderboard)** : Sauvegarder les meilleurs temps localement.
- [x] **Difficulté Personnalisée** : Grilles sur mesure (taille/mines).
- [x] **Effets Sonores** : Audio synthétique (Web Audio API) pour l'immersion.
- [x] **Support Mobile Avancé** : Long Press pour les drapeaux, Haptics.
- [x] **PWA** : Installation sur mobile/desktop, mode hors-ligne.
- [x] **Thèmes** : Sélecteur de thèmes (Moderne, Rétro, Pastel, Cyberpunk).
- [x] **Solveur / Indices** : Aide logique pour les situations bloquantes.

### v1.1.0 - Modernisation & Refactor
- [x] **Architecture** : Séparation Logique/UI.
- [x] **Tech Stack** : Migration vers Vite + TypeScript Strict.
- [x] **Tests** : Couverture Jest sur la logique.
- [x] **Gameplay** : Timer, Compteur, Protection 1er clic, Chording.
- [x] **UI** : Design moderne, Dark Mode, Responsive.

---

## 🚀 Idées & Améliorations Futures

### 🎮 Gameplay & Mécaniques
- [ ] **Mode "Sans Devinette"** : Générer des grilles garanties résolubles sans hasard.
- [ ] **Mode Campagne** : Une série de niveaux avec difficulté croissante.
- [ ] **Grille Hexagonale** : Une variante classique avec 6 voisins au lieu de 8.
- [ ] **Challenge Quotidien** : Une grille unique par jour (seed basée sur la date) pour que tout le monde joue la même.

### 🎨 Interface & Expérience (UX)
- [ ] **Statistiques Avancées** : Graphiques de progression, taux de victoire, temps moyen.
- [ ] **Accessibilité (A11y)** : Navigation complète au clavier, support lecteurs d'écran.
- [ ] **Replay** : Enregistrer et revoir sa partie (utile pour analyser ses erreurs).
- [ ] **Zoom Desktop** : Contrôles de zoom/pan aussi sur PC (pour les écrans 4K ou très grandes grilles).

### 🌍 Social & Online (Nécessite Backend)
- [ ] **Leaderboard Global** : Comparer ses scores avec le monde entier.
- [ ] **Multijoueur Versus** : Course contre la montre sur la même grille.
- [ ] **Partage de Score** : Générer une image ou un lien pour partager sa victoire.

### 🛠️ Technique
- [ ] **Refonte CI/CD** : Intégration SonarQube/SonarCloud, Pipeline complet (Lint, Test, Build).
- [ ] **Tests E2E** : Tests complets avec Playwright pour valider l'interface.
- [ ] **Optimisation Solver** : Utiliser WebAssembly (Rust) pour le solveur sur des grilles géantes (100x100+).
- [ ] **Internationalisation (i18n)** : Traduire le jeu (Anglais, Espagnol, etc.).
