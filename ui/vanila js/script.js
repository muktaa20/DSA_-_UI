// ==========================================
// 1. STEP COUNTER (Basic +, -, Reset)
// ==========================================
let steps = 1428;
const stepDisplay = document.querySelector(".card-green .counter-value");

function changeSteps(amount) {
  steps += amount;
  if (steps < 0) steps = 0; // prevent negative steps
  stepDisplay.textContent = steps.toLocaleString();
}

function resetSteps() {
  steps = 0;
  stepDisplay.textContent = steps;
}

// Connect buttons in Step Counter card
const stepBtns = document.querySelectorAll(".card-green .btn");
stepBtns[0].addEventListener("click", () => changeSteps(-1));
stepBtns[1].addEventListener("click", resetSteps);
stepBtns[2].addEventListener("click", () => changeSteps(1));


// ==========================================
// 2. CART ITEMS (Bounded Counter: Min 0, Max 20)
// ==========================================
let cartCount = 4;
const minItems = 0;
const maxItems = 20;

const cartDisplay = document.querySelector(".card-blue .counter-value");
const cartBtns = document.querySelectorAll(".card-blue .btn");

function updateCart(change) {
  let newCount = cartCount + change;

  if (newCount >= minItems && newCount <= maxItems) {
    cartCount = newCount;
    // Format single digits with leading zero (e.g., 4 -> "04")
    cartDisplay.textContent = cartCount < 10 ? "0" + cartCount : cartCount;
  }

  // Disable buttons at limits
  cartBtns[0].disabled = cartCount === minItems;
  cartBtns[1].disabled = cartCount === maxItems;
}

cartBtns[0].addEventListener("click", () => updateCart(-1));
cartBtns[1].addEventListener("click", () => updateCart(1));


// ==========================================
// 3. PROJECT NOTES (Character & Word Counter)
// ==========================================
const maxChars = 500;
const textarea = document.querySelector(".notes-textarea");
const statsSpans = document.querySelectorAll(".notes-stats span");
const clearBtn = document.querySelector(".btn-purple");

function updateTextStats() {
  let text = textarea.value;

  // Limit max characters
  if (text.length > maxChars) {
    text = text.slice(0, maxChars);
    textarea.value = text;
  }

  // Count characters
  let charCount = text.length;

  // Count words (split by spaces and filter out empty strings)
  let trimmed = text.trim();
  let wordCount = trimmed === "" ? 0 : trimmed.split(/\s+/).length;

  statsSpans[0].textContent = `Chars: ${charCount} / ${maxChars}`;
  statsSpans[1].textContent = `Words: ${wordCount}`;
}

textarea.addEventListener("input", updateTextStats);
clearBtn.addEventListener("click", () => {
  textarea.value = "";
  updateTextStats();
});


// ==========================================
// 4. GOAL PROGRESS (Savings & Percentage)
// ==========================================
let savedAmount = 6500;
const targetAmount = 10000;

const circularRing = document.querySelector(".circular-progress");
const circularText = document.querySelector(".circular-inner");
const goalFooter = document.querySelector(".card-teal .card-footer");
const goalBtns = document.querySelectorAll(".card-teal .btn");

function updateGoal(addAmount) {
  if (addAmount === 0) {
    savedAmount = 0; // Reset
  } else {
    savedAmount += addAmount;
    if (savedAmount > targetAmount) savedAmount = targetAmount;
  }

  let percent = Math.round((savedAmount / targetAmount) * 100);

  circularText.textContent = percent + "%";
  circularRing.style.background = `conic-gradient(#1e88e5 ${percent}%, #cbd5e1 0)`;
  goalFooter.innerHTML = `$${savedAmount.toLocaleString()} / $${targetAmount.toLocaleString()}<br />Goal: Save for Vacation`;
}

goalBtns[0].addEventListener("click", () => updateGoal(100));
goalBtns[1].addEventListener("click", () => updateGoal(500));
goalBtns[2].addEventListener("click", () => updateGoal(0));


// ==========================================
// 5. TASK CHECKLIST (Array Count & Progress Bar)
// ==========================================
const checkboxes = document.querySelectorAll(".checklist input[type='checkbox']");
const taskSummary = document.querySelector(".card-orange .card-footer");
const progressBar = document.querySelector(".progress-fill");
const taskBtns = document.querySelectorAll(".card-orange .btn");

function updateChecklist() {
  let total = checkboxes.length;
  let completed = 0;

  // Count checked items (similar to even/odd counting)
  checkboxes.forEach((box) => {
    if (box.checked) {
      completed++;
    }
  });

  let percent = Math.round((completed / total) * 100);
  taskSummary.textContent = `${completed} / ${total} Completed`;
  progressBar.style.width = percent + "%";
}

// Listen to individual checkbox clicks
checkboxes.forEach((box) => box.addEventListener("change", updateChecklist));

// "Mark as Done" button checks all tasks
taskBtns[0].addEventListener("click", () => {
  checkboxes.forEach((box) => (box.checked = true));
  updateChecklist();
});

// "Reset List" button unchecks all tasks
taskBtns[1].addEventListener("click", () => {
  checkboxes.forEach((box) => (box.checked = false));
  updateChecklist();
});

// Run once on page load to sync initial state
updateChecklist();


// ==========================================
// 6. FOCUS TIMER (Countdown with Start/Pause/Reset)
// ==========================================
let defaultSeconds = 14 * 60 + 53; // 14:53 in seconds
let remainingSeconds = defaultSeconds;
let timerInterval = null;

const timerDisplay = document.querySelector(".card-red .counter-value");
const timerBtns = document.querySelectorAll(".card-red .btn");

function formatTime(totalSec) {
  let mins = Math.floor(totalSec / 60);
  let secs = totalSec % 60;
  let minStr = mins < 10 ? "0" + mins : mins;
  let secStr = secs < 10 ? "0" + secs : secs;
  return `${minStr}:${secStr}`;
}

function startTimer() {
  if (timerInterval !== null) return; // avoid multiple intervals

  timerInterval = setInterval(() => {
    if (remainingSeconds > 0) {
      remainingSeconds--;
      timerDisplay.textContent = formatTime(remainingSeconds);
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      alert("Focus session completed!");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  pauseTimer();
  remainingSeconds = defaultSeconds;
  timerDisplay.textContent = formatTime(remainingSeconds);
}

timerBtns[0].addEventListener("click", startTimer);
timerBtns[1].addEventListener("click", pauseTimer);
timerBtns[2].addEventListener("click", resetTimer);