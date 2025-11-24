const Minesweeper = require('../dist/script.js');

describe('Minesweeper Integration', () => {
    let game;

    beforeEach(() => {
        document.body.innerHTML = `
            <div id="controls">
                <button id="restart">🔄 Recommencer</button>
            </div>
            <div id="board"></div>
        `;
        window.alert = jest.fn();
        jest.useFakeTimers();
        game = new Minesweeper();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    test('Full Game Flow: Win Scenario', () => {
        // Mock random to place mines deterministically
        // Let's force mines to be at (0,0) to (1,4) for a 10x10 grid with 15 mines?
        // Actually, easier to just inspect the grid after init.

        // 1. Start Game
        expect(game.gameOver).toBe(false);
        expect(game.revealedCount).toBe(0);

        // 2. Find all safe cells
        const safeCells = [];
        for (let r = 0; r < game.rows; r++) {
            for (let c = 0; c < game.cols; c++) {
                if (!game.grid[r][c].mine) {
                    safeCells.push({ r, c });
                }
            }
        }

        // 3. Click all safe cells
        safeCells.forEach(({ r, c }) => {
            if (!game.grid[r][c].revealed) {
                game.onLeftClick(r, c);
            }
        });

        // Fast-forward time for alert
        jest.runAllTimers();

        // 4. Verify Win
        // Check if alert was called with win message
        expect(window.alert).toHaveBeenCalledWith(expect.stringContaining('Bravo'));
        expect(game.gameOver).toBe(true);
        expect(game.restartBtn.style.display).toBe('block');
    });

    test('Full Game Flow: Loss Scenario', () => {
        // 1. Find a mine
        let mineR, mineC;
        for (let r = 0; r < game.rows; r++) {
            for (let c = 0; c < game.cols; c++) {
                if (game.grid[r][c].mine) {
                    mineR = r; mineC = c;
                    break;
                }
            }
            if (mineR !== undefined) break;
        }

        // 2. Click the mine
        game.onLeftClick(mineR, mineC);

        // Fast-forward time for alert
        jest.runAllTimers();

        // 3. Verify Loss
        expect(window.alert).toHaveBeenCalledWith(expect.stringContaining('perdu'));
        expect(game.gameOver).toBe(true);
        expect(game.restartBtn.style.display).toBe('block');

        // 4. Verify all mines revealed
        const mines = game.grid.flat().filter(c => c.mine);
        mines.forEach(m => {
            expect(m.el.classList.contains('mine')).toBe(true);
        });
    });
});
