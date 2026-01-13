var milliseconds = 0;
var seconds = 0;
var minutes = 0;
var interval = null;
var running = false;

function start() {
  if (!running) {
    interval = setInterval(updateTime, 10);
    running = true;
  }
}

function pause() {
  clearInterval(interval);
  running = false;
}

function reset() {
  clearInterval(interval);
  running = false;
  milliseconds = 0;
  seconds = 0;
  minutes = 0;
  updateDisplay();
}

function updateTime() {
  milliseconds += 10;

  if (milliseconds === 1000) {
    milliseconds = 0;
    seconds++;
  }

  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }

  updateDisplay();
}

function updateDisplay() {
  var m = minutes < 10 ? "0" + minutes : minutes;
  var s = seconds < 10 ? "0" + seconds : seconds;
  var ms = milliseconds.toString().padStart(3, "0");

  document.getElementById("display").innerText =
    m + " : " + s + " : " + ms;
}

function toggleMode() {
  document.body.classList.toggle("dark-mode");
  document.body.classList.toggle("light-mode");
}
