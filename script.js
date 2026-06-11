const cells = Array.from(document.querySelectorAll('.cell'));
const statusBanner = document.querySelector('#statusBanner');
const restartBtn = document.querySelector('#restartBtn');
const levelButtons = document.querySelectorAll('.diff-btn');
const playerToggles = document.querySelectorAll('.player-toggle');
const scoreX = document.querySelector('#scoreX');
const scoreO = document.querySelector('#scoreO');
const scoreDraw = document.querySelector('#scoreDraw');
const introScreen = document.querySelector('#introScreen');
const introStartBtn = document.querySelector('#introStartBtn');

const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
];

const strategies = window.TicTacToeAI || {};

let board = Array(9).fill(null);
let currentPlayer = 'X';
let humanPlayer = 'X';
let computerPlayer = 'O';
let difficulty = 'beginner';
let locked = true;
let introDismissed = false;
let scores = { X: 0, O: 0, draw: 0 };
let computerTimer;

const updateStatus = (text) => {
    statusBanner.textContent = text;
};

const updateScoresUI = () => {
    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;
    scoreDraw.textContent = scores.draw;
};

const setBoardDisabled = (disabled) => {
    cells.forEach((cell, idx) => {
        cell.disabled = disabled || Boolean(board[idx]);
        cell.dataset.disabled = String(cell.disabled);
    });
};

const clearBoardUI = () => {
    cells.forEach((cell, idx) => {
        cell.textContent = '';
        cell.dataset.value = '';
        cell.classList.remove('marked', 'win');
        cell.setAttribute('aria-label', `Cell ${idx + 1}`);
    });
};

const placeMark = (idx, player) => {
    board[idx] = player;

    const cell = cells[idx];
    cell.textContent = player;
    cell.dataset.value = player;
    cell.disabled = true;
    cell.setAttribute('aria-label', `Cell ${idx + 1}, ${player}`);
    cell.classList.remove('marked');
    requestAnimationFrame(() => cell.classList.add('marked'));
};

const switchPlayer = () => {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
};

const evaluateBoard = () => {
    for (const combo of winConditions) {
        const [a, b, c] = combo;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return { winner: board[a], combo };
        }
    }

    return board.every(Boolean) ? { winner: null, combo: [] } : null;
};

const finishRound = ({ winner, combo }) => {
    locked = true;
    setBoardDisabled(true);

    if (winner) {
        scores[winner] += 1;
        combo.forEach((index) => cells[index].classList.add('win'));
        updateStatus(winner === humanPlayer ? `You win as ${winner}` : `Computer wins as ${winner}`);
    } else {
        scores.draw += 1;
        updateStatus('Draw. No open lines left.');
    }

    updateScoresUI();
};

const handleComputerMove = () => {
    locked = true;
    setBoardDisabled(true);
    updateStatus(`Computer thinking on ${difficulty}`);

    window.clearTimeout(computerTimer);
    computerTimer = window.setTimeout(() => {
        const movePicker = strategies[difficulty] || strategies.beginner;
        const computerIndex = movePicker?.(board.slice(), computerPlayer, humanPlayer);
        const available = board.map((value, idx) => (value ? null : idx)).filter((idx) => idx !== null);
        const move = available.includes(computerIndex) ? computerIndex : available[0];

        if (move === undefined) return;

        placeMark(move, computerPlayer);

        const evaluation = evaluateBoard();
        if (evaluation) {
            finishRound(evaluation);
            return;
        }

        switchPlayer();
        locked = false;
        setBoardDisabled(false);
        updateStatus(`Your move as ${humanPlayer}`);
    }, difficulty === 'advanced' ? 520 : 360);
};

const handleCellClick = (idx) => {
    if (locked || !introDismissed || currentPlayer !== humanPlayer || board[idx]) return;

    placeMark(idx, humanPlayer);

    const evaluation = evaluateBoard();
    if (evaluation) {
        finishRound(evaluation);
        return;
    }

    switchPlayer();
    handleComputerMove();
};

const setActiveLevel = (level) => {
    difficulty = level;
    levelButtons.forEach((button) => {
        const isActive = button.dataset.level === level;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-checked', String(isActive));
    });
};

const setActivePlayer = (player) => {
    humanPlayer = player;
    computerPlayer = humanPlayer === 'X' ? 'O' : 'X';

    playerToggles.forEach((toggle) => {
        const isActive = toggle.dataset.player === player;
        toggle.classList.toggle('active', isActive);
        toggle.setAttribute('aria-pressed', String(isActive));
    });
};

const resetRound = () => {
    window.clearTimeout(computerTimer);
    board = Array(9).fill(null);
    currentPlayer = 'X';
    locked = !introDismissed;

    clearBoardUI();
    setBoardDisabled(locked);

    if (!introDismissed) {
        updateStatus('Choose your side to start');
        return;
    }

    if (humanPlayer === 'O') {
        updateStatus('Computer opens as X');
        handleComputerMove();
        return;
    }

    updateStatus('Your move as X');
};

cells.forEach((cell) => {
    const idx = Number(cell.dataset.index);
    cell.addEventListener('click', () => handleCellClick(idx));
});

restartBtn.addEventListener('click', resetRound);

levelButtons.forEach((button) => {
    button.addEventListener('click', () => {
        if (button.dataset.level === difficulty) return;
        setActiveLevel(button.dataset.level);
        resetRound();
    });
});

playerToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
        if (toggle.dataset.player === humanPlayer) return;
        setActivePlayer(toggle.dataset.player);
        resetRound();
    });
});

introStartBtn?.addEventListener('click', () => {
    introScreen?.classList.add('hidden');
    introDismissed = true;
    resetRound();
});

setActiveLevel(difficulty);
setActivePlayer(humanPlayer);
resetRound();
updateScoresUI();
