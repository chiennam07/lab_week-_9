// SECRET CODE  ---------------------------------------------------------
const SECRET_CODE = 2359;

// DOMS ELEMENTS  ---------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
checkButton.addEventListener("click", handleCheck);

const tryAgainButton = document.getElementById("tryAgainButton");
tryAgainButton.addEventListener("click", showGame);

const passwordInput = document.getElementById("passwordInput");
passwordInput.addEventListener("keypress", handleEnterPassword);

const instructionLabel = document.getElementById("instructionLabel");

var attempts = 3;

// Hide a given element
function hide(element) {
  element.style.display = "none";
}

// Show a given element
function show(element) {
  element.style.display = "block";
}

function showGame() {
  hide(wonView);
  hide(lostView);
  show(passwordView);
}

function showWin() {
  hide(passwordView);
  show(wonView);
}

function showLost() {
  hide(passwordView);
  show(lostView);
  attempts = 3;
  instructionLabel.textContent = "Enter your code (You can try 3 times only !)";
}

function handleEnterPassword(event) {
  if (event.key === "enter") handleCheck();
}

function handleCheck() {
  if (passwordInput.value != SECRET_CODE) attempts--;
  else {showWin(); return;}
  if (attempts > 1) instructionLabel.textContent = "Enter your code (You can try " + attempts + " times only !)";
  if (attempts === 1) instructionLabel.textContent = "Enter your code (You can try more one time only!!!)";
  if (attempts === 0) showLost();
}

// MAIN   ---------------------------------------------------------