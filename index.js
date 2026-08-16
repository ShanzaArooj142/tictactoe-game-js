let board = Array(9).fill('');
let currentPlayer = 'X';
let gameActive = true;
let scores = {
    X: 0,
    O: 0,
    tie: 0
};

const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6]            
];


const cells = document.querySelectorAll('.cell');
const turnIndicator = document.getElementById('turn-indicator');
const resetBtn = document.getElementById('new-game-btn'); // New Game button
const resetScoreBtn = document.getElementById('reset-score-btn');
const scoreX = document.getElementById('score-x');
const scoreO = document.getElementById('score-o');
const scoreTie = document.getElementById('score-tie');


function handleCellClick(index) {
    if (!gameActive || board[index] !== '') return;

    board[index] = currentPlayer;
    updateCell(index);

    if (checkWin()) {
        turnIndicator.textContent = `Player ${currentPlayer} Wins!`;
        scores[currentPlayer]++;
        updateScoreDisplay();
        gameActive = false;
    } else if (checkTie()) {
        turnIndicator.textContent = `It's a Tie!`;
        scores.tie++;
        updateScoreDisplay();
        gameActive = false;
    } else {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updateDisplay();
    };
 };

function updateCell(index) {
    const cell = cells[index];
    cell.textContent = currentPlayer;
    cell.classList.add('taken', currentPlayer.toLowerCase());
};

function updateDisplay() {
    turnIndicator.textContent = `Player ${currentPlayer}'s Turn`;
};

function updateScoreDisplay() {
    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;
    scoreTie.textContent = scores.tie;
};

function checkWin() {
    return winPatterns.some(pattern => {
        const [a, b, c] = pattern;
        return board[a] && board[a] === board[b] && board[a] === board[c];
    });
};

function checkTie() {
    return board.every(cell => cell !== '');
};

function restartGame() {
    board = Array(9).fill('');
    gameActive = true;
    currentPlayer = 'X';
    turnIndicator.textContent = `Player X's Turn`;

    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('taken', 'x', 'o');
    });
};

function resetScoreBoard() {
    scores = { X: 0, O: 0, tie: 0 };
    updateScoreDisplay();
    restartGame();
};

cells.forEach((cell, index) => {
    cell.addEventListener('click', () => handleCellClick(index));
});

resetBtn.addEventListener('click', restartGame);
resetScoreBtn.addEventListener('click', resetScoreBoard);
updateScoreDisplay();