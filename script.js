function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

const TRASH_TALK = {
  human: [
    "Beginner's luck. Several times in a row.",
    "The computer did not see that coming. Neither did it see anything coming, it's a computer.",
    "A proud moment. Write it down somewhere, it may not happen again.",
  ],
  computer: [
    "The machine remains undefeated by feelings.",
    "That one stung. Shake it off.",
    "The computer does not gloat. It does not need to.",
  ],
  tie: [
    "A stalemate. Riveting stuff.",
    "Nobody wins. Everybody goes home vaguely disappointed.",
    "Great minds think alike, apparently.",
  ],
};

function getTrashTalk(outcome) {
  const lines = TRASH_TALK[outcome];
  return lines[Math.floor(Math.random() * lines.length)];
}

const BEATS = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper",
};

const WINNING_SCORE = 5;

// The scores and the round history used to live inside playGame.
// With the fixed round loop gone they sit at the top level, so every round can reach them.
let humanScore = 0;
let computerScore = 0;
const history = [];

const roundResult = document.querySelector("#round-result");
const trashTalk = document.querySelector("#trash-talk");
const recapList = document.querySelector("#recap");
const scoreDisplay = document.querySelector("#score");
const winnerDisplay = document.querySelector("#winner");
const playAgainButton = document.querySelector("#play-again");

const OUTCOME_LABELS = {
  tie: "Tie",
  human: "You won",
  computer: "Computer won",
};

// Everything that used to go to console.log now goes onto the page.
function showRound(message, outcome) {
  roundResult.textContent = message;
  trashTalk.textContent = getTrashTalk(outcome);

  const lastRound = history[history.length - 1];
  const recapLine = document.createElement("li");
  recapLine.textContent = `${lastRound.humanChoice} vs ${lastRound.computerChoice}. ${OUTCOME_LABELS[outcome]}.`;
  recapList.appendChild(recapLine);
}

function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();
  computerChoice = computerChoice.toLowerCase();

  let outcome;
  let message;

  if (humanChoice === computerChoice) {
    outcome = "tie";
    message = `Tie! Both chose ${humanChoice}.`;
  } else if (BEATS[humanChoice] === computerChoice) {
    outcome = "human";
    humanScore++;
    message = `You win! ${humanChoice} beats ${computerChoice}.`;
  } else {
    outcome = "computer";
    computerScore++;
    message = `You lose! ${computerChoice} beats ${humanChoice}.`;
  }

  history.push({ humanChoice, computerChoice, outcome });
  showRound(message, outcome);
  showScore();

  if (humanScore === WINNING_SCORE || computerScore === WINNING_SCORE) {
    endGame();
  }
}

function showScore() {
  scoreDisplay.textContent = `You: ${humanScore}, Computer: ${computerScore}`;
}

// First to five wins. The move buttons are switched off so the score cannot run past five.
function endGame() {
  winnerDisplay.textContent =
    humanScore > computerScore ? "You win the game!" : "Computer wins the game!";
  choiceButtons.forEach((button) => {
    button.disabled = true;
  });
  playAgainButton.hidden = false;
}

function resetGame() {
  humanScore = 0;
  computerScore = 0;
  history.length = 0;

  showScore();
  roundResult.textContent = "Pick a move to start.";
  trashTalk.textContent = "";
  winnerDisplay.textContent = "";
  recapList.replaceChildren();

  choiceButtons.forEach((button) => {
    button.disabled = false;
  });
  playAgainButton.hidden = true;
}

// Each button carries its move in a data-choice attribute.
// One loop gives every button the same listener, and the button itself says which move was picked.
const choiceButtons = document.querySelectorAll("#choices button");
choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playRound(button.dataset.choice, getComputerChoice());
  });
});

playAgainButton.addEventListener("click", resetGame);
