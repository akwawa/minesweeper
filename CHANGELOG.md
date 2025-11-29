# Changelog

All notable changes to this project will be documented in this file.

## [1.1.0] - 2025-11-27

### 🛠️ Technique
- **Architecture**: Separated Game Logic from UI for better testability.
- **Bundler**: Migrated to Vite for modern development.
- **Tests**: Added comprehensive unit tests with Jest.
- **CI/CD**: Setup GitHub Actions for automated testing.
- **Quality**: Enabled Strict Mode and removed CommonJS hacks.

### 🎮 Gameplay
- **Difficulty Levels**: Added Beginner (9x9), Intermediate (16x16), and Expert (30x16).
- **Mine Counter**: Added display for remaining mines.
- **Timer**: Added game timer.
- **First Click Protection**: Guaranteed safety on the first click.
- **Chording**: Added double-click to reveal adjacent cells.

### 🎨 Interface
- **Modern Design**: Complete UI overhaul with modern CSS.
- **Animations**: Added reveal, flag pop, and mine shake animations.
- **Responsive Design**: Optimized for mobile devices with scrolling for large grids.
- **Dark Mode**: Added theme toggle with persistence.


## [1.0.0] - 2025-11-24
### Added
- Initial release of Minesweeper game.
- TypeScript implementation with `Minesweeper` class.
- Automated tests using Jest and JSDOM.
- Game Over logic:
    - Restart button hidden until game end.
    - Board interaction disabled after game end.
- Project structure with `src`, `styles`, `tests`, `dist`.
- Local server setup with `http-server`.
- Roadmap for future improvements.
