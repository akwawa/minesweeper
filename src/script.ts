class Minesweeper {
    grid: {
        mine: boolean;
        revealed: boolean;
        flagged: boolean;
        adjacent: number;
        el: HTMLElement;
    }[][] = [];

    rows = 10;
    cols = 10;
    mines = 15;

    revealedCount = 0;

    boardEl = document.getElementById("board")!;
    gameOver = false;
    restartBtn = document.getElementById("restart")!;

    constructor() {
        this.restartBtn.onclick = () => this.restart();
        this.restart();
    }

    restart() {
        this.gameOver = false;
        this.restartBtn.style.display = "none"; // Hide restart button
        this.boardEl.innerHTML = "";
        this.boardEl.style.gridTemplateColumns = `repeat(${this.cols}, 40px)`;
        this.revealedCount = 0;
        this.init();
    }

    init() {
        // créer grille
        this.grid = Array.from({ length: this.rows }, () =>
            Array.from({ length: this.cols }, () => ({
                mine: false,
                revealed: false,
                flagged: false,
                adjacent: 0,
                el: document.createElement("div")
            }))
        );

        // placer cellules dans DOM
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                const cell = this.grid[r][c];
                cell.el.className = "cell";

                cell.el.onclick = () => this.onLeftClick(r, c);
                cell.el.oncontextmenu = (e) => {
                    e.preventDefault();
                    this.toggleFlag(r, c);
                };

                this.boardEl.appendChild(cell.el);
            }
        }

        this.placeMines();
        this.computeAdjacencies();
    }

    placeMines() {
        let count = 0;
        while (count < this.mines) {
            const r = Math.floor(Math.random() * this.rows);
            const c = Math.floor(Math.random() * this.cols);
            if (!this.grid[r][c].mine) {
                this.grid[r][c].mine = true;
                count++;
            }
        }
    }

    computeAdjacencies() {
        const dirs = [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1], [0, 1],
            [1, -1], [1, 0], [1, 1],
        ];

        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                if (this.grid[r][c].mine) continue;

                let count = 0;
                for (const [dr, dc] of dirs) {
                    const nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < this.rows && nc >= 0 && nc < this.cols) {
                        if (this.grid[nr][nc].mine) count++;
                    }
                }
                this.grid[r][c].adjacent = count;
            }
        }
    }

    onLeftClick(r: number, c: number) {
        if (this.gameOver) return; // Prevent clicks if game over
        const cell = this.grid[r][c];
        if (cell.flagged || cell.revealed) return;

        cell.revealed = true;
        this.revealedCount++;

        cell.el.classList.add("revealed");

        if (cell.mine) {
            cell.el.textContent = "💣";
            cell.el.classList.add("mine");
            this.revealAll();
            this.gameOver = true; // Set game over
            this.restartBtn.style.display = "block"; // Show restart button
            setTimeout(() => alert("💥 Boom ! Vous avez perdu."), 50);
            return;
        }

        if (cell.adjacent > 0) {
            cell.el.textContent = String(cell.adjacent);
            cell.el.classList.add(`num${cell.adjacent}`);
        } else {
            this.floodFill(r, c);
        }

        this.checkWin();
    }

    floodFill(r: number, c: number) {
        const dirs = [
            [-1, -1], [-1, 0], [-1, 1],
            [0, -1], [0, 1],
            [1, -1], [1, 0], [1, 1],
        ];

        for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr < 0 || nr >= this.rows || nc < 0 || nc >= this.cols) continue;

            const cell = this.grid[nr][nc];
            if (!cell.revealed && !cell.mine) this.onLeftClick(nr, nc);
        }
    }

    toggleFlag(r: number, c: number) {
        if (this.gameOver) return; // Prevent flags if game over
        const cell = this.grid[r][c];
        if (cell.revealed) return;

        cell.flagged = !cell.flagged;
        cell.el.classList.toggle("flag");
        cell.el.textContent = cell.flagged ? "🚩" : "";
    }

    checkWin() {
        const totalToReveal = this.rows * this.cols - this.mines;

        if (this.revealedCount === totalToReveal) {
            this.revealAll();
            this.gameOver = true; // Set game over on win too
            this.restartBtn.style.display = "block"; // Show restart button
            setTimeout(() => alert("🎉 Bravo ! Vous avez gagné !"), 50);
        }
    }

    revealAll() {
        for (const row of this.grid)
            for (const cell of row)
                if (cell.mine) {
                    cell.el.textContent = "💣";
                    cell.el.classList.add("mine");
                }
    }
}

// @ts-ignore
if (typeof module !== 'undefined' && typeof module.exports !== 'undefined') {
    // @ts-ignore
    module.exports = Minesweeper;
} else {
    new Minesweeper();
}
