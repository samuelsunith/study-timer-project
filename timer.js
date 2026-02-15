let timeLeft = 1500;
let timerId = null;

function updateDisplay() {
  let convertToMinutes = timeLeft/60;
}

function startTimer() {
  if(timerId !== null) {
    clearInterval(timerId);
  }

  timerId = setInterval(function() {
    timeLeft --;
    updateDisplay();
    if(timeLeft === 0) {
      return;
    }
  }, 1000);
}