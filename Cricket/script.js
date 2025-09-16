
// DOM elements for showing user choice, computer choice, and result
let uChoice = document.querySelector('.user-choice');
let cChoice = document.querySelector('.computer-choice');
let result = document.querySelector('.result');

// DOM elements for showing the score board
let matchCount = document.querySelector('.total-count');
let winCount = document.querySelector('.win-count');
let lostCount = document.querySelector('.loss-count');
let drawCount = document.querySelector('.draw-count');

// Score object to track wins, losses, and draws
let storedScore = localStorage.getItem('score');
let score = JSON.parse(storedScore) || { win: 0, lost: 0, draw: 0 }
updateScore();


// Function to generate computer's choice randomly
function generateComputerChoice() {
  let randomNumber = Math.random() * 3;

  if (randomNumber > 0 && randomNumber <= 1) {
    return 'Bat';
  } else if (randomNumber > 1 && randomNumber <= 2) {
    return 'Ball';
  } else {
    return 'Stump';
  }
}

// Function to determine the result of the game and update score
function getResult(userChoice, computerChoice) {
  if (computerChoice === userChoice) {
    score.draw++;
    return 'Match Draw';
  } else if (
    (computerChoice === 'Bat' && userChoice === 'Ball') ||
    (computerChoice === 'Ball' && userChoice === 'Stump') ||
    (computerChoice === 'Stump' && userChoice === 'Bat')
  ) {
    score.lost++;
    return 'You Lost';
  } else {
    score.win++;
    return 'You Won';
  }
}



// Function to display the choices and result in the DOM
function showResult(userChoice, computerChoice, resultMsg) {
  uChoice.textContent = `You chose: ${userChoice}`;
  cChoice.textContent = `Computer chose: ${computerChoice}`;
  result.textContent = resultMsg;
  localStorage.setItem('userChoice', JSON.stringify(`You chose: ${userChoice}`));
  localStorage.setItem('computerChoice', JSON.stringify(`Computer chose: ${computerChoice}`));
  localStorage.setItem('resultMsg', JSON.stringify(resultMsg));
}

//function to show last result
function showLastResult() {
  uChoice.textContent = JSON.parse(localStorage.getItem('userChoice'));
  cChoice.textContent = JSON.parse(localStorage.getItem('computerChoice'));
  result.textContent = JSON.parse(localStorage.getItem('resultMsg'));
}

function updateScore() {
  showLastResult();
  localStorage.setItem('score', JSON.stringify(score));
  matchCount.textContent = `Total: ${score.win + score.lost + score.draw}`;
  winCount.textContent = `Won: ${score.win}`;
  lostCount.textContent = `Lost: ${score.lost}`;
  drawCount.textContent = `Draw: ${score.draw}`;
  // localStorage.setItem('score', JSON.stringify(score));
}



// Function to reset the game and score board
function resetScore() {
  // Reset score object
  score.win = 0;
  score.lost = 0;
  score.draw = 0;

  // Clear displayed choices and result
  uChoice.textContent = '';
  cChoice.textContent = '';
  result.textContent = '';

  // Update score board to reflect reset
  localStorage.clear();
  // reset DOM manually
  matchCount.textContent = `Total: 0`;
  winCount.textContent = `Won: 0`;
  lostCount.textContent = `Lost: 0`;
  drawCount.textContent = `Draw: 0`;
}
