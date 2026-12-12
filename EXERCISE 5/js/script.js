// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------

function addItem() {
  // 1- Create a new task
  var taskContainer = document.getElementById("taskContainer");
  if (!taskContainer)
  {
    taskContainer = document.createElement("div");
    taskContainer.id = "taskContainer";
    const main = document.getElementsByClassName("row");
    main[0].appendChild(taskContainer);
  }

  const newTask = {description: "", priority: ""};
  const box = document.createElement("div");
  box.className = "item";

  //  2- Set the description from the text field
  const text = document.getElementById("description");
  const desc = document.createElement("p");
  newTask.description = text.value;
  desc.textContent = text.value;

  // 3- Set the priority from select field
  const select = document.getElementById("priority");
  const priority = document.createElement("p");
  newTask.priority = select.value;
  priority.textContent = select.value;

  // 4- Add the new object to the array
  box.appendChild(desc);
  box.appendChild(priority);
  const container = document.getElementsByClassName("row");

  if (select.value === "High")
  {
    tasks.unshift(newTask);
    taskContainer.prepend(box);
  }
  else
  {
    tasks.push(newTask);
    taskContainer.appendChild(box);
  }

  console.log(tasks);
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

let tasks = [];

// run the function addItem when you click on the button
let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);
