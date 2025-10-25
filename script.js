const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];
function Heart() {
  this.x = Math.random() * canvas.width;
  this.y = canvas.height + Math.random() * 100;
  this.size = Math.random() * 15 + 10;
  this.speed = Math.random() * 2 + 1;
  this.alpha = Math.random();
  this.color = `rgba(255, ${Math.floor(Math.random()*100+100)}, ${Math.floor(Math.random()*150+150)}, ${this.alpha})`;
}
Heart.prototype.draw = function() {
  ctx.fillStyle = this.color;
  ctx.beginPath();
  const x = this.x, y = this.y, s = this.size;
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x - s/2, y - s/2, x - s, y + s/3, x, y + s);
  ctx.bezierCurveTo(x + s, y + s/3, x + s/2, y - s/2, x, y);
  ctx.fill();
};
Heart.prototype.update = function() {
  this.y -= this.speed;
  this.alpha -= 0.005;
  if (this.alpha <= 0) {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + 10;
    this.alpha = Math.random();
  }
};
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (hearts.length < 60) hearts.push(new Heart());
  hearts.forEach((h) => { h.draw(); h.update(); });
  requestAnimationFrame(animate);
}
animate();

const messages = [
  "Every time I see you, makes me butterfly in my stomach. 💓",
"You’re the reason my world feels brighter. 🌸",
"When you smile, time slows down. ⏳💖",
"You make ordinary moments feel magical. ✨",
"My favorite place is next to you. 💑",
"Even the stars envy your glow. 🌟",
"If I could, I’d pause every second with you. ⏰💞"
];

const startBtn = document.getElementById('startBtn');
const messageBox = document.getElementById('messageBox');
const messageText = document.getElementById('messageText');
const nextBtn = document.getElementById('nextBtn');
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
const finalMessage = document.getElementById('finalMessage');
const subtitle = document.querySelector('.subtitle');

let index = 0;

startBtn.addEventListener('click', startExperience);

function startExperience() {
  index = 0;
  startBtn.style.display = 'none';
  subtitle.style.display = 'none';
  finalMessage.classList.add('hidden');
  messageBox.classList.remove('hidden');
  messageText.textContent = messages[0];
}

nextBtn.addEventListener('click', () => {
  index++;
  if (index < messages.length) {
    messageText.style.opacity = 0;
    setTimeout(() => {
      messageText.textContent = messages[index];
      messageText.style.opacity = 1;
    }, 400);
  } else {
    messageBox.classList.add('hidden');
    setTimeout(() => {
      finalMessage.classList.remove('hidden');
      createHeartExplosion();
      setTimeout(() => {
        finalMessage.classList.add('hidden');
        startBtn.style.display = 'inline-block';
        subtitle.style.display = 'block';
      }, 8000);
    }, 800);
  }
});

musicBtn.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play();
    musicBtn.textContent = "⏸ Pause Music";
  } else {
    bgMusic.pause();
    musicBtn.textContent = "🎵 Play Music";
  }
});

function createHeartExplosion() {
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const heart = document.createElement('div');
      heart.textContent = "❤️";
      heart.className = "exploding-heart";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.animationDuration = Math.random() * 2 + 3 + "s";
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 4000);
    }, i * 100);
  }
}

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});