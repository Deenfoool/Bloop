import { drawFish } from './fish.js?v=0.5.3';

const $ = id => document.getElementById(id);
const canvas = $('aquarium');
const ctx = canvas.getContext('2d');
const storageKey = 'bloop-v1';
const clock = new Intl.DateTimeFormat('ru-RU', {
  hour: '2-digit', minute: '2-digit', second: '2-digit'
});

let cfg = {
  version: 1,
  fish: { name: 'Bloop', color: '#7ef5c2', speed: 1 },
  environment: { light: true, bubbles: true, plants: true },
  display: { width: 480, height: 320, mirror: false }
};
let pet = { born: Date.now(), satiety: 85, updated: Date.now() };

async function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.cfg?.version === 1 && saved.pet) {
      cfg = saved.cfg;
      pet = saved.pet;
      return;
    }
  } catch { /* Storage may be unavailable in private browsing. */ }
  try {
    const remote = await fetch('./data/aquarium.json');
    if (remote.ok) {
      const config = await remote.json();
      if (config.version === 1) cfg = config;
    }
  } catch { /* The built-in configuration works offline. */ }
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ cfg, pet }));
  } catch { /* Continue the simulation without persistence. */ }
}

function updateStats() {
  const now = Date.now();
  pet.satiety = Math.max(0, pet.satiety - (now - pet.updated) / 3600000 * 3);
  pet.updated = now;
  const hunger = Math.round(pet.satiety) + '%';
  const mood = pet.satiety > 65 ? 'Доволен' : pet.satiety > 25 ? 'Голоден' : 'Очень голоден';
  const age = Math.floor((now - pet.born) / 86400000) + ' дн.';
  if ($('hunger').textContent !== hunger) $('hunger').textContent = hunger;
  if ($('mood').textContent !== mood) $('mood').textContent = mood;
  if ($('age').textContent !== age) $('age').textContent = age;
  $('bar').value = pet.satiety;
  $('clock').textContent = clock.format(now);
}

function updateDisplay() {
  $('mode').textContent = cfg.display.mirror ? 'REFLECTOR VIEW' : 'NORMAL VIEW';
  $('light').setAttribute('aria-pressed', cfg.environment.light);
  $('mirror').setAttribute('aria-pressed', cfg.display.mirror);
}

await load();
const { fish, environment, display } = cfg;
const food = [];
const bubbles = Array.from({ length: 18 }, () => ({
  x: Math.random() * 480, y: Math.random() * 320, s: 8 + Math.random() * 16
}));
const sway = new Float64Array(6);
const velocity = [38, 0, 0];
let x = 240, y = 150, z = 0, dir = 1;
let phase = 0, swim = 0, last = 0, flash = 0;

$('feed').onclick = () => {
  if (food.length > 25) return;
  for (let i = 0; i < 5; i++) {
    food.push({ x: 100 + Math.random() * 280, y: 12 + Math.random() * 15 });
  }
};
$('light').onclick = () => {
  environment.light = !environment.light;
  updateDisplay();
  save();
};
$('mirror').onclick = () => {
  display.mirror = !display.mirror;
  updateDisplay();
  save();
};
$('full').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.querySelector('.tank').requestFullscreen();
  } catch { /* Fullscreen is optional. */ }
};
$('color').value = fish.color;
$('speed').value = fish.speed;
$('color').oninput = e => { fish.color = e.target.value; };
$('speed').oninput = e => { fish.speed = Number(e.target.value); };
$('color').onchange = $('speed').onchange = save;
for (const key of ['bubbles', 'plants']) {
  $(key).checked = environment[key];
  $(key).onchange = e => {
    environment[key] = e.target.checked;
    save();
  };
}
$('export').onclick = () => {
  const blob = new Blob([JSON.stringify(cfg, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'aquarium.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};

function advance(dt) {
  phase += dt;
  flash = Math.max(0, flash - dt);
  for (const f of food) f.y = Math.min(292, f.y + dt * 23);
  swim += dt * fish.speed * .32;
  let tx, ty, tz;
  if (food.length) {
    tx = food[0].x;
    ty = food[0].y;
    tz = 0;
  } else {
    tx = 240 + 150 * Math.sin(swim);
    ty = 150 + 65 * Math.sin(swim * 1.7);
    tz = 70 * Math.cos(swim * .83);
  }

  const dx = tx - x, dy = ty - y, dz = tz - z;
  const d = Math.max(1, Math.hypot(dx, dy, dz));
  if (food.length && d < 12) {
    food.shift();
    pet.satiety = Math.min(100, pet.satiety + 4);
    flash = .7;
    updateStats();
    save();
  }
  const v = Math.min(fish.speed * 38 * (food.length ? 1.6 : 1.35), d * 2);
  const smooth = Math.min(1, dt * 4);
  velocity[0] += (dx / d * v - velocity[0]) * smooth;
  velocity[1] += (dy / d * v - velocity[1]) * smooth;
  velocity[2] += (dz / d * v - velocity[2]) * smooth;
  const [vx, vy, vz] = velocity;
  x = Math.max(75, Math.min(405, x + vx * dt));
  y = Math.max(45, Math.min(270, y + vy * dt));
  z = Math.max(-75, Math.min(75, z + vz * dt));
  if (Math.abs(vx) > 1) dir = Math.sign(vx);
}

function drawHabitat(dt) {
  if (environment.bubbles) {
    ctx.font = '10px monospace';
    ctx.fillStyle = '#285f50';
    for (const b of bubbles) {
      b.y -= b.s * dt;
      if (b.y < 0) b.y = 320;
      ctx.fillText('o', b.x, b.y);
    }
  }
  if (environment.plants) {
    ctx.font = '13px monospace';
    ctx.fillStyle = '#367b59';
    for (let j = 0; j < sway.length; j++) sway[j] = Math.sin(phase * 1.6 + j) * 5;
    for (let i = 0; i < 9; i++) {
      for (let j = 0; j < 3 + i % 4; j++) {
        ctx.fillText(j % 2 ? '/' : '\\', 15 + i * 55 + sway[j], 310 - j * 12);
      }
    }
  }
  ctx.font = '15px monospace';
  ctx.fillStyle = '#24493b';
  ctx.fillText('..__..___..____..___..____..___..____..___..____..', 0, 318);
  if (food.length) {
    ctx.font = '14px monospace';
    ctx.fillStyle = '#e5bf74';
    for (const f of food) ctx.fillText('*', f.x, f.y);
  }
}

function draw(now) {
  const dt = Math.min(.05, (now - (last || now)) / 1000);
  last = now;
  advance(dt);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, 480, 320);
  if (display.mirror) ctx.setTransform(-1, 0, 0, 1, 480, 0);
  ctx.globalAlpha = environment.light ? 1 : .25;
  drawHabitat(dt);
  drawFish(ctx, x, y, dir, phase, fish.color, food.length > 0, z, velocity);
  if (flash > 0) {
    ctx.textAlign = 'center';
    ctx.font = '15px monospace';
    ctx.fillStyle = '#e5bf74';
    ctx.fillText('+', x, y - 24);
    ctx.textAlign = 'left';
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(draw);
}

updateDisplay();
updateStats();
save();
// Satiety is derived from its timestamp. The clock never needs to write storage.
setInterval(() => {
  if (!document.hidden) updateStats();
}, 1000);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) save();
  else updateStats();
});
requestAnimationFrame(draw);
