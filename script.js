let currentPage = 1;

function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page' + page).classList.add('active');
}

function nextPage() {
  currentPage = 2;
  showPage(currentPage);
  // Auto play music softly
  audio.volume = 0.5;
  toggleMusic();
}

function prevPage(event) {
  event.stopPropagation();
  currentPage = 1;
  showPage(currentPage);
  // Music continues if playing
}

let audio = document.getElementById("birthdaySong");
let isPlaying = false;
let musicBtn = document.querySelector(".music-btn");

function toggleMusic() {
  if (isPlaying) {
    audio.pause();
    musicBtn.innerHTML = "▶";
    isPlaying = false;
  } else {
    audio.play().catch(e => {
      console.log("Autoplay prevented:", e);
      alert("Click the music button again to play (browser autoplay policy)");
    });
    musicBtn.innerHTML = "⏸";
    isPlaying = true;
  }
}

const messages = [
  "You are a blessing to everyone around you, ingat palagi! 💖",
  "May God grant you joy and peace today and always, if mabigat ang problema you can also reach me out. 🙏",
  "Another year, another testimony of grace ✨",
  "You are loved more than you know, always proud of you. 💕",
  "Keep shining for His glory 🌟",
  "Wishing you a day full of smiles and love, enjoy your day Cath! 🎉"
];

function newMessage() {
  const msg = document.getElementById("message");
  const randomIndex = Math.floor(Math.random() * messages.length);
  msg.textContent = messages[randomIndex];
  
  // Simple confetti effect
  createConfetti();
  
  // Fade effect
  msg.style.opacity = 0;
  setTimeout(() => {
    msg.style.transition = "opacity 0.5s";
    msg.style.opacity = 1;
  }, 100);
}

// Confetti function
function createConfetti() {
  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const confetti = document.createElement("div");
      confetti.style.position = "fixed";
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.top = "-10px";
      confetti.style.width = "10px";
      confetti.style.height = "10px";
      confetti.style.background = ["#ff4da6", "#ff69b4", "#fecfef", "#ff9a9e"][Math.floor(Math.random()*4)];
      confetti.style.borderRadius = "50%";
      confetti.style.pointerEvents = "none";
      confetti.style.zIndex = "1000";
      confetti.style.animation = "fall " + (Math.random() * 3 + 2) + "s linear forwards";
      document.body.appendChild(confetti);
      
      setTimeout(() => confetti.remove(), 5000);
    }, i * 20);
  }
}

// Add confetti CSS dynamically
const style = document.createElement("style");
style.textContent = `
  @keyframes fall {
    to {
      transform: translateY(100vh) rotate(720deg);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Update onclick for music button
document.querySelector(".music-btn").onclick = toggleMusic;

// initialize
showPage(1);
