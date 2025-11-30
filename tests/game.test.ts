import { MinesweeperGame } from '../src/game';

describe('MinesweeperGame', () => {
    let game: MinesweeperGame;

    beforeEach(() => {
        game = new MinesweeperGame(10, 10, 10);
    });

    test('should initialize with correct dimensions and mines', () => {
        expect(game.rows).toBe(10);
        expect(game.cols).toBe(10);
        expect(game.mines).toBe(10);
        expect(game.grid.length).toBe(10);
        expect(game.grid[0].length).toBe(10);

        // Mines are not placed yet
        let mineCount = 0;
        for (let r = 0; r < 10; r++) {
            for (let c = 0; c < 10; c++) {
                if (game.grid[r][c].mine) mineCount++;
            }
        }
        expect(mineCount).toBe(0);
    });

    test('should reveal a cell', () => {
        const r = 0,
            c = 0;
        const result = game.reveal(r, c);

        expect(result.hitMine).toBe(false);
        expect(game.grid[r][c].revealed).toBe(true);
        expect(game.revealedCount).toBeGreaterThan(0);

        // Mines should be placed now
        let mineCount = 0;
        for (let r = 0; r < 10; r++) {
            for (let c = 0; c < 10; c++) {
                if (game.grid[r][c].mine) mineCount++;
            }
        }
        expect(mineCount).toBe(10);
    });

    test('should lose game when revealing a mine', () => {
        // First reveal to place mines (safe)
        game.reveal(0, 0);

        // Find a mine cell
        let r = 0,
            c = 0;
        while (!game.grid[r][c].mine) {
            c++;
            if (c >= 10) {
                c = 0;
                r++;
            }
        }

        const result = game.reveal(r, c);
        expect(result.hitMine).toBe(true);
        expect(game.gameOver).toBe(true);
    });

    test('should toggle flag', () => {
        const r = 0,
            c = 0;
        game.toggleFlag(r, c);
        expect(game.grid[r][c].flagged).toBe(true);
        expect(game.flagCount).toBe(1);
        expect(game.getRemainingMines()).toBe(9);

        game.toggleFlag(r, c);
        expect(game.grid[r][c].flagged).toBe(false);
        expect(game.flagCount).toBe(0);
        expect(game.getRemainingMines()).toBe(10);
    });

    test('should not reveal flagged cell', () => {
        const r = 0,
            c = 0;
        game.toggleFlag(r, c);
        const result = game.reveal(r, c);

        expect(result.changes.length).toBe(0);
        expect(game.grid[r][c].revealed).toBe(false);
    });

    test('should start timer on first reveal', () => {
        jest.useFakeTimers();
        const now = Date.now();
        jest.setSystemTime(now);

        game.reveal(0, 0);
        expect(game.startTime).toBe(now);
        expect(game.getElapsedTime()).toBe(0);

        jest.advanceTimersByTime(5000);
        expect(game.getElapsedTime()).toBe(5);

        jest.useRealTimers();
    });

    test('should stop timer on game over', () => {
        jest.useFakeTimers();
        const now = Date.now();
        jest.setSystemTime(now);

        // First reveal to place mines (safe)
        game.reveal(0, 0);

        // Reveal a mine (need to find one now that they are placed)
        let r = 0,
            c = 0;
        while (!game.grid[r][c].mine) {
            c++;
            if (c >= 10) {
                c = 0;
                r++;
            }
        }

        game.reveal(r, c);
        expect(game.endTime).toBe(now);

        jest.advanceTimersByTime(5000);
        expect(game.getElapsedTime()).toBe(0); // Should not increase

        jest.useRealTimers();
    });

    test('first click should never be a mine', () => {
        // Run multiple times to ensure probability
        for (let i = 0; i < 20; i++) {
            const g = new MinesweeperGame(10, 10, 50); // High density
            const r = Math.floor(Math.random() * 10);
            const c = Math.floor(Math.random() * 10);

            g.reveal(r, c);
            expect(g.grid[r][c].mine).toBe(false);
        }
    });

    test('should win game when all safe cells are revealed', () => {
        // Reveal all non-mine cells
        for (let r = 0; r < 10; r++) {
            for (let c = 0; c < 10; c++) {
                if (!game.grid[r][c].mine) {
                    game.reveal(r, c);
                }
            }
        }

        expect(game.gameOver).toBe(true);
        expect(game.won).toBe(true);
    });

    test('should chord successfully', () => {
        // Setup:
        // M 1
        // 1 1
        // Force a mine at 0,0
        // But wait, first click protection moves mines.
        // So we need to reveal first, then find a configuration.

        // Let's just mock the grid for this specific test to be easier?
        // Or just play the game.

        // Reveal 0,0 to start.
        game.reveal(0, 0);

        // Find a revealed cell with adjacent mines > 0
        let r = -1,
            c = -1;
        for (let i = 0; i < 10; i++) {
            for (let j = 0; j < 10; j++) {
                if (game.grid[i][j].revealed && game.grid[i][j].adjacent > 0) {
                    r = i;
                    c = j;
                    break;
                }
            }
            if (r !== -1) break;
        }

        if (r === -1) return; // Should not happen on 10x10 with 10 mines usually

        // Find adjacent neighbors (including mines and non-mines)
        const neighbors = [];
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (dr === 0 && dc === 0) continue;
                const nr = r + dr,
                    nc = c + dc;
                if (nr >= 0 && nr < 10 && nc >= 0 && nc < 10) {
                    neighbors.push({ r: nr, c: nc });
                }
            }
        }

        // Flag all adjacent mines
        for (const n of neighbors) {
            if (game.grid[n.r][n.c].mine) {
                game.toggleFlag(n.r, n.c);
            }
        }

        // Chord
        game.chord(r, c);

        // Verify adjacent safe cells are revealed
        for (const n of neighbors) {
            if (!game.grid[n.r][n.c].mine) {
                expect(game.grid[n.r][n.c].revealed).toBe(true);
            }
        }
    });

    test('should not chord if flags are insufficient', () => {
        game.reveal(0, 0);

        // Find a revealed cell with adjacent mines > 0
        let r = -1,
            c = -1;
        for (let i = 0; i < 10; i++) {
            for (let j = 0; j < 10; j++) {
                if (game.grid[i][j].revealed && game.grid[i][j].adjacent > 0) {
                    r = i;
                    c = j;
                    break;
                }
            }
            if (r !== -1) break;
        }

        // Don't flag anything
        const result = game.chord(r, c);
        expect(result.changes.length).toBe(0);
    });
    test('should provide a hint to reveal a safe cell', () => {
        // Mock grid:
        // F 1 0 (F=Flag, 1=Adjacent, 0=Empty)
        // ? ? ?
        game.grid[0][0].mine = true;
        game.grid[0][0].flagged = true;
        game.grid[0][1].mine = false;
        game.grid[0][1].adjacent = 1;
        game.grid[0][1].revealed = true;
        game.grid[0][2].mine = false;
        game.grid[0][2].adjacent = 0;
        game.grid[0][2].revealed = false;

        // Neighbor of (0,1) at (1,1) is safe because (0,0) is the only mine
        game.grid[1][0].mine = false;
        game.grid[1][1].mine = false;
        game.grid[1][2].mine = false;

        const hint = game.getHint();
        expect(hint).not.toBeNull();
        expect(hint?.action).toBe('reveal');
    });

    test('should provide a hint to flag a mine', () => {
        // Mock grid:
        // 1 ? (1=Adjacent, ?=Unrevealed)
        // ? ?
        game.grid[0][0].mine = false;
        game.grid[0][0].adjacent = 1;
        game.grid[0][0].revealed = true;

        // Only one unrevealed neighbor (0,1), so it must be a mine
        game.grid[0][1].mine = true;
        game.grid[0][1].revealed = false;
        game.grid[1][0].revealed = true; // revealed safe
        game.grid[1][1].revealed = true; // revealed safe

        const hint = game.getHint();
        expect(hint).not.toBeNull();
        expect(hint?.action).toBe('flag');
        expect(hint?.r).toBe(0);
        expect(hint?.c).toBe(1);
    });

    test('should return null if no obvious hint', () => {
        // Empty grid, no info
        game.grid[0][0].revealed = true;
        game.grid[0][0].adjacent = 0;

        const hint = game.getHint();
        expect(hint).toBeNull();
    });
});
