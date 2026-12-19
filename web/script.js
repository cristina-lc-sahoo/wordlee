
// --------------------------------------------------
// DOM ELEMENTS
// --------------------------------------------------

const board = document.getElementById("board");
const keyboard = document.getElementById("keyboard");
const message = document.getElementById("message");
const newGameButton = document.getElementById("new-game");


// --------------------------------------------------
// GAME STATE
// --------------------------------------------------

let currentRow = 0;
let currentGuess = "";
let gameOver = false;

const rows = 6;
const columns = 5;


// --------------------------------------------------
// CREATE GAME BOARD
// --------------------------------------------------

function createBoard() {

    board.innerHTML = "";

    for (let i = 0; i < rows; i++) {

        const row = document.createElement("div");
        row.className = "row";

        for (let j = 0; j < columns; j++) {

            const tile = document.createElement("div");
            tile.className = "tile";
            tile.id = `tile-${i}-${j}`;

            row.appendChild(tile);
        }

        board.appendChild(row);
    }
}


// --------------------------------------------------
// CREATE KEYBOARD
// Build letter keys plus Enter and Backspace.
// --------------------------------------------------

function createKeyboard() {

    keyboard.innerHTML = "";

    const keys = [
        "QWERTYUIOP",
        "ASDFGHJKL",
        "ZXCVBNM"
    ];

    // Create the first two rows of letters.
    keys.forEach(line => {

        const row = document.createElement("div");
        row.className = "keyboard-row";

        for (const letter of line) {

            const button = document.createElement("button");
            button.className = "key";
            button.textContent = letter;
            button.dataset.letter = letter;

            button.addEventListener("click", () => {
                addLetter(letter);
            });

            row.appendChild(button);
        }

        keyboard.appendChild(row);
    });

    // Create the third row with Enter and Backspace.
    const lastRow = keyboard.lastElementChild;

    const enterButton = document.createElement("button");
    enterButton.className = "key key-action";
    enterButton.textContent = "ENTER";
    enterButton.addEventListener("click", submitGuess);

    lastRow.prepend(enterButton);

    const deleteButton = document.createElement("button");
    deleteButton.className = "key key-action";
    deleteButton.textContent = "⌫";
    deleteButton.addEventListener("click", deleteLetter);

    lastRow.appendChild(deleteButton);
}


// --------------------------------------------------
// ADD LETTER
// --------------------------------------------------

function addLetter(letter) {

    if (gameOver || currentRow >= rows) return;
    if (currentGuess.length >= columns) return;

    currentGuess += letter;

    updateCurrentRow();
}


// --------------------------------------------------
// UPDATE CURRENT ROW
// --------------------------------------------------

function updateCurrentRow() {

    for (let i = 0; i < columns; i++) {

        const tile = document.getElementById(
            `tile-${currentRow}-${i}`
        );

        if (tile) {
            tile.textContent = currentGuess[i] || "";
        }
    }
}


// --------------------------------------------------
// DELETE LETTER
// --------------------------------------------------

function deleteLetter() {

    if (gameOver || currentRow >= rows) return;

    currentGuess = currentGuess.slice(0, -1);

    updateCurrentRow();
}


// --------------------------------------------------
// UPDATE KEYBOARD COLORS
// Green beats yellow; yellow beats gray.
// --------------------------------------------------

function updateKeyboard(guess, result) {

    const priority = {
        gray: 1,
        yellow: 2,
        green: 3
    };

    for (let i = 0; i < columns; i++) {

        const letter = guess[i];
        const color = result[i];

        const key = keyboard.querySelector(
            `[data-letter="${letter}"]`
        );

        if (!key) continue;

        // Find the current color of this key.
        const currentColor = ["green", "yellow", "gray"]
            .find(c => key.classList.contains(c));

        // Only replace the color when the new result is better.
        if (
            !currentColor ||
            priority[color] > priority[currentColor]
        ) {

            key.classList.remove("green", "yellow", "gray");
            key.classList.add(color);
        }
    }
}


// --------------------------------------------------
// SUBMIT GUESS
// Send the guess to FastAPI.
// --------------------------------------------------

async function submitGuess() {

    if (gameOver || currentRow >= rows) return;

    if (currentGuess.length !== columns) {
        message.textContent = "Enter five letters.";
        return;
    }

    try {

        const response = await fetch("/api/guess", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                guess: currentGuess
            })
        });

        const data = await response.json();

        // Handle invalid guesses without clearing the letters.
        if (!response.ok || data.error) {
            message.textContent =
                data.error || "Something went wrong.";
            return;
        }

        // Make sure the backend returned the expected result.
        if (!Array.isArray(data.result) ||
            data.result.length !== columns) {

            message.textContent = "Unexpected game response.";
            return;
        }

        // Color the five board tiles.
        for (let i = 0; i < columns; i++) {

            const tile = document.getElementById(
                `tile-${currentRow}-${i}`
            );

            tile.classList.add(data.result[i]);
        }

        // Update the on-screen keyboard colors.
        updateKeyboard(currentGuess, data.result);

        // Move to the next row.
        currentRow++;
        currentGuess = "";

        // Check whether the game has ended.
        gameOver = data.game_over;

        if (data.won) {

            message.textContent = "You won!";

        } else if (data.game_over) {

            message.textContent =
                `Game over! The word was ${data.answer}.`;

        } else {

            message.textContent =
                `${data.guesses_remaining} guesses remaining.`;
        }

    } catch (error) {

        message.textContent =
            "Unable to communicate with server.";

        console.error(error);
    }
}


// --------------------------------------------------
// PHYSICAL KEYBOARD INPUT
// --------------------------------------------------

document.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        event.preventDefault();
        submitGuess();

    } else if (event.key === "Backspace") {
        event.preventDefault();
        deleteLetter();

    } else if (/^[a-zA-Z]$/.test(event.key)) {
        addLetter(event.key.toUpperCase());
    }
});


// --------------------------------------------------
// NEW GAME
// Reset the backend and frontend.
// --------------------------------------------------

async function newGame() {

    try {

        const response = await fetch("/api/new-game", {
            method: "POST"
        });

        if (!response.ok) {
            throw new Error("Could not start a new game.");
        }

        currentRow = 0;
        currentGuess = "";
        gameOver = false;

        message.textContent = "";

        // Rebuild the board and reset keyboard colors.
        createBoard();
        createKeyboard();

    } catch (error) {

        message.textContent = "Unable to start a new game.";
        console.error(error);
    }
}


// --------------------------------------------------
// INITIALIZE APPLICATION
// --------------------------------------------------

newGameButton.addEventListener("click", newGame);

newGame();

