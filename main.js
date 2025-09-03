const holes = document.querySelectorAll(".hole");
const scoreText = document.querySelector(".score");
const timeDisplay = document.querySelector(".time");
const startButton = document.querySelector(".start");

let score = 0;
let currentMarmotIndex = null;
let leftTime = 20;
let isGameStarted = false;
let gameInterval = null;
let timerInterval = null;

startButton.addEventListener("click", () => {
  if (isGameStarted) return;
  isGameStarted = true;
  startGame();
});

function startGame() {
  score = 0;
  scoreText.textContent = score;
  leftTime = 30;
  timeDisplay.textContent = leftTime;

  gameInterval = setInterval(() => {
    showRandomMarmot();
  }, 700);

  timerInterval = setInterval(() => {
    leftTime--;
    timeDisplay.textContent = leftTime;

    if (leftTime <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(gameInterval);
  clearInterval(timerInterval);
  clearMarmot();
  isGameStarted = false;
  currentMarmotIndex = null;
  alert("Game Over! Your score: " + score);
}

function clearMarmot() {
  if (currentMarmotIndex !== null) {
    const marmots = document.querySelectorAll(".marmot");
    marmots[currentMarmotIndex].style.display = "none";
    marmots[currentMarmotIndex].style.backgroundImage = "url('./mole.png')";
    currentMarmotIndex = null;
  }
}

function showRandomMarmot() {
  clearMarmot();

  const marmots = document.querySelectorAll(".marmot");
  const randomIndex = Math.floor(Math.random() * holes.length);

  marmots[randomIndex].style.display = "block";
  currentMarmotIndex = randomIndex;

  setTimeout(() => {
    if (currentMarmotIndex === randomIndex) {
      clearMarmot();
    }
  }, 600);
}

for (let i = 0; i < holes.length; i++) {
  const marmot = document.createElement("div");
  marmot.style.display = "none";
  marmot.className = "marmot";
  marmot.id = "marmot-" + i;
  marmot.style.backgroundImage = "url('./mole.png')";

  marmot.addEventListener("click", () => {
    if (!isGameStarted || marmot.style.display === "none") return;

    marmot.style.backgroundImage = "url('./Mdead2.png')";
    score++;
    scoreText.textContent = score;

    setTimeout(() => {
      marmot.style.display = "none";
      marmot.style.backgroundImage = "url('./mole.png')";
      currentMarmotIndex = null;
    }, 700);
  });

  holes[i].appendChild(marmot);
}
