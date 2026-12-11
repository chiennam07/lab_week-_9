let container1 = document.getElementById("container1");
let container2 = document.getElementById("container2");
let container3 = document.getElementById("container3");

//  1- Move the item 3 to the second container
container2.append(container1.lastElementChild);

//  2- Remove item 4
container2.removeChild(container2.childNodes[1]);


// 3- Create a new item 10 and add it to container 3
const ten = document.createElement("div");
ten.className = "item";
ten.textContent = "10";
container3.appendChild(ten);

//  4- Set all items located in a blue container to red
const red = document.getElementsByClassName("containerBlue");
for (let i = 0; i < red.length; i++) red[i].style.backgroundColor = "red";