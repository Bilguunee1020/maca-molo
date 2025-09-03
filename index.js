const marmots = document.querySelectorAll('.marmot');
const scoreDisplay = document.querySelector('.score');
const startButton = document.querySelector('.start');
const timerDisplay = document.querySelector('.time');

let score = 0;
let currentMarmot = null;
let popupInterval = null;
let countdownInterval = null;
let timeLeft = 10;
let gameActive = false;


function hideAllMarmots() {
  marmots.forEach(i => {
    i.style.visibility = 'hidden';
  });
}


function showRandomMarmot() {
  hideAllMarmots();

  const index = Math.floor(Math.random() * marmots.length);
  const marmot = marmots[index];
  marmot.style.visibility = 'visible';
  currentMarmot = marmot;


  setTimeout(() => {
    if (gameActive && marmot === currentMarmot) {
      marmot.style.visibility = 'hidden';
      currentMarmot = null;
    }
  }, 1000);
}


marmots.forEach(marmot => {
  marmot.addEventListener('click', () => {
    if (!gameActive) return;

    if (marmot === currentMarmot) {
      score++;
      scoreDisplay.textContent = 'score ' + score;
      marmot.style.visibility = 'hidden';
      currentMarmot = null;
    }
  });
});


startButton.addEventListener('click', () => {
  if (gameActive) return; 

  gameActive = true;
  score = 0;
  timeLeft = 20;
  scoreDisplay.textContent = 'score 0';
  timerDisplay.textContent = timeLeft;
  

  hideAllMarmots();

  popupInterval = setInterval(showRandomMarmot, 1000);

  countdownInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 500);
});


function endGame() {
  gameActive = false;
  clearInterval(popupInterval);
  clearInterval(countdownInterval);
  hideAllMarmots();
  currentMarmot = null;
  startButton.textContent = 'Start again';
  alert('Game over! Your score: ' + score);
}
