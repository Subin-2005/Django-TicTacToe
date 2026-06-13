const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach((cell) => {
    cell.addEventListener("click", handleClick);
});

function handleClick() {
    const index = Number(this.dataset.index);

    if (board[index] !== "" || !gameActive) {
        return;
    }

    board[index] = currentPlayer;
    this.textContent = currentPlayer;
    this.setAttribute("aria-label", `Cell ${index + 1}, ${currentPlayer}`);

    checkWinner();

    if (gameActive) {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusText.textContent = `Player ${currentPlayer}'s Turn`;
    }
}

function checkWinner() {
    for (const condition of winningConditions) {
        const [a, b, c] = condition;

        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            highlightWinner(condition);
            statusText.textContent = `Player ${currentPlayer} Wins!`;
            gameActive = false;
            setBoardDisabled(true);
            return;
        }
    }

    if (!board.includes("")) {
        statusText.textContent = "It's a Draw!";
        gameActive = false;
        setBoardDisabled(true);
    }
}

function highlightWinner(condition) {
    condition.forEach((index) => {
        cells[index].classList.add("winner");
    });
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    cells.forEach((cell, index) => {
        cell.textContent = "";
        cell.disabled = false;
        cell.classList.remove("winner");
        cell.setAttribute("aria-label", `Cell ${index + 1}`);
    });

    statusText.textContent = "Player X's Turn";
}

function setBoardDisabled(disabled) {
    cells.forEach((cell) => {
        cell.disabled = disabled;
    });
}