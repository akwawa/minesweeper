# Roadmap - Démineur

Ce fichier liste les améliorations prévues pour le projet Démineur.

## 🛠️ Technique (Priorité)
- [x] **Architecture** : Séparer la logique du jeu (Game Logic) de l'interface utilisateur (UI) pour faciliter les tests et la maintenance. (v1.1.0)
- [x] **Bundler (Vite)** : Migrer vers Vite pour un environnement de développement moderne et une gestion efficace des modules ES. (v1.1.0)
- [x] **Tests Unitaires** : Améliorer la couverture de tests sur la logique pure (sans dépendance au DOM) avec Jest. (v1.1.0)
- [x] **CI/CD** : Mettre en place des actions GitHub pour lancer les tests automatiquement. (v1.1.0)
- [x] **Qualité du code** : Activer le mode strict TypeScript et supprimer les hacks CommonJS (`module.exports`) au profit des modules ES standards. (v1.1.0)

## 🎮 Gameplay
- [x] **Niveaux de difficulté** : Ajouter un sélecteur pour Débutant (9x9), Intermédiaire (16x16), Expert (30x16). (v1.1.0)
- [x] **Compteur de mines** : Afficher le nombre de mines restantes (Mines totales - Drapeaux posés). (v1.1.0)
- [x] **Chronomètre** : Ajouter un timer pour suivre le temps de jeu. (v1.1.0)
- [x] **Protection au premier clic** : Garantir que le premier clic n'est jamais une mine. (v1.1.0)
- [x] **Double clic (Chording)** : Révéler les cases adjacentes si le bon nombre de drapeaux est posé autour d'un chiffre. (v1.1.0)

## 🎨 Interface (UI/UX)
- [x] **Design moderne** : Améliorer le style CSS (couleurs, ombres, police). (v1.1.0)
- [x] **Animations** : Ajouter des transitions pour la révélation des cases et la fin de partie. (v1.1.0)
- [x] **Responsive Design** : Adapter l'affichage pour les mobiles. (v1.1.0)
- [x] **Mode Sombre** : Ajouter un thème sombre. (v1.1.0)

## 🚀 Futures Améliorations
- [x] **Tableau des Scores (Leaderboard)** : Sauvegarder les meilleurs temps pour chaque difficulté (localStorage). (v1.2.0)
- [x] **Difficulté Personnalisée** : Permettre au joueur de choisir ses propres dimensions et nombre de mines. (v1.2.0)
- [x] **Effets Sonores** : Ajouter des bruitages (clic, drapeau, explosion, victoire). (v1.2.0)
- [x] **Support Mobile Avancé** : Ajouter le "Long Press" pour poser des drapeaux et le Zoom/Pan pour les grandes grilles. (v1.2.0)
- [x] **PWA (Progressive Web App)** : Rendre le jeu installable sur téléphone et PC. (v1.2.0)
- [ ] **Thèmes Variés** : Proposer d'autres palettes de couleurs (Rétro Windows 95, Pastel, Cyberpunk...).
- [x] **Indices / Solveur** : Un bouton pour aider le joueur s'il est bloqué. (v1.2.0)
