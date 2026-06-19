// Navigation scroll effect
const navbar = document.getElementById('navbar');
const badge = document.getElementById('scroll-badge');
const wrapper = document.getElementById('scroll-wrapper');

wrapper.addEventListener('scroll', () => {
  if (wrapper.scrollTop > 40) {
    navbar.classList.add('scrolled');
    badge.textContent = 'Scrolled nav';
  } else {
    navbar.classList.remove('scrolled');
    badge.textContent = 'Default nav';
  }
});

// Section switching
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.getElementById('section-' + id).classList.add('active');
  document.getElementById('link-' + id).classList.add('active');
  wrapper.scrollTop = 0;
}

// Stopwatch state
let running = false;
let startTime = 0;
let elapsed = 0;
let rafId = null;
let laps = [];
let lastLapTotal = 0;

// Format milliseconds
function fmt(ms) {
  const totalSec = Math.floor(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  const milli = Math.floor(ms % 1000);
  return {
    main: String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'),
    ms: '.' + String(milli).padStart(3, '0')
  };
}

// Animation loop
function tick() {
  elapsed = performance.now() - startTime;
  const f = fmt(elapsed);
  document.getElementById('sw-display').textContent = f.main;
  document.getElementById('sw-ms').textContent = f.ms;
  rafId = requestAnimationFrame(tick);
}

// Start / Pause toggle
function startStop() {
  const btnStart = document.getElementById('btn-start');
  const btnLap = document.getElementById('btn-lap');
  const btnIcon = document.getElementById('btn-icon');
  const btnLabel = document.getElementById('btn-label');
  const display = document.getElementById('sw-display');

  if (!running) {
    startTime = performance.now() - elapsed;
    running = true;
    rafId = requestAnimationFrame(tick);

    display.classList.add('running');
    btnLabel.textContent = 'Pause';
    btnIcon.className = 'ti ti-player-pause';
    btnStart.className = 'sw-btn stop';
    btnLap.disabled = false;
  } else {
    cancelAnimationFrame(rafId);
    running = false;

    display.classList.remove('running');
    btnLabel.textContent = 'Resume';
    btnIcon.className = 'ti ti-player-play';
    btnStart.className = 'sw-btn primary';
  }
}

// Reset
function resetTimer() {
  cancelAnimationFrame(rafId);
  running = false;
  elapsed = 0;

  document.getElementById('sw-display').textContent = '00:00';
  document.getElementById('sw-ms').textContent = '.000';
  document.getElementById('sw-display').classList.remove('running');
  document.getElementById('btn-label').textContent = 'Start';
  document.getElementById('btn-icon').className = 'ti ti-player-play';
  document.getElementById('btn-start').className = 'sw-btn primary';
  document.getElementById('btn-lap').disabled = true;
}

// Record a lap
function recordLap() {
  if (!running) return;
  const split = elapsed - lastLapTotal;
  lastLapTotal = elapsed;
  laps.unshift({ total: elapsed, split });
  renderLaps();
}

// Clear all laps
function clearLaps() {
  laps = [];
  lastLapTotal = 0;
  renderLaps();
}

// Render lap list
function renderLaps() {
  const list = document.getElementById('lap-list');
  const countEl = document.getElementById('lap-count');

  countEl.textContent = laps.length + ' lap' + (laps.length !== 1 ? 's' : '') + ' recorded';

  if (laps.length === 0) {
    list.innerHTML = '<li class="lap-empty">No laps yet — start the stopwatch and tap Lap</li>';
    return;
  }

  list.innerHTML = laps.map((l, i) => {
    const n = laps.length - i;
    const ft = fmt(l.total);
    const fs = fmt(l.split);
    return `
      <li class="lap-item">
        <span class="lap-num">Lap ${n}</span>
        <span class="lap-time">${ft.main}${ft.ms}</span>
        <span class="lap-split">+${fs.main}${fs.ms}</span>
      </li>`;
  }).join('');
}
