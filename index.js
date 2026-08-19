"use strict";
//console.log("det virker");

let computerensValg;
let brugerensValg;

const player1 = document.querySelector("#player1");
const player2 = document.querySelector("#player2");
const draw = document.querySelector("#draw");
const win = document.querySelector("#win");
const lose = document.querySelector("#lose");

const rockBtn = document.querySelector(".rock");
const paperBtn = document.querySelector(".paper");
const scissorsBtn = document.querySelector(".scissors");



rockBtn.addEventListener("click", rockClicked);
function rockClicked() {
  //console.log("rock clicked");
  brugerensValg = "rock";
  traefferValg()
}

paperBtn.addEventListener("click", paperClicked);
function paperClicked() {
  //console.log("paper clicked");
  brugerensValg = "paper";
  traefferValg()
}

scissorsBtn.addEventListener("click", scissorsClicked);
function scissorsClicked() {
  //console.log("scissors clicked");
  brugerensValg = "scissors";
  traefferValg()
}




function traefferValg() {
//console.log("brugerensValg er", brugerensValg);
nulstilSpil();
lavComputerensValg();
nedTaelling();
}


function nulstilSpil() {
  draw.classList.add("hidden");
  win.classList.add("hidden");
  lose.classList.add("hidden");
}


function lavComputerensValg() {
  const valg = ["rock", "paper", "scissors"];
  const tilfældigtTal = Math.floor(Math.random() * valg.length);
  computerensValg = valg[tilfældigtTal];
}


function nedTaelling() {
player1.classList.add("shake");
player2.classList.add("shake");
player1.addEventListener("animationend", visValg);
}


function visValg() {
  player1.classList.remove("shake", "rock", "paper", "scissors");
  player1.classList.add(brugerensValg);
  player2.classList.remove("shake", "rock", "paper", "scissors");
  player2.classList.add(computerensValg);
afgoerResultat();
}







function afgoerResultat() {
console.log("brugerensValg er", brugerensValg);
console.log("computerensValg er", computerensValg);
if (brugerensValg === computerensValg) {
  console.log("Det er uafgjort");
  draw.classList.remove("hidden");
} else if (
  (brugerensValg === "scissors" && computerensValg === "paper") ||
  (brugerensValg === "rock" && computerensValg === "scissors") ||
  (brugerensValg === "paper" && computerensValg === "rock")
) {
  console.log("Du vinder");
  win.classList.remove("hidden");
} else {
  console.log("Du taber");
  lose.classList.remove("hidden");
}

}