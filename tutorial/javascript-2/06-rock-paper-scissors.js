/* Array of possible moves*/
const moves = ['rock', 'paper', 'scissors'];

/* Function to get computer's random move*/
function getComputerMove() {
  const randomIndex = Math.floor(Math.random() * 3);
  return moves[randomIndex];
}

/*Function to determine the winner*/
function determineWinner(playerMove, computerMove) {
  if (playerMove === computerMove) {
    return 'Tie!';
  }
  if (
    (playerMove === 'rock' && computerMove === 'scissors') ||
    (playerMove === 'paper' && computerMove === 'rock') ||
    (playerMove === 'scissors' && computerMove === 'paper')
  ) {
    return 'You Win!';
  }
  return 'You Lose!';
}

/* Main game function*/
function playGame(playerMove) {
  const computerMove = getComputerMove();
  const result = determineWinner(playerMove, computerMove);

  alert(
    `You picked ${playerMove}\n` +
    `Computer picked ${computerMove}\n\n` +
    `${result}`
  );
}

/* Event listener for all buttons (E dry well)*/
document.querySelectorAll('.move-btn').forEach(button => {
  button.addEventListener('click', () => {
    const playerMove = button.getAttribute('data-move');
    playGame(playerMove);
  });
});