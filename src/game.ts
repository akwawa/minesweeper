export interface Cell {
    mine: boolean;
    revealed: boolean;
    flagged: boolean;
    adjacent: number;
}

export class MinesweeperGame {
    grid: Cell[][] = [];
    rows: number;
    cols: number;
    mines: number;
    flagCount = 0;
    startTime: number | null = null;
    endTime: number | null = null;
    revealedCount = 0;
    gameOver = false;
    won = false;
    minesPlaced = false;

    constructor(rows: number, cols: number, mines: number) {
        this.rows = rows;
        this.cols = cols;
        this.mines = mines;
        this.init();
    }

    init() {
        this.gameOver = false;
        this.won = false;
        this.revealedCount = 0;
        this.flagCount = 0;
        this.startTime = null;
        this.endTime = null;
        this.minesPlaced = false;

        // Create grid
        this.grid = Array.from({ length: this.rows }, () =>
            Array.from({ length: this.cols }, () => ({
                mine: false,
                revealed: false,
                flagged: false,
                adjacent: 0,
            }))
        );
    }

    private placeMines(excludeR: number, excludeC: number) {
        let count = 0;
        while (count < this.mines) {
            const r = Math.floor(Math.random() * this.rows);
            const c = Math.floor(Math.random() * this.cols);

            // Don't place mine at exclusion coordinates
            if (r === excludeR && c === excludeC) continue;

            if (!this.grid[r][c].mine) {
                this.grid[r][c].mine = true;
                count++;
            }
        }
    }

    private computeAdjacencies() {
        const dirs = [
            [-1, -1],
            [-1, 0],
            [-1, 1],
            [0, -1],
            [0, 1],
            [1, -1],
            [1, 0],
            [1, 1],
        ];

        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                if (this.grid[r][c].mine) continue;

                let count = 0;
                for (const [dr, dc] of dirs) {
                    const nr = r + dr,
                        nc = c + dc;
                    if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols) {
                        if (this.grid[nr][nc].mine) count++;
                    }
                }
                this.grid[r][c].adjacent = count;
            }
        }
    }

    reveal(r: number, c: number): { hitMine: boolean; changes: { r: number; c: number }[] } {
        if (this.gameOver || this.grid[r][c].flagged || this.grid[r][c].revealed) {
            return { hitMine: false, changes: [] };
        }

        // Start timer on first reveal
        if (this.startTime === null) {
            this.startTime = Date.now();
        }

        // Place mines on first click
        if (!this.minesPlaced) {
            this.placeMines(r, c);
            this.computeAdjacencies();
            this.minesPlaced = true;
        }

        const cell = this.grid[r][c];
        cell.revealed = true;
        this.revealedCount++;
        const changes = [{ r, c }];

        if (cell.mine) {
            this.gameOver = true;
            this.endTime = Date.now();
            return { hitMine: true, changes };
        }

        if (cell.adjacent === 0) {
            const floodChanges = this.floodFill(r, c);
            changes.push(...floodChanges);
        }

        this.checkWin();
        return { hitMine: false, changes };
    }

    chord(r: number, c: number): { hitMine: boolean; changes: { r: number; c: number }[] } {
        if (this.gameOver || !this.grid[r][c].revealed) {
            return { hitMine: false, changes: [] };
        }

        const cell = this.grid[r][c];
        const dirs = [
            [-1, -1],
            [-1, 0],
            [-1, 1],
            [0, -1],
            [0, 1],
            [1, -1],
            [1, 0],
            [1, 1],
        ];

        // Count adjacent flags
        let flagCount = 0;
        for (const [dr, dc] of dirs) {
            const nr = r + dr,
                nc = c + dc;
            if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols) {
                if (this.grid[nr][nc].flagged) flagCount++;
            }
        }

        if (flagCount !== cell.adjacent) {
            return { hitMine: false, changes: [] };
        }

        // Reveal neighbors
        let hitMine = false;
        const changes: { r: number; c: number }[] = [];

        for (const [dr, dc] of dirs) {
            const nr = r + dr,
                nc = c + dc;
            if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols) {
                if (!this.grid[nr][nc].flagged && !this.grid[nr][nc].revealed) {
                    const result = this.reveal(nr, nc);
                    if (result.hitMine) hitMine = true;
                    changes.push(...result.changes);
                }
            }
        }

        return { hitMine, changes };
    }

    private floodFill(r: number, c: number): { r: number; c: number }[] {
        const changes: { r: number; c: number }[] = [];
        const dirs = [
            [-1, -1],
            [-1, 0],
            [-1, 1],
            [0, -1],
            [0, 1],
            [1, -1],
            [1, 0],
            [1, 1],
        ];

        for (const [dr, dc] of dirs) {
            const nr = r + dr,
                nc = c + dc;
            if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols) {
                const neighbor = this.grid[nr][nc];
                if (!neighbor.revealed && !neighbor.mine && !neighbor.flagged) {
                    neighbor.revealed = true;
                    this.revealedCount++;
                    changes.push({ r: nr, c: nc });

                    if (neighbor.adjacent === 0) {
                        changes.push(...this.floodFill(nr, nc));
                    }
                }
            }
        }
        return changes;
    }

    toggleFlag(r: number, c: number): boolean {
        if (this.gameOver || this.grid[r][c].revealed) return false;

        const cell = this.grid[r][c];
        cell.flagged = !cell.flagged;

        if (cell.flagged) {
            this.flagCount++;
        } else {
            this.flagCount--;
        }

        return true;
    }

    getRemainingMines(): number {
        return this.mines - this.flagCount;
    }

    getElapsedTime(): number {
        if (!this.startTime) return 0;
        const end = this.endTime || Date.now();
        return Math.floor((end - this.startTime) / 1000);
    }

    checkWin() {
        const totalToReveal = this.rows * this.cols - this.mines;
        if (this.revealedCount === totalToReveal) {
            this.gameOver = true;
            this.won = true;
            this.endTime = Date.now();
        }
    }

    getHint(): { r: number; c: number; action: 'reveal' | 'flag' } | null {
        if (this.gameOver) return null;

        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                const cell = this.grid[r][c];
                if (!cell.revealed || cell.adjacent === 0) continue;

                const dirs = [
                    [-1, -1],
                    [-1, 0],
                    [-1, 1],
                    [0, -1],
                    [0, 1],
                    [1, -1],
                    [1, 0],
                    [1, 1],
                ];

                const unrevealed: { r: number; c: number }[] = [];
                let flagged = 0;

                for (const [dr, dc] of dirs) {
                    const nr = r + dr,
                        nc = c + dc;
                    if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols) {
                        const neighbor = this.grid[nr][nc];
                        if (neighbor.flagged) {
                            flagged++;
                        } else if (!neighbor.revealed) {
                            unrevealed.push({ r: nr, c: nc });
                        }
                    }
                }

                if (unrevealed.length === 0) continue;

                // Rule 1: All mines found, rest are safe
                if (flagged === cell.adjacent) {
                    return { r: unrevealed[0].r, c: unrevealed[0].c, action: 'reveal' };
                }

                // Rule 2: Remaining unrevealed must be mines
                if (flagged + unrevealed.length === cell.adjacent) {
                    return { r: unrevealed[0].r, c: unrevealed[0].c, action: 'flag' };
                }
            }
        }
        return null;
    }
}
