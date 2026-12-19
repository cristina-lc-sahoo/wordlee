
import random
from pathlib import Path


# --------------------------------------------------
# LOAD THE DICTIONARY
# Locate dictionary.txt in the project's words folder.
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent.parent
DICTIONARY_FILE = BASE_DIR / "words" / "dictionary.txt"

with open(DICTIONARY_FILE, "r") as file:
    ALL_WORDS = {
        word.strip().upper()
        for word in file
        if len(word.strip()) == 5 and word.strip().isalpha()
    }


# --------------------------------------------------
# WORD LISTS
# Use five-letter dictionary words for now.
# --------------------------------------------------

WORDS = ALL_WORDS


# --------------------------------------------------
# GET RANDOM ANSWER
# Select and return one random word.
# --------------------------------------------------

def get_random_word():
    return random.choice(list(WORDS))

