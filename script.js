const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
let board = Array(9).fill(null);
const HUMAN = 'X';
const AI = 'O';

cells.forEach(cell => cell.addEventListener('click', handleClick));

function handleClick(e) {
    const index = e.target.dataset.index;
    if (!board[index]) {
        makeMove(index, HUMAN);
        if (!checkGameOver()) {
            statusDisplay.innerText = "LOG: AI_CALCULATING_PROBABILITY...";
            setTimeout(aiMove, 600);
        }
    }
}

function makeMove(index, player) {
    board[index] = player;
    const cell = document.querySelector(`.cell[data-index="${index}"]`);
    cell.innerText = player; // এখানে X বা O বসবে
    cell.classList.add('taken');
}

function aiMove() {
    let bestMove = minimax(board, AI).index;
    makeMove(bestMove, AI);
    checkGameOver();
}

function checkGameOver() {
    const winner = checkWinner(board);
    if (winner) {
        if (winner === 'draw') {
            statusDisplay.innerText = "LOG: SYSTEM_DRAW_STATE_REACHED";
        } else {
            statusDisplay.innerText = `LOG: ${winner}_HAS_BYPASSED_SECURITY`;
        }
        return true;
    }
    statusDisplay.innerText = "LOG: WAITING_FOR_USER_INPUT...";
    return false;
}

function checkWinner(b) {
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    for (let p of winPatterns) {
        if (b[p[0]] && b[p[0]] === b[p[1]] && b[p[0]] === b[p[2]]) return b[p[0]];
    }
    if (!b.includes(null)) return 'draw';
    return null;
}

function minimax(newBoard, player) {
    let availSpots = newBoard.map((v, i) => v === null ? i : null).filter(v => v !== null);

    if (checkWinner(newBoard) === HUMAN) return { score: -10 };
    if (checkWinner(newBoard) === AI) return { score: 10 };
    if (availSpots.length === 0) return { score: 0 };

    let moves = [];
    for (let i = 0; i < availSpots.length; i++) {
        let move = {};
        move.index = availSpots[i];
        newBoard[availSpots[i]] = player;

        if (player === AI) {
            move.score = minimax(newBoard, HUMAN).score;
        } else {
            move.score = minimax(newBoard, AI).score;
        }

        newBoard[availSpots[i]] = null;
        moves.push(move);
    }

    let bestMove;
    if (player === AI) {
        let bestScore = -Infinity;
        for (let i = 0; i < moves.length; i++) {
            if (moves[i].score > bestScore) {
                bestScore = moves[i].score;
                bestMove = i;
            }
        }
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < moves.length; i++) {
            if (moves[i].score < bestScore) {
                bestScore = moves[i].score;
                bestMove = i;
            }
        }
    }
    return moves[bestMove];
}

function resetGame() {
    board = Array(9).fill(null);
    cells.forEach(cell => {
        cell.innerText = '';
        cell.classList.remove('taken');
    });
    statusDisplay.innerText = "LOG: SYSTEM_REBOOT_SUCCESSFUL";
}