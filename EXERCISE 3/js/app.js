const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {

  const container = document.getElementsByClassName("container");
  const color = randomColor();
  const dark = ["red", "blue", "green", "purple", "black", "gray"];
  const textColor = dark.includes(color) ? "white" : "black";
  const newCard = document.createElement("div");
  const newP = document.createElement("p");
  const newFtr = document.createElement("div");
  const newBtn = document.createElement("button");

  newCard.className = "card";
  newCard.style.backgroundColor = color;
  newP.textContent = color;
  newP.style.color = textColor;
  newFtr.className = "footer";

  newBtn.textContent = "remove";
  newBtn.style.backgroundColor = textColor;
  newBtn.style.color = (textColor == "white") ? "black" : "white";
  newBtn.addEventListener("click", ()=> newCard.remove());
  
  newCard.appendChild(newP);
  newCard.appendChild(newFtr);
  newFtr.appendChild(newBtn);

  container[0].appendChild(newCard);
}

//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);