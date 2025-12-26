// Modern Stopwatch Logic
const display = {
  hours: document.querySelector('[data-part="hours"]'),
  minutes: document.querySelector('[data-part="minutes"]'),
  seconds: document.querySelector('[data-part="seconds"]'),
  milliseconds: document.querySelector('[data-part="milliseconds"]'),
};
const controls = document.querySelector('[data-controls]');
let startTime = null;
let elapsed = 0;
let timer = null;
let running = false;

function pad(num, size = 2) {
  return num.toString().padStart(size, '0');
}

function render(ms) {
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = Math.floor((ms % 1000) / 10);
  display.hours.textContent = pad(hours);
  display.minutes.textContent = pad(minutes);
  display.seconds.textContent = pad(seconds);
  display.milliseconds.textContent = pad(milliseconds);
}

function start() {
  if (running) return;
  running = true;
  startTime = Date.now() - elapsed;
  timer = setInterval(() => {
    elapsed = Date.now() - startTime;
    render(elapsed);
  }, 10);
}

function stop() {
  if (!running) return;
  running = false;
  clearInterval(timer);
}

function reset() {
  stop();
  elapsed = 0;
  render(elapsed);
}

controls.addEventListener('click', (e) => {
  if (!e.target.matches('button')) return;
  const action = e.target.dataset.action;
  if (action === 'start') {
    if (running) {
      stop();
      e.target.textContent = 'Start';
      e.target.classList.add('primary');
      e.target.classList.remove('ghost');
    } else {
      start();
      e.target.textContent = 'Stop';
      e.target.classList.remove('primary');
      e.target.classList.add('ghost');
    }
  } else if (action === 'reset') {
    reset();
    const startBtn = controls.querySelector('[data-action="start"]');
    startBtn.textContent = 'Start';
    startBtn.classList.add('primary');
    startBtn.classList.remove('ghost');
  }
});

// Keyboard support: Space to start/stop, R to reset
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    const startBtn = controls.querySelector('[data-action="start"]');
    startBtn.click();
    e.preventDefault();
  } else if (e.key.toLowerCase() === 'r') {
    const resetBtn = controls.querySelector('[data-action="reset"]');
    resetBtn.click();
    e.preventDefault();
  }
});

render(0);
