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

// A small spring-and-damper model makes the tethered balloon react to pointer impacts.
const balloonScene = document.querySelector('[data-balloon-scene]');
const balloon = document.querySelector('.balloon-wrap');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const motion = { x: 0, y: 0, vx: 0, vy: 0, angle: 0, angularVelocity: 0, squash: 0, impactX: 0, impactY: 0, impactAngle: 0 };
let previousPointer = null;
let previousPointInside = false;
let lastImpactAt = 0;
let animationFrame = 0;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function animateBalloon(timestamp) {
  const delta = Math.min(0.032, Math.max(0.001, (timestamp - (motion.lastFrame || timestamp)) / 1000));
  motion.lastFrame = timestamp;
  const reduced = prefersReducedMotion.matches;
  const spring = reduced ? 90 : 19;
  const damping = reduced ? 17 : 6.7;
  const rotationSpring = reduced ? 95 : 14;
  const rotationDamping = reduced ? 18 : 6.5;
  const impactBlend = 1 - Math.exp(-13 * delta);

  // Spread a collision over several frames; the balloon never jumps on contact.
  motion.vx += motion.impactX * impactBlend;
  motion.vy += motion.impactY * impactBlend;
  motion.angularVelocity += motion.impactAngle * impactBlend;
  motion.impactX *= 1 - impactBlend;
  motion.impactY *= 1 - impactBlend;
  motion.impactAngle *= 1 - impactBlend;

  motion.vx += (-spring * motion.x - damping * motion.vx) * delta;
  motion.vy += (-spring * motion.y - damping * motion.vy) * delta;
  motion.angularVelocity += (-rotationSpring * motion.angle - rotationDamping * motion.angularVelocity) * delta;
  motion.vx = clamp(motion.vx, -185, 185);
  motion.vy = clamp(motion.vy, -140, 140);
  motion.angularVelocity = clamp(motion.angularVelocity, -42, 42);
  motion.x = clamp(motion.x + motion.vx * delta, -34, 34);
  motion.y = clamp(motion.y + motion.vy * delta, -25, 25);
  motion.angle = clamp(motion.angle + motion.angularVelocity * delta, -4.8, 4.8);
  motion.squash *= Math.exp(-(reduced ? 18 : 8) * delta);

  balloon.style.setProperty('--balloon-x', `${motion.x.toFixed(2)}px`);
  balloon.style.setProperty('--balloon-y', `${motion.y.toFixed(2)}px`);
  balloon.style.setProperty('--balloon-angle', `${motion.angle.toFixed(3)}deg`);
  balloon.style.setProperty('--balloon-sx', (1 - motion.squash).toFixed(4));
  balloon.style.setProperty('--balloon-sy', (1 + motion.squash * 0.5).toFixed(4));

  const settled = Math.abs(motion.x) + Math.abs(motion.y) + Math.abs(motion.vx) + Math.abs(motion.vy)
    + Math.abs(motion.angle) + Math.abs(motion.angularVelocity) + motion.squash
    + Math.abs(motion.impactX) + Math.abs(motion.impactY) + Math.abs(motion.impactAngle) < 0.08;
  if (settled) {
    motion.x = motion.y = motion.vx = motion.vy = motion.angle = motion.angularVelocity = motion.squash = 0;
    motion.impactX = motion.impactY = motion.impactAngle = 0;
    balloon.style.setProperty('--balloon-x', '0px');
    balloon.style.setProperty('--balloon-y', '0px');
    balloon.style.setProperty('--balloon-angle', '0deg');
    balloon.style.setProperty('--balloon-sx', '1');
    balloon.style.setProperty('--balloon-sy', '1');
    animationFrame = 0;
    return;
  }
  animationFrame = requestAnimationFrame(animateBalloon);
}

function wakeBalloon() {
  if (!animationFrame) animationFrame = requestAnimationFrame(animateBalloon);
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

balloonScene.addEventListener('pointermove', event => {
  const rect = balloon.getBoundingClientRect();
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

balloonScene.addEventListener('pointerleave', () => {
  previousPointer = null;
  previousPointInside = false;
});

// Reveal the hero headline one character at a time while keeping one readable label.
if (!prefersReducedMotion.matches) {
  const headline = document.querySelector('[data-letter-reveal]');
  const fullText = headline.textContent.trim();
  const fragment = document.createDocumentFragment();
  let characterIndex = 0;

  for (const part of fullText.split(/(\s+)/)) {
    if (/^\s+$/.test(part)) {
      fragment.append(document.createTextNode(part));
      continue;
    }
    if (!part) continue;
    const word = document.createElement('span');
    word.className = 'reveal-word';
    word.setAttribute('aria-hidden', 'true');
    for (const character of Array.from(part)) {
      const letter = document.createElement('span');
      letter.className = 'reveal-char';
      letter.style.setProperty('--char-index', characterIndex++);
      letter.textContent = character;
      word.append(letter);
    }
    fragment.append(word);
  }

  headline.setAttribute('aria-label', fullText);
  headline.replaceChildren(fragment);
  document.documentElement.classList.add('has-motion');

  const hero = document.querySelector('.hero-centered');
  const revealHero = () => {
    hero.classList.add('is-visible');
    headline.classList.add('is-visible');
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

  const sectionHeadings = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    sectionHeadings.forEach(element => observer.observe(element));
  } else {
    sectionHeadings.forEach(element => element.classList.add('is-visible'));
  }
}
