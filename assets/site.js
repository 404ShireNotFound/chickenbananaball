// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
}

// Countdown to the next January 1 at midnight
const cd = document.getElementById('countdown');
if (cd) {
  const now = new Date();
  let target = new Date(now.getFullYear(), 0, 1, 0, 0, 0);
  if (target <= now) target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
  const els = {
    days: cd.querySelector('[data-days]'),
    hours: cd.querySelector('[data-hours]'),
    mins: cd.querySelector('[data-mins]'),
    secs: cd.querySelector('[data-secs]'),
  };
  const pad = (n) => String(n).padStart(2, '0');
  const tick = () => {
    let diff = Math.max(0, target - new Date());
    const d = Math.floor(diff / 86400000); diff -= d * 86400000;
    const h = Math.floor(diff / 3600000); diff -= h * 3600000;
    const m = Math.floor(diff / 60000); diff -= m * 60000;
    const s = Math.floor(diff / 1000);
    els.days.textContent = d;
    els.hours.textContent = pad(h);
    els.mins.textContent = pad(m);
    els.secs.textContent = pad(s);
  };
  tick();
  setInterval(tick, 1000);
}

// Reveal-on-scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
