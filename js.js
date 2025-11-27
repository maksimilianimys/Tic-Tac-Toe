const GameBoard = (() => {
    let gameBoard = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => gameBoard;
    const setMarker = (index, marker) => gameBoard[index] = marker;
    const reset = () => {
        gameBoard = ["", "", "", "", "", "", "", "", ""];
    }

    return {getBoard, setMarker, reset}
})()

function Player(name, marker) {
    return {name, marker};
}

const GameController = (() => {
    const PlayerX = Player("PlayerX", "X");
    const PlayerO = Player("PlayerO", "O");

    let gameOver = false;
    const getGameOver = () => gameOver;

    let currentPlayer;

    const randomPlayer = () => {
        const randomPlayer = Math.floor(Math.random() * 2);

        if (randomPlayer === 0) {
            currentPlayer = PlayerX;
        } else {
            currentPlayer = PlayerO;
        }
    }

    randomPlayer();

    const switchPlayer = () => {
        if (currentPlayer === PlayerX) {
            currentPlayer = PlayerO;
        } else if (currentPlayer === PlayerO) {
            currentPlayer = PlayerX;
        }
    }

    const getCurrentPlayer = () => currentPlayer;

    const checkWinner = () => {
        const winCombo = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
        const board = GameBoard.getBoard();
        for (let combo of winCombo) {
            const [a, b, c] = combo;
            if (board[a] !== "" && board[b] !== "" && board[c] !== "" && board[a] === board[b] && board[b] === board[c]) {
                return true
            }
        }
    }

    const playRound = (index) => {
        if (gameOver) return;

        const currentMarker = currentPlayer.marker;

        const board = GameBoard.getBoard();
        if (board[index] !== "") {
            return;
        }

        GameBoard.setMarker(index, currentMarker);
        if (checkWinner() === true) {
            gameOver = true;
            return `${currentPlayer.name} Win!`;
        } else if (board.every(cell => cell !== "")) {
            return "Draw";
        } else {
            GameController.switchPlayer();
        }
    }

    const reset = () => {
        GameBoard.reset();
        randomPlayer();
        gameOver = false;
    }

    return {getCurrentPlayer, switchPlayer, playRound, checkWinner, reset, getGameOver}
})()

const DisplayController = (() => {
    const board = document.querySelector(".board");
    const info = document.querySelector(".info");
    const restartButton = document.querySelector(".restart");

    const renderBoard = () => {
        const boardArray = GameBoard.getBoard();
        board.innerHTML = "";
        boardArray.forEach(cell => {
            const cellDiv = document.createElement("div");
            cellDiv.className = "cell";
            cellDiv.textContent = cell;

            if (cell === "X") cellDiv.classList.add("x");
            if (cell === "O") cellDiv.classList.add("o");

            board.appendChild(cellDiv);
        })

        attachListeners();
    }

    const attachListeners = () => {
        const allCell = document.querySelectorAll(".cell");
        allCell.forEach((cell, index) => {
            cell.addEventListener("click", () => {
                const result = GameController.playRound(index);
                renderBoard();
                updateInfo(result);
            })
        })
    }

    const updateInfo = (result) => {
        if (result) {
            info.textContent = result;
        } else if (GameController.getGameOver()) {
            return;
        } else {
            info.textContent = `Хід гравця: ${GameController.getCurrentPlayer().name}`
        }
    }

    restartButton.addEventListener("click", () => {
        GameController.reset();
        renderBoard();
        updateInfo();
    })

    renderBoard();
    updateInfo();

    return {renderBoard, attachListeners, updateInfo};
})();