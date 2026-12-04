# Rock Paper Scissors

The Odin Project, Foundations, [Rock Paper Scissors](https://www.theodinproject.com/lessons/foundations-rock-paper-scissors) project, with the UI added in [Revisiting Rock Paper Scissors](https://www.theodinproject.com/lessons/foundations-revisiting-rock-paper-scissors).

![The game with Rock, Paper and Scissors buttons and the score at nought each](docs/screenshot.jpg)

Live: [gtdae.github.io/rock-paper-scissors](https://gtdae.github.io/rock-paper-scissors/)

## How to play

Click Rock, Paper or Scissors. The first side to reach 5 points wins the game. Play again resets the board.

## How it was built

The first version was console only and built to the lesson spec (commits A to F), with three extras on top (commits G to I). Best-of-N rounds, a round recap and randomised trash talk.

The UI version was built on a separate `rps-ui` branch (commits L to Q) and merged into `main` once it worked.

- The round loop and the `prompt()` calls are gone. Three buttons call `playRound` through click listeners.
- Every `console.log` became DOM output. The round result, the trash talk line and the round recap all render on the page.
- A running score is shown and the game ends when one side reaches 5.
- Best-of-N was replaced by first to 5, because that is what the lesson spec asks for. The trash talk and the recap carried over from the console version.
