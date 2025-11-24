# Contributing to Minesweeper

Thank you for your interest in contributing to this project!

## 📏 Coding Standards

### Style
- We use **Prettier** for code formatting.
- We use **ESLint** for code quality.
- Please run `npm run lint` before committing.

### TypeScript
- Use explicit types where possible.
- Avoid `any`.
- The project targets `ES2015`.

## 🧪 Testing
- All new features must be tested.
- We use **Jest** for testing.
- Run tests with `npm test`.
- Check coverage with `npm run test:coverage`.

## 📦 Git Workflow
- **Master/Main** branch should always be stable.
- Create feature branches for new developments.
- Commit messages should be clear and descriptive.
- Update `CHANGELOG.md` when making significant changes.

## 🚀 Getting Started
1. Install dependencies: `npm install`
2. Build the project: `npm run build`
3. Start local server: `npx http-server . -o -c-1`
