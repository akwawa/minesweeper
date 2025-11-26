# Roadmap - Démineur

Ce fichier liste les améliorations prévues pour le projet Démineur.

## 🛠️ Technique (Priorité)
- [x] **Architecture** : Séparer la logique du jeu (Game Logic) de l'interface utilisateur (UI) pour faciliter les tests et la maintenance.
- [x] **Bundler (Vite)** : Migrer vers Vite pour un environnement de développement moderne et une gestion efficace des modules ES.
- [x] **Tests Unitaires** : Améliorer la couverture de tests sur la logique pure (sans dépendance au DOM) avec Jest.
- [x] **CI/CD** : Mettre en place des actions GitHub pour lancer les tests automatiquement.
- [x] **Qualité du code** : Activer le mode strict TypeScript et supprimer les hacks CommonJS (`module.exports`) au profit des modules ES standards.

## 🎮 Gameplay
- [x] **Niveaux de difficulté** : Ajouter un sélecteur pour Débutant (9x9), Intermédiaire (16x16), Expert (30x16).
- [x] **Compteur de mines** : Afficher le nombre de mines restantes (Mines totales - Drapeaux posés).
- [x] **Chronomètre** : Ajouter un timer pour suivre le temps de jeu.
- [x] **Protection au premier clic** : Garantir que le premier clic n'est jamais une mine.
- [ ] **Double clic (Chording)** : Révéler les cases adjacentes si le bon nombre de drapeaux est posé autour d'un chiffre.

## 🎨 Interface (UI/UX)
- [ ] **Design moderne** : Améliorer le style CSS (couleurs, ombres, police).
- [ ] **Animations** : Ajouter des transitions pour la révélation des cases et la fin de partie.
- [ ] **Responsive Design** : Adapter l'affichage pour les mobiles.
- [ ] **Mode Sombre** : Ajouter un thème sombre.
