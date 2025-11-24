const { toHaveNoViolations } = require('jest-axe');
const axe = require('jest-axe').axe;
const Minesweeper = require('../dist/script.js');

expect.extend(toHaveNoViolations);

describe('Minesweeper Accessibility', () => {
    let game;

    beforeEach(() => {
        document.body.innerHTML = `
            <main>
                <h1>Démineur</h1>
                <div id="controls">
                    <button id="restart">🔄 Recommencer</button>
                </div>
                <div id="board"></div>
            </main>
        `;
        game = new Minesweeper();
    });

    test('should have no accessibility violations on initial load', async () => {
        const results = await axe(document.body);
        expect(results).toHaveNoViolations();
    });

    test('board should be accessible', async () => {
        // Check if cells are accessible (might fail if they are just divs without roles)
        // This test helps identify if we need to add ARIA roles.
        // For now, let's just check the container.
        const board = document.getElementById('board');
        const results = await axe(board);
        expect(results).toHaveNoViolations();
    });
});
