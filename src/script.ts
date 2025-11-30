import { MinesweeperGame } from "./game";
import { SoundManager } from "./sound";

class MinesweeperUI {
    game!: MinesweeperGame;
    soundManager = new SoundManager();
    boardEl = document.getElementById("board")!;
    restartBtn = document.getElementById("restart")!;
    cells: HTMLElement[][] = [];

    difficultySelect = document.getElementById("difficulty") as HTMLSelectElement;
    mineCountEl = document.getElementById("mine-count")!;
    timerEl = document.getElementById("timer")!;
    themeToggle = document.getElementById("theme-toggle")!;
    soundToggle = document.getElementById("sound-toggle")!;
    hintBtn = document.getElementById("hint-btn")!;
    
    // Leaderboard elements
    leaderboardBtn = document.getElementById("leaderboard-btn")!;
    leaderboardModal = document.getElementById("leaderboard-modal")!;
    closeModalBtn = document.querySelector(".close-modal") as HTMLElement;
    leaderboardList = document.getElementById("leaderboard-list")!;

    // Custom controls
    customControls = document.getElementById("custom-controls")!;
    customRowsInput = document.getElementById("custom-rows") as HTMLInputElement;
    customColsInput = document.getElementById("custom-cols") as HTMLInputElement;
    customMinesInput = document.getElementById("custom-mines") as HTMLInputElement;

    timerInterval: number | null = null;
    longPressTimer: number | null = null;
    isLongPress: boolean = false;

    constructor() {
        this.difficultySelect.onchange = () => {
            this.toggleCustomControls();
            this.restart();
        };
        this.restartBtn.onclick = () => this.restart();
        this.themeToggle.onclick = () => this.toggleTheme();
        this.soundToggle.onclick = () => this.toggleSound();
        this.hintBtn.onclick = () => this.showHint();
        
        // Leaderboard listeners
        this.leaderboardBtn.onclick = () => this.openLeaderboard();
        this.closeModalBtn.onclick = () => this.closeLeaderboard();
        window.onclick = (e) => {
            if (e.target === this.leaderboardModal) {
                this.closeLeaderboard();
            }
        };

        this.loadTheme();
        this.updateSoundIcon();
        this.restart();

        // Start UI timer loop
        setInterval(() => this.updateTimer(), 1000);
    }

    showHint() {
        const hint = this.game.getHint();
        if (hint) {
            const el = this.cells[hint.r][hint.c];
            const className = hint.action === 'reveal' ? 'hint-reveal' : 'hint-flag';
            
            // Reset animation
            el.classList.remove('hint-reveal', 'hint-flag');
            void el.offsetWidth; // Trigger reflow
            el.classList.add(className);

            // Remove class after animation
            setTimeout(() => {
                el.classList.remove(className);
            }, 1500);
        } else {
            alert("Pas d'indice évident trouvé. Il va falloir deviner ! 🎲");
        }
    }

    toggleSound() {
        const isMuted = this.soundManager.toggleMute();
        this.soundToggle.textContent = isMuted ? "🔇" : "🔊";
    }

    updateSoundIcon() {
        this.soundToggle.textContent = this.soundManager.isMuted() ? "🔇" : "🔊";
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

    toggleCustomControls() {
        if (this.difficultySelect.value === "custom") {
            this.customControls.classList.remove("hidden");
        } else {
            this.customControls.classList.add("hidden");
        }
    }

    openLeaderboard() {
        this.updateLeaderboardUI();
        this.leaderboardModal.classList.remove("hidden");
    }

    closeLeaderboard() {
        this.leaderboardModal.classList.add("hidden");
    }

    getScores(): Record<string, number | null> {
        const scores = localStorage.getItem("minesweeper_scores");
        return scores ? JSON.parse(scores) : { beginner: null, intermediate: null, expert: null };
    }

    saveScore(difficulty: string, time: number) {
        const scores = this.getScores();
        const currentBest = scores[difficulty];

        if (currentBest === null || time < currentBest) {
            scores[difficulty] = time;
            localStorage.setItem("minesweeper_scores", JSON.stringify(scores));
            alert(`🏆 Nouveau record pour ${difficulty} : ${time} secondes !`);
        }
    }

    updateLeaderboardUI() {
        const scores = this.getScores();
        const difficulties = {
            beginner: "Débutant",
            intermediate: "Intermédiaire",
            expert: "Expert"
        };

        this.leaderboardList.innerHTML = Object.entries(difficulties).map(([key, label]) => {
            const time = scores[key];
            return `
                <div class="score-row">
                    <span>${label}</span>
                    <span>${time !== null ? time + 's' : '-'}</span>
                </div>
            `;
        }).join("");
    }

    restart() {
        const difficulty = this.difficultySelect.value;
        let rows = 9, cols = 9, mines = 10;

        if (difficulty === "intermediate") {
            rows = 16; cols = 16; mines = 40;
        } else if (difficulty === "expert") {
            rows = 16; cols = 30; mines = 99;
        } else if (difficulty === "custom") {
            rows = parseInt(this.customRowsInput.value) || 9;
            cols = parseInt(this.customColsInput.value) || 9;
            mines = parseInt(this.customMinesInput.value) || 10;

            // Validation
            rows = Math.max(5, Math.min(50, rows));
            cols = Math.max(5, Math.min(50, cols));
            mines = Math.max(1, Math.min(rows * cols - 1, mines));

            // Update inputs with clamped values
            this.customRowsInput.value = String(rows);
            this.customColsInput.value = String(cols);
            this.customMinesInput.value = String(mines);
        }

        this.game = new MinesweeperGame(rows, cols, mines);
        this.restartBtn.style.display = "none";
        this.initUI();
        this.updateTimer();
    }



    // ... (existing methods)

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

                // Mouse events
                el.onclick = (e) => {
                    // Prevent double firing on touch devices that emulate click
                    if (e.detail === 0) return;
                    this.onLeftClick(r, c);
                };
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

                // Touch events for Long Press
                el.ontouchstart = (e) => this.handleTouchStart(e, r, c);
                el.ontouchend = (e) => this.handleTouchEnd(e, r, c);
                el.ontouchmove = () => this.handleTouchMove();

                this.boardEl.appendChild(el);
                rowCells.push(el);
            }
            this.cells.push(rowCells);
        }
    }

    handleTouchStart(e: TouchEvent, r: number, c: number) {
        // e.preventDefault(); // Don't prevent default here to allow scrolling if moved
        this.isLongPress = false;
        this.longPressTimer = window.setTimeout(() => {
            this.isLongPress = true;
            if (navigator.vibrate) navigator.vibrate(50);
            this.onRightClick(r, c);
        }, 500);
    }

    handleTouchEnd(e: TouchEvent, r: number, c: number) {
        if (this.longPressTimer) {
            clearTimeout(this.longPressTimer);
            this.longPressTimer = null;
        }

        if (this.isLongPress) {
            e.preventDefault(); // Prevent click if it was a long press
        } else {
            // It was a short tap, treat as left click
            // We don't call onLeftClick here because the browser will fire a click event
            // But we might need to prevent ghost clicks if we handled it manually
        }
    }

    handleTouchMove() {
        if (this.longPressTimer) {
            clearTimeout(this.longPressTimer);
            this.longPressTimer = null;
        }
    }

    // ... (rest of methods)

    onLeftClick(r: number, c: number) {
        const result = this.game.reveal(r, c);

        if (result.changes.length > 0) {
            this.soundManager.playClick();
        }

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
                this.soundManager.playExplosion();
                setTimeout(() => alert("💥 Boom ! Vous avez perdu."), 50);
            } else if (this.game.won) {
                this.soundManager.playWin();
                const time = this.game.getElapsedTime();
                this.saveScore(this.difficultySelect.value, time);
                setTimeout(() => alert("🎉 Bravo ! Vous avez gagné !"), 50);
            }
        }
    }

    onRightClick(r: number, c: number) {
        if (this.game.toggleFlag(r, c)) {
            this.soundManager.playFlag();
            this.updateCell(r, c);
            this.updateMineCount();
        }
    }

    onDoubleClick(r: number, c: number) {
        const result = this.game.chord(r, c);

        if (result.changes.length > 0) {
            this.soundManager.playClick();
        }

        for (const change of result.changes) {
            this.updateCell(change.r, change.c);
        }

        if (this.game.gameOver) {
            this.revealAll();
            this.restartBtn.style.display = "block";
            if (result.hitMine) {
                this.soundManager.playExplosion();
                setTimeout(() => alert("💥 Boom ! Vous avez perdu."), 50);
            } else if (this.game.won) {
                this.soundManager.playWin();
                const time = this.game.getElapsedTime();
                this.saveScore(this.difficultySelect.value, time);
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
