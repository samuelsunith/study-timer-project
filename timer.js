const WORK_TIME_SECONDS= 1500;
const BREAK_TIME_SECONDS = 300; 
const alarm = document.getElementById('alarm-sound');
const body = document.body;


let timeLeft = WORK_TIME_SECONDS;
let timerId = null;
let isWorkTime = true;

function updateDisplay() {
  let convertToMinutes = Math.floor(timeLeft/60);
  let getSeconds = timeLeft % 60;

  let displayMinutes = String(convertToMinutes).padStart(2, "0");
  let displaySeconds = String(getSeconds).padStart(2, "0");

  /*document.querySelector('.timer-display').innerHTML = `
    <span>${displayMinutes}</span>
    <span>:</span>
    <span>${displaySeconds}</span>
  `; */

  document.querySelector('#minutes').textContent = 
    displayMinutes;
  document.querySelector('#seconds').textContent = 
    displaySeconds;

  const mode = document.querySelector('#mode');
  if(isWorkTime === true) {
    mode.textContent = 'Work Mode';
  } else {
    mode.textContent = 'Break Mode'
  }

  if(isWorkTime) {
    body.classList.add('work-mode');
    body.classList.remove('break-mode');
  } else {
    body.classList.add('break-mode');
    body.classList.remove('work-mode');
  }
}

if(timeLeft === 0) {
  body.classList.add('break-mode');
}

function startTimer() {
  if(timerId !== null) {
    clearInterval(timerId);
  }

  document.querySelector('#start-btn').disabled = true;
  document.querySelector('#pause-btn').disabled = false;

  function tick() {
      timeLeft --;
      updateDisplay();
      if(timeLeft === 0) {
        clearInterval(timerId);
        timerId = null;
        alarm.play();

        setTimeout(()=>{
          alert("Time's Up");
          alarm.pause();
          alarm.currentTime = 0;
        }, 100);

        document.querySelector('#start-btn').disabled = false;
        document.querySelector('#pause-btn').disabled = true;

        if(isWorkTime === true) {
          isWorkTime = false;
          timeLeft = 300;

        } else {
          isWorkTime = true;
          timeLeft = 1500;
        }

        updateDisplay();
      }
    }

  tick();

  timerId = setInterval(function() {
    tick();
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerId);
  timerId = null;

  document.querySelector('#start-btn').disabled = false;
  document.querySelector('#pause-btn').disabled = true;
}

function resetTimer() {
  clearInterval(timerId);
  timerId = null;

  alarm.pause();
  alarm.currentTime = 0;

  if(isWorkTime === true) {
    timeLeft = WORK_TIME_SECONDS;
  } else {
    timeLeft = BREAK_TIME_SECONDS;
  }

  body.classList.remove('work-mode');
  body.classList.remove('break-mode');

  document.querySelector('#start-btn').disabled = false;
  document.querySelector('#pause-btn').disabled = true;

  updateDisplay();
}
updateDisplay();