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

        let mineCount = 0;
        for (let r = 0; r < 10; r++) {
            for (let c = 0; c < 10; c++) {
                if (game.grid[r][c].mine) mineCount++;
            }
        }
        expect(mineCount).toBe(10);
    });

    test("should reveal a cell", () => {
        // Find a non-mine cell
        let r = 0, c = 0;
        while (game.grid[r][c].mine) {
            c++;
            if (c >= 10) { c = 0; r++; }
        }

        const result = game.reveal(r, c);
        expect(result.hitMine).toBe(false);
        expect(game.grid[r][c].revealed).toBe(true);
        expect(game.revealedCount).toBeGreaterThan(0);
    });

    test("should lose game when revealing a mine", () => {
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
