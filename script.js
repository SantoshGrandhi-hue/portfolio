// ============ Scroll progress + nav shadow ============
const progressBar = document.getElementById('scrollProgress');
const nav = document.getElementById('nav');

function onScroll(){
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
  nav.classList.toggle('scrolled', scrollTop > 10);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ============ Mobile nav toggle ============
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');
navToggle.addEventListener('click', () => {
  navMobile.classList.toggle('open');
});
navMobile.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navMobile.classList.remove('open'));
});

// ============ Terminal typewriter ============
const termOutput = document.getElementById('termOutput');
const fullText = "Pavan Sri Santosh Grandhi";
let idx = 0;
let typed = false;

function typeWriter(){
  if (typed) return;
  typed = true;
  const caret = document.createElement('span');
  caret.className = 'caret';

  function step(){
    if (idx <= fullText.length){
      termOutput.textContent = fullText.slice(0, idx);
      termOutput.appendChild(caret);
      idx++;
      setTimeout(step, 55);
    }
  }
  step();
}

// trigger typewriter once terminal is in view (also fires immediately since it's in hero)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduceMotion){
  termOutput.textContent = fullText;
} else {
  window.addEventListener('load', () => setTimeout(typeWriter, 400));
}

// ============ Count-up stats on scroll into view ============
const statNums = document.querySelectorAll('.stat-num');
let statsAnimated = false;

function animateStats(){
  if (statsAnimated) return;
  statsAnimated = true;
  statNums.forEach(el => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 900;
    const startTime = performance.now();

    function tick(now){
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    if (reduceMotion){ el.textContent = target; }
    else requestAnimationFrame(tick);
  });
}

const statsSection = document.querySelector('.stats');
if (statsSection){
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) animateStats();
    });
  }, { threshold: 0.4 });
  io.observe(statsSection);
}

// ============ Smooth active nav link on scroll (optional subtle enhancement) ============
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a, .nav-mobile a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}` ? 'var(--text)' : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(sec => sectionObserver.observe(sec));