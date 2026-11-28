var choices=document.querySelector(".choices");
var choices2=document.querySelector(".choices2");
var move=document.querySelector("#move");
var back=document.querySelector("#back");

var selected=null;
var selectedBack=null;

choices.addEventListener("click", function(e) {
    console.log(e.target);
    if (e.target.parentElement !== choices) return;

    if (selected) {
        selected.style.background = "#e8eced";
        selected.style.color = "black";
    }

    selected = e.target;
    selected.style.background = "#016ffb";
    selected.style.color = "white";

});

choices2.addEventListener("click", function(e) {

    if (e.target.parentElement !== choices2) return;

    if (selectedBack) {
        selectedBack.style.background = "#e8eced";
        selectedBack.style.color = "black";
    }

    selectedBack = e.target;
    selectedBack.style.background = "#016ffb";
    selectedBack.style.color = "white";

});

 move.addEventListener("click",function(){
    if (selected !== null) {
        choices2.appendChild(selected);
        selected.style.background = "#e8eced";
        selected.style.color = "black";
        selected = null;
    };
    
 })



 back.addEventListener("click", function() {
    if (selectedBack === null) return;
    choices.appendChild(selectedBack);
    selectedBack.style.background = "#e8eced";
    selectedBack.style.color = "black";
    selectedBack = null;

});