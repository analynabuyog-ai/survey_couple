document.getElementById("name").innerText = "Bub🐻";

// ----------------------
// GET DOM ELEMENTS
// ----------------------
const heartbeat = document.getElementById("heartbeatAudio");
const bgMusic = document.getElementById("bgMusic");
const frontPage = document.getElementById("frontPage");
const openBtn = document.getElementById("openBtn");
const mainPage = document.getElementById("mainPage");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("loveMessage");
const restartBtn = document.getElementById("restartBtn");
const finalSecret = document.getElementById("finalSecret");
const heartsContainer = document.querySelector(".hearts-container");
let confettiStarted = false;

// ----------------------
// HEARTBEAT AUDIO PLAY
// ----------------------
frontPage.addEventListener("click", () => {
  heartbeat.play().catch(() => {
    console.log("Click detected, heartbeat requires user interaction to play.");
  });
});

// ----------------------
// OPEN SURPRISE BUTTON
// ----------------------
openBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // prevent frontPage click from replaying heartbeat

  // Stop heartbeat
  heartbeat.pause();
  heartbeat.currentTime = 0;

  // Play background music
  bgMusic.play().catch(() => {});

  // Hide front page, show main page
  frontPage.style.display = "none";
  mainPage.style.display = "block";
});

// ----------------------
// SMART SLIDESHOW (IMAGES + VIDEOS)
// ----------------------
let slides = document.querySelectorAll(".slide");
let index = 0;
let slideTimeout;

function showNextSlide() {
  const currentSlide = slides[index];
  currentSlide.classList.remove("active");

  if (currentSlide.tagName === "VIDEO") {
    currentSlide.pause();
    currentSlide.currentTime = 0;
  }

  index = (index + 1) % slides.length;
  const nextSlide = slides[index];
  nextSlide.classList.add("active");

  let waitTime = 3000; // default 3s for images

  if (nextSlide.tagName === "VIDEO") {
    nextSlide.play().catch(e => console.log(e));
    waitTime = (nextSlide.duration * 1000) || 22000; // fallback 22s
  }

  clearTimeout(slideTimeout);
  slideTimeout = setTimeout(showNextSlide, waitTime);
}

// Start slideshow
slideTimeout = setTimeout(showNextSlide, 3000);

// ----------------------
// YES / NO BUTTONS
// ----------------------
yesBtn.addEventListener("click", () => {
  message.style.display = "block";
  if (!confettiStarted) {
    confettiStarted = true;
    setInterval(createSingleConfetti, 150); // unlimited confetti
  }
});

noBtn.addEventListener("mouseover", () => {
  const container = document.querySelector(".container");
  const btnWidth = noBtn.offsetWidth;
  const btnHeight = noBtn.offsetHeight;
  const style = getComputedStyle(container);

  const paddingLeft = parseFloat(style.paddingLeft);
  const paddingTop = parseFloat(style.paddingTop);

  const maxX = container.clientWidth - btnWidth - (paddingLeft * 2);
  const maxY = container.clientHeight - btnHeight - (paddingTop * 2);

  noBtn.style.position = "absolute";
  noBtn.style.left = paddingLeft + Math.random() * maxX + "px";
  noBtn.style.top = paddingTop + Math.random() * maxY + "px";
});

// ----------------------
// FLOATING HEARTS
// ----------------------
function createHeart() {
  const heart = document.createElement("span");
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 25 + "px";
  heart.style.animationDuration = Math.random() * 3 + 3 + "s";
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 200);

// ----------------------
// COLORFUL CONFETTI
// ----------------------
function createSingleConfetti() {
  const container = document.querySelector(".confetti-container");
  if (!container) return;

  const confetti = document.createElement("div");
  confetti.classList.add("confetti");

  const colorIndex = Math.floor(Math.random() * 5) + 1;
  confetti.classList.add(`color-${colorIndex}`);

  confetti.style.left = Math.random() * 100 + "%";
  const duration = Math.random() * 2 + 3; // 3-5s
  confetti.style.animationDuration = duration + "s";

  container.appendChild(confetti);

  setTimeout(() => {
    confetti.remove();
  }, duration * 1000);
}

function typeEffect(element, text, speed = 50, callback) {
  element.innerHTML = "";
  let i = 0;
  const typing = setInterval(() => {
    element.innerHTML += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(typing);
      if (callback) callback();
    }
  }, speed);
}

restartBtn.addEventListener("click", () => {
  // 1️⃣ Hide main page and love message
  mainPage.style.display = "none";
  message.style.display = "none";

  // 2️⃣ Show final secret
  finalSecret.style.display = "block";
  void finalSecret.offsetWidth; // force reflow for animation
  finalSecret.style.animation = "fadeScale 2s forwards";

  // 3️⃣ Add 1 big heart on final secret
  const bigHeart = document.createElement("div");
  bigHeart.innerText = "💖";
  bigHeart.style.position = "absolute";
  bigHeart.style.top = "50%";
  bigHeart.style.left = "50%";
  bigHeart.style.transform = "translate(-50%, -50%) scale(0.5)";
  bigHeart.style.fontSize = "200px";
  bigHeart.style.opacity = "0.7";
  bigHeart.style.zIndex = "0"; // behind text
  bigHeart.style.transition = "all 2s ease-out";
  finalSecret.appendChild(bigHeart);

  setTimeout(() => {
    bigHeart.style.transform = "translate(-50%, -50%) scale(1)";
    bigHeart.style.opacity = "0";
  }, 50);

  setTimeout(() => bigHeart.remove(), 2000);


  // 5️⃣ Start confetti
  const confettiInterval = setInterval(createSingleConfetti, 150);

  // 6️⃣ Pause background music, play heartbeat
  bgMusic.pause();
  heartbeat.play().catch(() => {});

  // 7️⃣ Automatically restart after 7 seconds
  setTimeout(() => {
    // Hide final secret
    finalSecret.style.display = "none";

    // Clear confetti interval
    clearInterval(confettiInterval);

    // Reset main page and message
    message.style.display = "none";
    mainPage.style.display = "none";

    // Reset slideshow
    index = 0;
    slides.forEach((s) => {
      s.classList.remove("active");
      if (s.tagName === "VIDEO") {
        s.pause();
        s.currentTime = 0;
      }
    });
    slides[0].classList.add("active");

    // Show front page again
    frontPage.style.display = "block";

    // Reset heartbeat audio
    heartbeat.currentTime = 0;
    heartbeat.play().catch(() => {});
  }, 7000);
});
const floatingText = document.getElementById("floatingHeartbeatText");

// Initial position
floatingText.style.left = "50%";
floatingText.style.top = "50%";

// Smooth transition
floatingText.style.transition = "top 5s ease-in-out, left 5s ease-in-out";

// Move function
function moveFloatingTextSmooth() {
  const x = Math.random() * (window.innerWidth - floatingText.offsetWidth);
  const y = Math.random() * (window.innerHeight - floatingText.offsetHeight);
  floatingText.style.left = x + "px";
  floatingText.style.top = y + "px";
}

// Move immediately on start
moveFloatingTextSmooth();

// Move every 5 seconds
const floatingInterval = setInterval(moveFloatingTextSmooth, 5000);

// ----------------------
// Hide floating text when heartbeat or main page starts
// ----------------------
function hideFloatingText() {
  floatingText.style.display = "none";
  clearInterval(floatingInterval); // stop moving
}

frontPage.addEventListener("click", () => {
  heartbeat.play().catch(() => {});
  hideFloatingText();
});

openBtn.addEventListener("click", () => {
  hideFloatingText();
});
