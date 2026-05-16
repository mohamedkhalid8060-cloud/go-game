function startGameSetup() {



    const nColumns = document.getElementById('nColumns').value;
    const nRows = document.getElementById('nRows').value;
    const gameTime = document.getElementById('game-time').value;


    localStorage.setItem('nRows', nRows);
    localStorage.setItem('nColumns', nColumns);
    localStorage.setItem('gameTime', gameTime);


    window.location.href = "./pages/first.html";
}

let storedRows = parseInt(localStorage.getItem('nRows'));
let storedCols = parseInt(localStorage.getItem('nColumns'));
let storedTime = parseInt(localStorage.getItem('gameTime'));

const nRows = (!storedRows || storedRows <= 0) ? 2 : storedRows;
const nColumns = (!storedCols || storedCols <= 0) ? 2 : storedCols;

let timeLeft = (!storedTime || storedTime <= 0) ? 60 : storedTime;

const totalCards = nRows * nColumns;


if (totalCards % 2 !== 0) {
    alert("NUM OF CARDS MUST BE EVEN NUM");
    throw new Error("Odd number of cards");
}

const totalPairs = totalCards / 2;


let firstCard = null;
let secondCard = null;
let isProcessing = false;
let matchedPairs = 0;

const timerElement = document.getElementById("timer");

timerElement.innerText = `⏱️TIMER: ${timeLeft}SECAND`;

const timerInterval = setInterval(() => {

    timeLeft--;

    timerElement.innerText =
        `⏱️ TIMER: ${timeLeft} SECAND`;

    if (timeLeft <= 0) {

        clearInterval(timerInterval);

        alert("💀 TIME FINISH!");


        disableAllCards();

        window.location.href = "../index.html";
        localStorage.clear();


    }

}, 1000);


const availableShapes = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H',
    'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P',
    'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X',
    'Y', 'Z'
];

if (totalPairs > availableShapes.length) {
    alert("The number of cards is greater than the available letters");
    throw new Error("Too many pairs");
}

let gameShapes = [];

for (let i = 0; i < totalPairs; i++) {

    gameShapes.push(availableShapes[i]);
    gameShapes.push(availableShapes[i]);

}

function shuffle(array) {

    for (let i = array.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

shuffle(gameShapes);


const board = document.getElementById("game-board");

board.style.gridTemplateColumns =
    `repeat(${nColumns},1fr)`;


for (let i = 0; i < totalCards; i++) {

    const card = document.createElement("div");

    card.className = "card";

    card.dataset.shape = gameShapes[i];

    card.innerText = "?";

    card.addEventListener("click", () => {

        if (
            isProcessing ||
            card.classList.contains("flipped") ||
            card.classList.contains("matched")
        ) {
            return;
        }

        card.classList.add("flipped");

        card.innerText = card.dataset.shape;

        if (!firstCard) {

            firstCard = card;

        } else {

            secondCard = card;

            checkMatch();
        }

    });

    board.appendChild(card);
}

function checkMatch() {

    isProcessing = true;

    const isMatch =
        firstCard.dataset.shape === secondCard.dataset.shape;

    if (isMatch) {

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matchedPairs++;

        resetSelection();

        if (matchedPairs === totalPairs) {

            clearInterval(timerInterval);

            setTimeout(() => {

                alert("🎉 Congratulations, you won!");
                window.location.href = "../index.html";
                localStorage.clear();

            }, 300);


        }

    } else {

        setTimeout(() => {

            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            firstCard.innerText = "?";
            secondCard.innerText = "?";

            resetSelection();

        }, 1000);
    }
}

function resetSelection() {

    firstCard = null;
    secondCard = null;
    isProcessing = false;
}

function disableAllCards() {

    const allCards =
        document.querySelectorAll(".card");

    allCards.forEach(card => {

        card.style.pointerEvents = "none";

    });
}
