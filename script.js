const timer = document.getElementById('timer');
const target = new Date(2027, 0, 1);
function tick() {
  const s = Math.floor((target - new Date()) / 1000);
  if (s <= 0) { timer.textContent = '2027 жыл келді! Бақытты болайық!'; return; }
  timer.textContent = `Жаңа жылға ${Math.floor(s / 86400)} күн ${Math.floor(s / 3600) % 24} сағат ${Math.floor(s / 60) % 60} минут ${s % 60} секунд қалды`;
  setTimeout(tick, 1000);
}
tick();

const button = document.getElementById('open');
const letter = document.getElementById('letter');
button.addEventListener('click', () => {
  letter.hidden = !letter.hidden;
  button.textContent = letter.hidden ? 'Хатты ашу' : 'Хатты жабу';
  if (!letter.hidden) letter.scrollIntoView({ behavior: 'smooth' });
});

const canvas = document.getElementById('gold');
const ctx = canvas.getContext('2d');
function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
resize();
addEventListener('resize', resize);
const dots = Array.from({ length: 70 }, () => ({
  x: Math.random(), y: Math.random(),
  r: Math.random() * 2.5 + 0.5, v: Math.random() * 0.0015 + 0.0005
}));
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(251,231,166,.7)';
  for (const d of dots) {
    d.y = (d.y + d.v) % 1;
    ctx.beginPath();
    ctx.arc(d.x * canvas.width, d.y * canvas.height, d.r, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(draw);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) draw();
