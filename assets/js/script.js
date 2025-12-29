let btnStart = document.getElementById("btn-start");
let btnReset = document.getElementById("btn-reset");
let btnPause = document.getElementById("btn-pause");
let btnResume = document.getElementById("btn-resume");

let timerScreen = document.getElementById("timer-screen");
let quoteBox = document.getElementById("quote-box");
let alarmSound = document.getElementById("alarm-sound");

let isRunning = false;
let intervalRef = null;
let remainingSeconds = 0;
let confettiInterval = null;

const quoteList = [
  "Coding is like learning a new language every day.",
  "Every great app starts with one simple line of code.",
  "Debugging is just problem solving in disguise.",
  "Small steps in coding lead to big results.",
  "Coding is not just about logic, it’s also about creativity.",
  "Behind every screen is a story written in code.",
  "Errors are proof that you’re trying and learning.",
  "Coding teaches patience, practice, and persistence.",
  "A good programmer is always a good learner.",
  "With every bug fixed, you become a better coder."
];

function renderQuote() {
  let idx = Math.floor(Math.random() * quoteList.length);
  quoteBox.innerHTML = `<div class="quote-text">${quoteList[idx]}</div>`;
}

function clearQuote() {
  quoteBox.innerHTML = "";
}

function stopAudio() {
  alarmSound.pause();
  alarmSound.currentTime = 0;
  alarmSound.loop = false;
}

function stopConfetti() {
  if (confettiInterval) {
    clearInterval(confettiInterval);
    confettiInterval = null;
  }
}

function resetTimer() {
  clearInterval(intervalRef);
  stopAudio();
  stopConfetti();
  clearQuote();

  document.getElementById("t-hour").value = "";
  document.getElementById("t-minute").value = "";
  document.getElementById("t-second").value = "";

  timerScreen.innerText = "00 : 00 : 00";
  remainingSeconds = 0;
  isRunning = false;
}


function pauseTimer() {
  if (!isRunning) return;
  clearInterval(intervalRef);
  stopAudio();
  isRunning = false;
}

function resumeTimer() {
  if (isRunning || remainingSeconds <= 0) return;

  isRunning = true;
  intervalRef = setInterval(() => {
    if (remainingSeconds > 0) {
      remainingSeconds--;
      timerScreen.innerText = formatClock(remainingSeconds);
    } else {
      clearInterval(intervalRef);
      isRunning = false;
      renderQuote();
      playFinishEffects();
    }
  }, 1000);
}

function formatClock(seconds) {
  let h = Math.floor(seconds / 3600);
  seconds %= 3600;
  let m = Math.floor(seconds / 60);
  let s = seconds % 60;

  return `${h.toString().padStart(2, "0")} : ${m
    .toString()
    .padStart(2, "0")} : ${s.toString().padStart(2, "0")}`;
}

function startCountdown() {
  if (isRunning) return;

  stopAudio();
  stopConfetti();

  let h = parseInt(document.getElementById("t-hour").value) || 0;
  let m = parseInt(document.getElementById("t-minute").value) || 0;
  let s = parseInt(document.getElementById("t-second").value) || 0;

  remainingSeconds = h * 3600 + m * 60 + s;

  if (remainingSeconds === 0) {
    Swal.fire({
      icon: "warning",
      text: "Please enter a valid time",
      timer: 2200,
      timerProgressBar: true
    });
    return;
  }

  clearQuote();
  isRunning = true;
  timerScreen.innerText = formatClock(remainingSeconds);

  intervalRef = setInterval(() => {
    if (remainingSeconds > 0) {
      remainingSeconds--;
      timerScreen.innerText = formatClock(remainingSeconds);
    } else {
      clearInterval(intervalRef);
      isRunning = false;
      renderQuote();
      playFinishEffects();
    }
  }, 1000);
}

function playFinishEffects() {
  alarmSound.loop = true;
  alarmSound.play();
  triggerConfetti();
}

function triggerConfetti() {
  let end = Date.now() + 8000;

  confettiInterval = setInterval(() => {
    if (Date.now() > end) {
      stopConfetti();
      return;
    }

    confetti({
      particleCount: 40,
      spread: 360,
      startVelocity: 30,
      origin: { x: Math.random(), y: Math.random() - 0.2 }
    });
  }, 300);
}

btnStart.addEventListener("click", startCountdown);
btnPause.addEventListener("click", pauseTimer);
btnResume.addEventListener("click", resumeTimer);
btnReset.addEventListener("click", resetTimer);
