console.log("Welcome to Tic Tac Toe");

let audioturn = new Audio("turn.mp3");
let audiogameover = new Audio("gameover.mp3");

let turn = "X";
let gameover = false;
let scores = { X: 0, O: 0 };

const wins = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

const changeturn = () => turn === "X" ? "O" : "X";

function setStatus(text, type) {
    document.getElementById("info-text").innerText = text;
    const dot = document.getElementById("turn-dot");
    dot.className = "turn-dot " + type;
}

function checkwin() {
    const boxtexts = document.getElementsByClassName("boxtext");

    for (const combo of wins) {
        const [a, b, c] = combo;
        const va = boxtexts[a].innerText;
        const vb = boxtexts[b].innerText;
        const vc = boxtexts[c].innerText;

        if (va && va === vb && va === vc) {
            gameover = true;
            scores[turn]++;
            document.getElementById("score-" + turn.toLowerCase()).innerText = scores[turn];

            setStatus(turn + " wins! 🎉", "win");
            highlightWinCells([a, b, c]);
            showWinImage(turn);
            audiogameover.play();
            return;
        }
    }

    // Check draw
    const allFilled = Array.from(boxtexts).every(b => b.innerText !== "");
    if (allFilled) {
        gameover = true;
        setStatus("It's a draw!", "win");
    }
}

function highlightWinCells(indices) {
    const boxes = document.getElementsByClassName("box");
    indices.forEach(i => boxes[i].classList.add("win-cell"));
}

function showWinImage(winner) {
    const imgbox = document.querySelector(".imgbox");
    const label = document.getElementById("win-label");
    imgbox.classList.add("visible");
    label.innerText = "Player " + winner + " wins!";
}

function updateGhosts() {
    const boxes = document.getElementsByClassName("box");
    Array.from(boxes).forEach(box => {
        const ghost = box.querySelector(".ghost");
        if (ghost) {
            ghost.innerText = turn;
            ghost.style.color = turn === "X" ? "#7F77DD" : "#1D9E75";
        }
    });
}

// Board click logic
const boxes = document.getElementsByClassName("box");
Array.from(boxes).forEach((element, index) => {
    const boxtext = element.querySelector(".boxtext");

    element.addEventListener("click", () => {
        if (boxtext.innerText !== "" || gameover) return;

        boxtext.innerText = turn;
        boxtext.classList.remove("pop");
        void boxtext.offsetWidth; // reflow to restart animation
        boxtext.classList.add("pop");

        element.classList.add("filled");
        element.classList.add(turn === "X" ? "x-cell" : "o-cell");

        try { audioturn.play(); } catch (e) {}

        checkwin();

        if (!gameover) {
            turn = changeturn();
            setStatus("Turn for " + turn, turn.toLowerCase());
            updateGhosts();
        }
    });
});

// Reset round (keep scores)
document.getElementById("reset").addEventListener("click", () => {
    resetBoard();
});

// New game (reset scores too)
document.getElementById("newgame").addEventListener("click", () => {
    scores = { X: 0, O: 0 };
    document.getElementById("score-x").innerText = "0";
    document.getElementById("score-o").innerText = "0";
    resetBoard();
});

function resetBoard() {
    const boxtexts = document.querySelectorAll(".boxtext");
    boxtexts.forEach(el => {
        el.innerText = "";
        el.classList.remove("pop");
    });

    const boxes = document.querySelectorAll(".box");
    boxes.forEach(box => {
        box.classList.remove("filled", "x-cell", "o-cell", "win-cell");
    });

    turn = "X";
    gameover = false;

    document.getElementById("line").style.width = "0";
    document.querySelector(".imgbox").classList.remove("visible");
    document.getElementById("win-label").innerText = "";

    setStatus("Turn for X", "x");
    updateGhosts();
}

// Init
document.addEventListener("DOMContentLoaded", () => {
    setStatus("Turn for X", "x");
    updateGhosts();
});
