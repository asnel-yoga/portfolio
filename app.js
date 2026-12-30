const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menuButton.setAttribute('aria-label', expanded ? '打开菜单' : '关闭菜单');
  mobileNav.hidden = expanded;
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', '打开菜单');
  mobileNav.hidden = true;
}));

// Steer the tether with a gentle spring; contact adds a brief impulse to the same motion.
const balloonScene = document.querySelector('[data-balloon-scene]');
const balloonStage = balloonScene.querySelector('.balloon-stage');
const balloon = document.querySelector('.balloon-wrap');
const balloonImage = balloon.querySelector('img');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const motion = { x: 0, y: 0, vx: 0, vy: 0, angle: 0, angularVelocity: 0, squash: 0, impactX: 0, impactY: 0, impactAngle: 0 };
const drift = { x: 0, y: 0, angle: 0 };
let drag = null;
let previousPointer = null;
let previousPointInside = false;
let lastImpactAt = 0;
let animationFrame = 0;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function animateBalloon(timestamp) {
  const delta = Math.min(0.032, Math.max(0.001, (timestamp - (motion.lastFrame || timestamp)) / 1000));
  motion.lastFrame = timestamp;
  const reduced = prefersReducedMotion.matches;
  const spring = reduced ? 90 : 31;
  const damping = reduced ? 17 : 9.5;
  const rotationSpring = reduced ? 95 : 24;
  const rotationDamping = reduced ? 18 : 8.4;
  const impactBlend = 1 - Math.exp(-13 * delta);

  // Spread a collision over several frames; the balloon never jumps on contact.
  motion.vx += motion.impactX * impactBlend;
  motion.vy += motion.impactY * impactBlend;
  motion.angularVelocity += motion.impactAngle * impactBlend;
  motion.impactX *= 1 - impactBlend;
  motion.impactY *= 1 - impactBlend;
  motion.impactAngle *= 1 - impactBlend;

  motion.vx += (spring * (drift.x - motion.x) - damping * motion.vx) * delta;
  motion.vy += (spring * (drift.y - motion.y) - damping * motion.vy) * delta;
  motion.angularVelocity += (rotationSpring * (drift.angle - motion.angle) - rotationDamping * motion.angularVelocity) * delta;
  motion.vx = clamp(motion.vx, -330, 330);
  motion.vy = clamp(motion.vy, -140, 140);
  motion.angularVelocity = clamp(motion.angularVelocity, -42, 42);
  motion.x = clamp(motion.x + motion.vx * delta, -110, 110);
  motion.y = clamp(motion.y + motion.vy * delta, -25, 25);
  motion.angle = clamp(motion.angle + motion.angularVelocity * delta, -6, 6);
  motion.squash *= Math.exp(-(reduced ? 18 : 8) * delta);

  balloon.style.setProperty('--balloon-x', `${motion.x.toFixed(2)}px`);
  balloon.style.setProperty('--balloon-y', `${motion.y.toFixed(2)}px`);
  balloon.style.setProperty('--balloon-angle', `${motion.angle.toFixed(3)}deg`);
  balloon.style.setProperty('--balloon-sx', (1 - motion.squash).toFixed(4));
  balloon.style.setProperty('--balloon-sy', (1 + motion.squash * 0.5).toFixed(4));

  const settled = Math.abs(motion.x - drift.x) + Math.abs(motion.y - drift.y) + Math.abs(motion.vx) + Math.abs(motion.vy)
    + Math.abs(motion.angle - drift.angle) + Math.abs(motion.angularVelocity) + motion.squash
    + Math.abs(motion.impactX) + Math.abs(motion.impactY) + Math.abs(motion.impactAngle) < 0.08;
  if (settled) {
    animationFrame = 0;
    motion.lastFrame = 0;
    return;
  }
  animationFrame = requestAnimationFrame(animateBalloon);
}

function wakeBalloon() {
  if (!animationFrame) animationFrame = requestAnimationFrame(animateBalloon);
}

function steerBalloon(horizontal, vertical, width) {
  drift.x = horizontal * Math.min(width * 0.09, 88);
  drift.y = vertical * 9;
  drift.angle = horizontal * 3.4;
  wakeBalloon();
}

function bumpBalloon(point, direction, speed) {
  const power = clamp(0.28 + speed / 1400, 0.35, 1.08) * (prefersReducedMotion.matches ? 0.22 : 1);
  const velocityX = direction.x * 0.78 + point.x * 0.22;
  const velocityY = direction.y * 0.72 + point.y * 0.14;
  motion.impactX = clamp(motion.impactX + velocityX * power * 118, -155, 155);
  motion.impactY = clamp(motion.impactY + velocityY * power * 82 - power * 9, -115, 115);
  const torque = point.x * direction.y - (point.y + 0.24) * direction.x;
  motion.impactAngle = clamp(motion.impactAngle + torque * power * 31, -38, 38);
  motion.squash = Math.min(0.045, motion.squash + power * 0.025);
  wakeBalloon();
}

balloonStage.addEventListener('pointermove', event => {
  if (!event.isPrimary) return;
  if (!prefersReducedMotion.matches) {
    const stage = balloonStage.getBoundingClientRect();
    if (event.pointerType === 'touch') {
      if (drag?.id !== event.pointerId) return;
      const horizontal = clamp((event.clientX - drag.x) / (stage.width * 0.24), -1, 1);
      steerBalloon(horizontal, 0, stage.width);
      return;
    }
    const horizontal = clamp(((event.clientX - stage.left) / stage.width - 0.5) * 2, -1, 1);
    const vertical = clamp(((event.clientY - stage.top) / stage.height - 0.5) * 2, -1, 1);
    steerBalloon(horizontal, vertical, stage.width);
  }
  if (event.pointerType === 'touch') return;

  const rect = balloonImage.getBoundingClientRect();
  const normalized = {
    x: (event.clientX - (rect.left + rect.width * 0.5)) / (rect.width * 0.255),
    y: (event.clientY - (rect.top + rect.height * 0.5)) / (rect.height * 0.345),
  };
  const currentInside = normalized.x ** 2 + normalized.y ** 2 <= 1;
  const now = event.timeStamp;

  if (previousPointer) {
    const oldNormalized = {
      x: (previousPointer.x - (rect.left + rect.width * 0.5)) / (rect.width * 0.255),
      y: (previousPointer.y - (rect.top + rect.height * 0.5)) / (rect.height * 0.345),
    };
    const segment = { x: normalized.x - oldNormalized.x, y: normalized.y - oldNormalized.y };
    const segmentLength = segment.x ** 2 + segment.y ** 2;
    const nearestT = segmentLength ? clamp(-(oldNormalized.x * segment.x + oldNormalized.y * segment.y) / segmentLength, 0, 1) : 0;
    const closest = { x: oldNormalized.x + segment.x * nearestT, y: oldNormalized.y + segment.y * nearestT };
    const crossedBalloon = closest.x ** 2 + closest.y ** 2 <= 1;

    if (crossedBalloon && !previousPointInside && now - lastImpactAt > 220) {
      const normalLength = Math.hypot(closest.x, closest.y) || 1;
      const pointerDX = event.clientX - previousPointer.x;
      const pointerDY = event.clientY - previousPointer.y;
      const elapsed = Math.max(8, now - previousPointer.time);
      const distance = Math.hypot(pointerDX, pointerDY) || 1;
      const speed = distance / elapsed * 1000;
      bumpBalloon({ x: closest.x / normalLength, y: closest.y / normalLength }, { x: pointerDX / distance, y: pointerDY / distance }, speed);
      lastImpactAt = now;
    }
  } else if (currentInside) {
    const normalLength = Math.hypot(normalized.x, normalized.y) || 1;
    bumpBalloon({ x: normalized.x / normalLength, y: normalized.y / normalLength }, { x: normalized.x / normalLength, y: normalized.y / normalLength }, 170);
    lastImpactAt = now;
  }

  previousPointer = { x: event.clientX, y: event.clientY, time: now };
  previousPointInside = currentInside;
});

function releaseBalloon() {
  previousPointer = null;
  previousPointInside = false;
  if (drift.x || drift.y || drift.angle) steerBalloon(0, 0, 0);
}

balloonStage.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.pointerType !== 'touch' || prefersReducedMotion.matches) return;
  drag = { id: event.pointerId, x: event.clientX };
  balloonStage.setPointerCapture(event.pointerId);
});

function endDrag(event) {
  if (drag?.id !== event.pointerId) return;
  drag = null;
  releaseBalloon();
}

balloonStage.addEventListener('pointerup', endDrag);
balloonStage.addEventListener('pointercancel', endDrag);
balloonStage.addEventListener('lostpointercapture', endDrag);
balloonStage.addEventListener('pointerleave', event => {
  if (event.isPrimary && event.pointerType !== 'touch') releaseBalloon();
});
window.addEventListener('blur', releaseBalloon);
prefersReducedMotion.addEventListener('change', releaseBalloon);

// Trigger the cover and section entrances as they enter the viewport.
if (!prefersReducedMotion.matches) {
  document.documentElement.classList.add('has-motion');

  const hero = document.querySelector('.hero-centered');
  const revealHero = () => {
    hero.classList.add('is-visible');
  };
  if ('IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      revealHero();
      heroObserver.disconnect();
    }, { threshold: 0.12 });
    heroObserver.observe(hero);
  } else {
    revealHero();
  }

  const revealElements = document.querySelectorAll('.reveal-on-scroll, .project-card, .about-contact, .experience-block');
  revealElements.forEach((element, index) => {
    element.style.setProperty('--reveal-delay', `${(index % 4) * 70}ms`);
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add('is-visible'));
  }

  // Keep content available if a browser delays or skips an observer callback
  // after loading a page at an anchor such as #about.
  window.setTimeout(() => {
    revealElements.forEach(element => element.classList.add('is-visible'));
  }, 1200);
}

// Keep the navigation quiet while reading, then bring it back with the same soft easing as the page.
const siteHeader = document.querySelector('.site-header');
let scrollFrame = 0;
let lastScrollY = window.scrollY;
function updateScrollChrome() {
  scrollFrame = 0;
  const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const scrollY = window.scrollY;
  const progress = Math.min(1, Math.max(0, scrollY / scrollable));
  document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));
  siteHeader.classList.toggle('is-scrolled', scrollY > 24);
  const menuOpen = menuButton.getAttribute('aria-expanded') === 'true';
  if (scrollY < 80 || menuOpen) siteHeader.classList.remove('is-hidden');
  else if (scrollY - lastScrollY > 5) siteHeader.classList.add('is-hidden');
  else if (lastScrollY - scrollY > 5) siteHeader.classList.remove('is-hidden');
  lastScrollY = scrollY;
}
function queueScrollChrome() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollChrome);
}
window.addEventListener('scroll', queueScrollChrome, { passive: true });
window.addEventListener('resize', queueScrollChrome, { passive: true });
window.addEventListener('pageshow', queueScrollChrome);
updateScrollChrome();

// A restrained pointer sheen gives each project cover a responsive surface without adding weight.
if (!prefersReducedMotion.matches) {
  document.querySelectorAll('.project-visual').forEach((visual) => {
    visual.addEventListener('pointermove', (event) => {
      const rect = visual.getBoundingClientRect();
      visual.style.setProperty('--pointer-x', `${((event.clientX - rect.left) / rect.width) * 100}%`);
      visual.style.setProperty('--pointer-y', `${((event.clientY - rect.top) / rect.height) * 100}%`);
    }, { passive: true });
    visual.addEventListener('pointerleave', () => {
      visual.style.removeProperty('--pointer-x');
      visual.style.removeProperty('--pointer-y');
    }, { passive: true });
  });
}
