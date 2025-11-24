const Minesweeper = require('../dist/script.js');

describe('Minesweeper', () => {
    let game;

    beforeEach(() => {
        // Mock DOM
        document.body.innerHTML = `
            <div id="controls">
                <button id="restart">🔄 Recommencer</button>
            </div>
            <div id="board"></div>
        `;

        // Suppress alert
        window.alert = jest.fn();

        // Initialize game
        game = new Minesweeper();
    });

    test('initializes with correct grid size', () => {
        expect(game.rows).toBe(10);
        expect(game.cols).toBe(10);
        expect(game.mines).toBe(15);
        expect(game.grid.length).toBe(10);
        expect(game.grid[0].length).toBe(10);
    });

    test('places mines correctly', () => {
        let mineCount = 0;
        for (let r = 0; r < game.rows; r++) {
            for (let c = 0; c < game.cols; c++) {
                if (game.grid[r][c].mine) mineCount++;
            }
        }
        expect(mineCount).toBe(15);
    });

    test('computes adjacencies', () => {
        // Find a cell with no mine but adjacent mines
        // This is hard to test deterministically with random mines, 
        // but we can verify that if adjacent > 0, there are mines around.
        // Or we can mock placeMines, but let's just check consistency.

        for (let r = 0; r < game.rows; r++) {
            for (let c = 0; c < game.cols; c++) {
                const cell = game.grid[r][c];
                if (!cell.mine) {
                    // Count actual mines around
                    let count = 0;
                    const dirs = [
                        [-1, -1], [-1, 0], [-1, 1],
                        [0, -1], [0, 1],
                        [1, -1], [1, 0], [1, 1],
                    ];
                    for (const [dr, dc] of dirs) {
                        const nr = r + dr, nc = c + dc;
                        if (nr >= 0 && nr < game.rows && nc >= 0 && nc < game.cols) {
                            if (game.grid[nr][nc].mine) count++;
                        }
                    }
                    expect(cell.adjacent).toBe(count);
                }
            }
        }
    });

    test('reveals cell on click', () => {
        // Find a safe cell
        let r, c;
        do {
            r = Math.floor(Math.random() * game.rows);
            c = Math.floor(Math.random() * game.cols);
        } while (game.grid[r][c].mine);

        game.onLeftClick(r, c);
        expect(game.grid[r][c].revealed).toBe(true);
        expect(game.grid[r][c].el.classList.contains('revealed')).toBe(true);
    });

    test('flags cell on right click', () => {
        const r = 0, c = 0;
        game.toggleFlag(r, c);
        expect(game.grid[r][c].flagged).toBe(true);
        expect(game.grid[r][c].el.textContent).toBe('🚩');

        game.toggleFlag(r, c);
        expect(game.grid[r][c].flagged).toBe(false);
    });

    test('game over disables interaction', () => {
        // Force game over
        game.gameOver = true;

        const r = 0, c = 0;
        // Try to click
        game.onLeftClick(r, c);
        expect(game.grid[r][c].revealed).toBe(false);

        // Try to flag
        game.toggleFlag(r, c);
        expect(game.grid[r][c].flagged).toBe(false);
    });

    test('restart button visibility', () => {
        // Initially hidden (handled by restart() in constructor)
        expect(game.restartBtn.style.display).toBe('none');

        // Win or Lose should show it
        game.checkWin(); // Assuming we force win condition or just call revealAll logic
        // Let's just simulate loss
        const mineCell = game.grid.flat().find(c => c.mine);
        // Find coordinates
        let mr, mc;
        for (let r = 0; r < game.rows; r++) {
            for (let c = 0; c < game.cols; c++) {
                if (game.grid[r][c] === mineCell) {
                    mr = r; mc = c;
                }
            }
        }

        game.onLeftClick(mr, mc);
        expect(game.gameOver).toBe(true);
        expect(game.restartBtn.style.display).toBe('block');

        // Restart
        game.restart();
        expect(game.gameOver).toBe(false);
        expect(game.restartBtn.style.display).toBe('none');
    });
});
