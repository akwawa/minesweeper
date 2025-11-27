import { MinesweeperGame } from "./game";

class MinesweeperUI {
    game!: MinesweeperGame;
    boardEl = document.getElementById("board")!;
    restartBtn = document.getElementById("restart")!;
    cells: HTMLElement[][] = [];

    difficultySelect = document.getElementById("difficulty") as HTMLSelectElement;
    mineCountEl = document.getElementById("mine-count")!;
    timerEl = document.getElementById("timer")!;
    themeToggle = document.getElementById("theme-toggle")!;
    timerInterval: number | null = null;

    constructor() {
        this.difficultySelect.onchange = () => this.restart();
        this.restartBtn.onclick = () => this.restart();
        this.themeToggle.onclick = () => this.toggleTheme();

        this.loadTheme();
        this.restart();

        // Start UI timer loop
        setInterval(() => this.updateTimer(), 1000);
    }

    toggleTheme() {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        this.themeToggle.textContent = isDark ? "☀️" : "🌙";
        localStorage.setItem("theme", isDark ? "dark" : "light");
    }

    loadTheme() {
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
            document.body.classList.add("dark-mode");
            this.themeToggle.textContent = "☀️";
        }
    }

    restart() {
        const difficulty = this.difficultySelect.value;
        let rows = 9, cols = 9, mines = 10;

        if (difficulty === "intermediate") {
            rows = 16; cols = 16; mines = 40;
        } else if (difficulty === "expert") {
            rows = 16; cols = 30; mines = 99;
        }

        this.game = new MinesweeperGame(rows, cols, mines);
        this.restartBtn.style.display = "none";
        this.initUI();
        this.updateTimer();
    }

    initUI() {
        this.updateMineCount();
        this.boardEl.innerHTML = "";
        this.boardEl.style.gridTemplateColumns = `repeat(${this.game.cols}, 30px)`;
        this.cells = [];

        for (let r = 0; r < this.game.rows; r++) {
            const rowCells: HTMLElement[] = [];
            for (let c = 0; c < this.game.cols; c++) {
                const el = document.createElement("div");
                el.className = "cell";
                el.setAttribute("role", "button");
                el.setAttribute("tabindex", "0");
                el.setAttribute("aria-label", `Cellule ${r}, ${c}`);

                el.onclick = () => this.onLeftClick(r, c);
                el.onkeydown = (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        this.onLeftClick(r, c);
                    }
                };
                el.oncontextmenu = (e) => {
                    e.preventDefault();
                    this.onRightClick(r, c);
                };
                el.ondblclick = (e) => {
                    e.preventDefault();
                    this.onDoubleClick(r, c);
                };

                this.boardEl.appendChild(el);
                rowCells.push(el);
            }
            this.cells.push(rowCells);
        }
    }

    onLeftClick(r: number, c: number) {
        const result = this.game.reveal(r, c);

        // Update revealed cells
        for (const change of result.changes) {
            this.updateCell(change.r, change.c);
        }

        this.updateTimer(); // Update immediately on click

        // Handle Game Over (Win or Loss)
        if (this.game.gameOver) {
            this.revealAll();
            this.restartBtn.style.display = "block";
            if (result.hitMine) {
                setTimeout(() => alert("💥 Boom ! Vous avez perdu."), 50);
            } else if (this.game.won) {
                setTimeout(() => alert("🎉 Bravo ! Vous avez gagné !"), 50);
            }
        }
    }

    onRightClick(r: number, c: number) {
        if (this.game.toggleFlag(r, c)) {
            this.updateCell(r, c);
            this.updateMineCount();
        }
    }

    onDoubleClick(r: number, c: number) {
        const result = this.game.chord(r, c);

        for (const change of result.changes) {
            this.updateCell(change.r, change.c);
        }

        if (this.game.gameOver) {
            this.revealAll();
            this.restartBtn.style.display = "block";
            if (result.hitMine) {
                setTimeout(() => alert("💥 Boom ! Vous avez perdu."), 50);
            } else if (this.game.won) {
                setTimeout(() => alert("🎉 Bravo ! Vous avez gagné !"), 50);
            }
        }
    }

    updateMineCount() {
        this.mineCountEl.textContent = `💣 ${this.game.getRemainingMines()}`;
    }

    updateTimer() {
        const elapsed = this.game.getElapsedTime();
        this.timerEl.textContent = `⏱️ ${String(elapsed).padStart(3, '0')}`;
    }

    updateCell(r: number, c: number) {
        const cellData = this.game.grid[r][c];
        const el = this.cells[r][c];

        if (cellData.revealed) {
            el.classList.add("revealed");
            if (cellData.mine) {
                el.textContent = "💣";
                el.classList.add("mine");
            } else if (cellData.adjacent > 0) {
                el.textContent = String(cellData.adjacent);
                el.classList.add(`num${cellData.adjacent}`);
            } else {
                el.textContent = "";
            }
        } else if (cellData.flagged) {
            el.classList.toggle("flag", true);
            el.textContent = "🚩";
        } else {
            el.classList.remove("flag");
            el.textContent = "";
        }
    }

    revealAll() {
        for (let r = 0; r < this.game.rows; r++) {
            for (let c = 0; c < this.game.cols; c++) {
                const cellData = this.game.grid[r][c];
                if (cellData.mine) {
                    const el = this.cells[r][c];
                    el.textContent = "💣";
                    el.classList.add("mine");
                    if (!cellData.revealed) {
                        el.classList.add("revealed");
                    }
                }
            }
        }
    }
}

new MinesweeperUI();
