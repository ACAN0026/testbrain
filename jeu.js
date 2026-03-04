"use strict";

let startBtn = document.getElementById("startBtn");
let level = document.getElementById("level");
let nextBtn = document.getElementById("nextBtn");
let restartBtn = document.getElementById("restartBtn");

const Game = {
    level: 0,
    sequence: [],
    step: 0

}
function startGame() {
    document.getElementById("startBtn").classList.add("hidden");
    Game.level = 4;

    level.textContent = Game.level;
    Game.sequence = [];
    for (let i = 1; i <= Game.level; i++) {
        Game.sequence.push(i);
    }
    Game.sequence.sort(() => Math.random() - 0.5);

    const sequenceDiv = document.getElementById("sequence");
    sequenceDiv.replaceChildren();

    for (let number of Game.sequence) {
        const button = document.createElement("button");
        button.textContent = number;
        button.disabled = true;
        sequenceDiv.appendChild(button);
    }

    document.getElementById("game").classList.remove("hidden");
    setTimeout(hideSequence, Game.level * 1000);

}

function hideSequence() {
    const buttons = document.getElementById("sequence").children;
    for (let button of buttons) {
        button.textContent = "X";
        button.disabled = false;
        button.addEventListener("click", check);
    }
    Game.step = 1;
}

function check(event) {
    const cardElem = event.target;

    const cards = document.getElementById("sequence").children;

    const i = Array.from(cards).indexOf(cardElem);

    if (Game.sequence[i] === Game.step) {
        cardElem.classList.add("good");
        cardElem.disabled = true;
        if (Game.step < Game.level) {
            Game.step++;
        }
        else{
            levelCompleted();
        }
    }else{
        cardElem.classList.add("bad");
        gameOver();
    }
}

function levelCompleted() {
    const cards = document.getElementById("sequence").children;
    for (const c of cards) c.disabled = true;

    nextBtn.classList.remove("hidden");
}

function gameOver() {
    const cards = document.getElementById("sequence").children;

    for (let card of cards) {
        card.disabled = true;
    }
    restartBtn.classList.remove("hidden");
    alert("Game Over !");
}

function nextLevel(){
    nextBtn.classList.add("hidden");
    Game.level++;

    level.textContent = Game.level;

    initLevel();
}
function initLevel() {
    // afficher niveau
    level.textContent = Game.level;

    // refaire la séquence 1..level et mélanger
    Game.sequence = [];
    for (let i = 1; i <= Game.level; i++) {
        Game.sequence.push(i);
    }
    Game.sequence.sort(() => Math.random() - 0.5);

    // remplacer l’ancienne séquence
    const sequenceDiv = document.getElementById("sequence");
    sequenceDiv.replaceChildren();

    // recréer les boutons
    for (let number of Game.sequence) {
        const button = document.createElement("button");
        button.textContent = number;
        sequenceDiv.appendChild(button);
    }

    // afficher le jeu + cacher après délai
    document.getElementById("game").classList.remove("hidden");
    setTimeout(hideSequence, Game.level * 1000);
}
document.getElementById("startBtn").addEventListener("click", startGame);
nextBtn.addEventListener("click", nextLevel);
restartBtn.addEventListener("click", startGame);