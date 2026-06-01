let heading = document.getElementById("title");
console.log(heading);
let paragraph = document.getElementsByClassName("desc");
console.log(paragraph[0]);
let head = document.querySelector("#title");
let para = document.querySelector(".desc");
heading.textContent = "DOM is Powerful";
paragraph.innerHTML = "<b> this is updated text </b>";
heading.style.color = "blue";
heading.style.backgroundColor = "yellow";
heading.style.fontSize = "40px";
let newP = document.createElement("p");
newP.textContent = "This is a new paragraph.";
document.body.appendChild(newP);
newP.remove();
let button = document.querySelector("#btn");
console.log(button);
button.textContent = "submit";
let newdiv =document.createElement("div");
newdiv.textContent = "I am a new div";
document.body.appendChild(newdiv);
document.body.style.backgroundColor = "lightgray";
button.addEventListener("click", function(){
    alert("Button Was Clicked!");
});
button.addEventListener("keypress", function(){
heading.textContent = "Did you come!";
});
let inpu = document.querySelector("#inputname");
let output = document.querySelector("#output");
inpu.addEventListener("input", function(){
    output.textContent = inpu.value;
});


