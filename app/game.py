
# Import the word list and random answer selector.
from .words import get_random_word, WORDS


# --------------------------------------------------
# WORDLEE GAME CLASS
# Manages game state and all game logic.
# --------------------------------------------------

class Wordle:

    def __init__(self):
        self.answer = ""
        self.guesses = []
        self.max_guesses = 6
        self.game_over = False
        self.won = False

        self.new_game()

    # --------------------------------------------------
    # START A NEW GAME
    # --------------------------------------------------

    def new_game(self):
        self.answer = get_random_word()
        self.guesses = []
        self.game_over = False
        self.won = False

    # --------------------------------------------------
    # CHECK A PLAYER'S GUESS
    # --------------------------------------------------

    def check_guess(self, guess):

        guess = guess.strip().upper()

        if self.game_over:
            return {"error": "Game is over"}

        if len(guess) != 5 or not guess.isalpha():
            return {"error": "Enter a valid five-letter word"}

        # Check against the dictionary loaded by words.py.
        if guess not in WORDS:
            return {"error": "Word not in word list"}

        result = ["gray"] * 5
        remaining = list(self.answer)

        # FIRST PASS: GREEN LETTERS
        for i in range(5):
            if guess[i] == self.answer[i]:
                result[i] = "green"
                remaining[i] = None

        # SECOND PASS: YELLOW LETTERS
        for i in range(5):
            if result[i] != "green" and guess[i] in remaining:
                result[i] = "yellow"
                remaining[remaining.index(guess[i])] = None

        # SAVE THE GUESS
        self.guesses.append({
            "word": guess,
            "result": result
        })

        # CHECK WIN OR LOSS
        if guess == self.answer:
            self.won = True
            self.game_over = True

        elif len(self.guesses) >= self.max_guesses:
            self.game_over = True

        # RETURN GAME STATUS
        return {
            "guess": guess,
            "result": result,
            "guesses_remaining": self.max_guesses - len(self.guesses),
            "game_over": self.game_over,
            "won": self.won,
            "answer": self.answer if self.game_over else None
        }

