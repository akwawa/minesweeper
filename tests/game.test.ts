import { MinesweeperGame } from "../src/game";

describe("MinesweeperGame", () => {
    let game: MinesweeperGame;

    beforeEach(() => {
        game = new MinesweeperGame(10, 10, 10);
    });

    test("should initialize with correct dimensions and mines", () => {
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

    test("should reveal a cell", () => {
        const r = 0, c = 0;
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

    test("should lose game when revealing a mine", () => {
        // First reveal to place mines (safe)
        game.reveal(0, 0);

        // Find a mine cell
        let r = 0, c = 0;
        while (!game.grid[r][c].mine) {
            c++;
            if (c >= 10) { c = 0; r++; }
        }

        const result = game.reveal(r, c);
        expect(result.hitMine).toBe(true);
        expect(game.gameOver).toBe(true);
    });

    test("should toggle flag", () => {
        const r = 0, c = 0;
        game.toggleFlag(r, c);
        expect(game.grid[r][c].flagged).toBe(true);
        expect(game.flagCount).toBe(1);
        expect(game.getRemainingMines()).toBe(9);

        game.toggleFlag(r, c);
        expect(game.grid[r][c].flagged).toBe(false);
        expect(game.flagCount).toBe(0);
        expect(game.getRemainingMines()).toBe(10);
    });

    test("should not reveal flagged cell", () => {
        const r = 0, c = 0;
        game.toggleFlag(r, c);
        const result = game.reveal(r, c);

        expect(result.changes.length).toBe(0);
        expect(game.grid[r][c].revealed).toBe(false);
    });

    test("should start timer on first reveal", () => {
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

    test("should stop timer on game over", () => {
        jest.useFakeTimers();
        const now = Date.now();
        jest.setSystemTime(now);

        // First reveal to place mines (safe)
        game.reveal(0, 0);

        // Reveal a mine (need to find one now that they are placed)
        let r = 0, c = 0;
        while (!game.grid[r][c].mine) {
            c++;
            if (c >= 10) { c = 0; r++; }
        }

        game.reveal(r, c);
        expect(game.endTime).toBe(now);

        jest.advanceTimersByTime(5000);
        expect(game.getElapsedTime()).toBe(0); // Should not increase

        jest.useRealTimers();
    });

    test("first click should never be a mine", () => {
        // Run multiple times to ensure probability
        for (let i = 0; i < 20; i++) {
            const g = new MinesweeperGame(10, 10, 50); // High density
            const r = Math.floor(Math.random() * 10);
            const c = Math.floor(Math.random() * 10);

            g.reveal(r, c);
            expect(g.grid[r][c].mine).toBe(false);
        }
    });

    test("should win game when all safe cells are revealed", () => {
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
});
