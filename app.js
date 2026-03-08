"use strict";

let timer;
let isRunning = false;
let hundredthsOfSecond = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

function startChronometer() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(updateTime, 10);
    document.getElementById("start").disabled = true;
    document.getElementById("stop").disabled = false;
  }
}

document.getElementById("stop").disabled = true;
function stopChronometer() {
  if (isRunning) {
    isRunning = false;
    clearInterval(timer);
    document.getElementById("start").disabled = false;
    document.getElementById("stop").disabled = true;
  }
}

function resetChronometer() {
  stopChronometer();
  hundredthsOfSecond = 0;
  seconds = 0;
  minutes = 0;
  hours = 0;
  updateDisplay();
}

function updateTime() {
  hundredthsOfSecond++;
  if (hundredthsOfSecond === 100) {
    hundredthsOfSecond = 0;
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
    }
  }
  updateDisplay();
}

function updateDisplay() {
  const timeString = `${hours}:${(minutes < 10 ? "0" : "") + minutes}:${
    (seconds < 10 ? "0" : "") + seconds
  }.${(hundredthsOfSecond < 10 ? "0" : "") + hundredthsOfSecond}`;
  document.getElementById("display").textContent = timeString;
}

document.getElementById("start").addEventListener("click", startChronometer);
document.getElementById("stop").addEventListener("click", stopChronometer);
document.getElementById("reset").addEventListener("click", resetChronometer);
//------------------------------------------------------------------------------------------------------------------------------------------------------------

// function time(){
//     const clockElement = document.querySelector(".clock");
//     const now = new Date();

//     const h = now.getHours();
//     const m  = now.getMinutes();
//     const s = now.getSeconds();
    
//     const time =`${h}:${m}:${s}`;
//     clockElement.textContent = time;

//     console.log(`${h}:${m}:${s}`);
//     console.log(now)
// }

// setInterval(time, 1000)

function updateClock(){
    let now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours.toString().padStart(2,'0');
    minutes = minutes.toString().padStart(2,'0');
    seconds = seconds.toString().padStart(2,'0');

    let time = hours + ":" + minutes + ":" + seconds;

    document.getElementById("clock").innerText = time;
}

setInterval(updateClock,1000);

updateClock();











