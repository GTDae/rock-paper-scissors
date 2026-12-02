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

// The scores and the round history used to live inside playGame.
// With the fixed round loop gone they sit at the top level, so every round can reach them.
let humanScore = 0;
let computerScore = 0;
const history = [];

function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();
  computerChoice = computerChoice.toLowerCase();

  if (humanChoice === computerChoice) {
    console.log(`Tie! Both chose ${humanChoice}.`);
    console.log(getTrashTalk("tie"));
    history.push({ humanChoice, computerChoice, outcome: "tie" });
    return;
  }

  if (BEATS[humanChoice] === computerChoice) {
    humanScore++;
    console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
    console.log(getTrashTalk("human"));
    history.push({ humanChoice, computerChoice, outcome: "human" });
  } else {
    computerScore++;
    console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
    console.log(getTrashTalk("computer"));
    history.push({ humanChoice, computerChoice, outcome: "computer" });
  }
}

// Each button carries its move in a data-choice attribute.
// One loop gives every button the same listener, and the button itself says which move was picked.
const choiceButtons = document.querySelectorAll("#choices button");
choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playRound(button.dataset.choice, getComputerChoice());
  });
});
