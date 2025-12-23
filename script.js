// ================= FLYING HEARTS =================
const hearts = document.querySelector('.hearts');

for (let i = 0; i < 25; i++) {
  const h = document.createElement('div');
  h.innerHTML = '💗';
  h.style.position = 'fixed';
  h.style.left = Math.random() * 100 + 'vw';
  h.style.top = Math.random() * 100 + 'vh';
  h.style.fontSize = '20px';
  h.style.opacity = Math.random();
  h.style.animation = `floatUp ${5 + Math.random() * 5}s linear infinite`;
  hearts.appendChild(h);
}

const style = document.createElement('style');
style.innerHTML = `
@keyframes floatUp {
  0% { transform: translateY(0); opacity: 1; }
  100% { transform: translateY(-120vh); opacity: 0; }
}`;
document.head.appendChild(style);

// ================= COUNTDOWN + PAGE SWITCH =================

// 🔴 SET BIRTHDAY DATE HERE (for testing you changed to 23)
const birthdayTime = new Date("December 23, 2025 00:00:00").getTime();

const countdownPage = document.getElementById("countdownPage");
const birthdayPage = document.getElementById("birthdayPage");

// 🔒 Ensure correct page on first load
birthdayPage.style.display = "none";
countdownPage.style.display = "flex";

function updateCountdown() {
  const now = new Date().getTime();
  const diff = birthdayTime - now;

  // 🎂 AFTER MIDNIGHT
  if (diff <= 0) {
    countdownPage.style.display = "none";
    birthdayPage.style.display = "block";
    return;
  }

  // ⏳ BEFORE MIDNIGHT
  document.getElementById("days").textContent =
    Math.floor(diff / (1000 * 60 * 60 * 24));
  document.getElementById("hours").textContent =
    Math.floor((diff / (1000 * 60 * 60)) % 24);
  document.getElementById("minutes").textContent =
    Math.floor((diff / (1000 * 60)) % 60);
  document.getElementById("seconds").textContent =
    Math.floor((diff / 1000) % 60);
}


// Run immediately + every second
updateCountdown();
setInterval(updateCountdown, 1000);

// ================= SURPRISE BUTTON =================
document.getElementById("revealBtn").onclick = () => {
  document.getElementById("secretMsg").style.display = "block";
};
