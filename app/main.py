
# --------------------------------------------------
# IMPORTS
# Import FastAPI tools and the Wordlee game class.
# --------------------------------------------------

from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from pathlib import Path

from .game import Wordle


# --------------------------------------------------
# APPLICATION SETUP
# Create the FastAPI application.
# --------------------------------------------------

app = FastAPI(title="Wordlee")


# --------------------------------------------------
# FILE PATHS
# Locate the web folder containing HTML, CSS, and JS.
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent.parent
WEB_DIR = BASE_DIR / "web"


# --------------------------------------------------
# SERVE FRONTEND FILES
# Make files in the web folder available through /web.
# --------------------------------------------------

app.mount("/web", StaticFiles(directory=WEB_DIR), name="web")


# --------------------------------------------------
# GAME INSTANCE
# Create a Wordlee game when the application starts.
# --------------------------------------------------

game = Wordle()


# --------------------------------------------------
# REQUEST MODEL
# Define the JSON structure expected from JavaScript.
# --------------------------------------------------

class GuessRequest(BaseModel):
    guess: str


# --------------------------------------------------
# HOME ENDPOINT
# Return the main HTML page when someone visits the app.
# --------------------------------------------------

@app.get("/")
def home():
    return FileResponse(WEB_DIR / "index.html")


# --------------------------------------------------
# HEALTH CHECK
# Confirm that the API is running.
# --------------------------------------------------

@app.get("/health")
def health_check():
    return {"status": "ok"}


# --------------------------------------------------
# NEW GAME ENDPOINT
# Start a new game and reset the game state.
# --------------------------------------------------

@app.post("/api/new-game")
def new_game():

    game.new_game()

    return {
        "message": "New game started"
    }


# --------------------------------------------------
# GUESS ENDPOINT
# Receive a guess from JavaScript and pass it to Python.
# Return the evaluation results as JSON.
# --------------------------------------------------

@app.post("/api/guess")
def submit_guess(request: GuessRequest):

    result = game.check_guess(request.guess)

    return result

