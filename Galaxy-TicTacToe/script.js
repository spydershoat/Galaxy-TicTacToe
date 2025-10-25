const board = document.getElementById('board');
const restartBtn = document.getElementById('restart');
const scoreX = document.getElementById('scoreX');
const scoreO = document.getElementById('scoreO');
const bgMusic = document.getElementById('bg-music');
const soundToggle = document.getElementById('sound-toggle');

const startScreen = document.getElementById('start-screen');
const startBtn = document.getElementById('start-btn');

let cells = Array(9).fill('');
let currentPlayer = 'X';
let score = { X: 0, O: 0 };
let playing = true;

// Start button triggers music & game
startBtn.addEventListener('click', () => {
  startScreen.style.display = 'none';
  bgMusic.volume = 0.3;
  bgMusic.play().catch(err => console.log("Music blocked:", err));
});

// Create the board
function createBoard() {
  board.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.addEventListener('click', handleClick);
    board.appendChild(cell);
  }
}

function handleClick(e) {
  const index = e.target.dataset.index;
  if (!playing || cells[index]) return;

  cells[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.style.textShadow = currentPlayer === 'X' ? '0 0 15px #00bfff' : '0 0 15px #ff69b4';

  if (checkWin()) {
    playing = false;
    updateScore();
    animateWin();
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}

function checkWin() {
  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  return wins.some(pattern => {
    const [a,b,c] = pattern;
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
      highlightWin([a,b,c]);
      return true;
    }
    return false;
  });
}

function highlightWin(indices) {
  indices.forEach(i => {
    document.querySelector(`[data-index='${i}']`).classList.add('glow-win');
  });
  shootingStar();
}

function updateScore() {
  score[currentPlayer]++;
  scoreX.textContent = score.X;
  scoreO.textContent = score.O;
}

function animateWin() {
  const container = document.querySelector('.game-container');
  const msg = document.createElement('div');
  msg.textContent = `${currentPlayer} Wins! 🌠`;
  msg.style.fontSize = '2rem';
  msg.style.textShadow = '0 0 30px #fff';
  msg.style.marginTop = '20px';
  container.appendChild(msg);
  setTimeout(() => msg.remove(), 3000);
}

function restartGame() {
  cells = Array(9).fill('');
  currentPlayer = 'X';
  playing = true;
  createBoard();
}

restartBtn.addEventListener('click', restartGame);

function shootingStar() {
  const star = document.createElement('div');
  star.classList.add('shooting-star');
  star.style.top = `${Math.random() * window.innerHeight}px`;
  document.body.appendChild(star);
  setTimeout(() => star.remove(), 2000);
}

const style = document.createElement('style');
style.textContent = `
.shooting-star {
  position: fixed;
  left: -50px;
  width: 80px;
  height: 2px;
  background: linear-gradient(90deg, #fff, transparent);
  box-shadow: 0 0 10px #fff;
  animation: star-move 1s linear;
}
@keyframes star-move {
  0% { transform: translateX(0); opacity: 1; }
  100% { transform: translateX(110vw); opacity: 0; }
}`;
document.head.appendChild(style);

soundToggle.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play();
    soundToggle.textContent = '🔊';
  } else {
    bgMusic.pause();
    soundToggle.textContent = '🔈';
  }
});

createBoard();
