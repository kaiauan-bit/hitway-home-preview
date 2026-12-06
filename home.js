const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const scrollBehavior = () => reduceMotion.matches ? 'instant' : 'smooth';

const heroTrack = document.querySelector('.hero-track');
const dots = [...document.querySelectorAll('.hero-dots button')];
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    heroTrack.scrollTo({left: index * heroTrack.clientWidth, behavior: scrollBehavior()});
  });
});
heroTrack.addEventListener('scroll', () => {
  const active = Math.round(heroTrack.scrollLeft / heroTrack.clientWidth);
  dots.forEach((dot, index) => dot.setAttribute('aria-current', String(index === active)));
}, {passive: true});

// Hero: manual on touch / small screens (Baymard: avoid autorotating carousels on mobile).
// Desktop with a mouse: 6 s per slide, pauses on hover, one cycle, stops after any manual action.
const hero = document.querySelector('.hero');
const pauseButton = document.querySelector('.hero-pause');
const heroArrows = [...document.querySelectorAll('.hero-arrow')];
const desktopAutoplay = window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)');
const SLIDE_MS = 6000;
let slide = 0;
let shown = 1;
let timer = null;
let remaining = SLIDE_MS;
let startedAt = 0;
let paused = false;
let holding = false;
let stopped = false;
let running = false;
let autoScrolling = false;

const currentIndex = () => Math.round(heroTrack.scrollLeft / heroTrack.clientWidth);
const updateHeroArrows = () => {
  const i = currentIndex();
  heroArrows[0].disabled = i <= 0;
  heroArrows[1].disabled = i >= dots.length - 1;
};
heroTrack.addEventListener('scroll', updateHeroArrows, {passive: true});
updateHeroArrows();

const markDots = () => {
  dots.forEach((dot, i) => {
    dot.classList.remove('is-active', 'is-done');
    if (i < slide) dot.classList.add('is-done');
  });
  const active = dots[slide];
  void active.offsetWidth; // restart the fill animation
  active.classList.add('is-active');
};
const stopAutoplay = () => {
  if (stopped) return;
  stopped = true;
  running = false;
  clearTimeout(timer);
  hero.classList.add('is-static');
  hero.classList.remove('is-paused');
  dots.forEach(dot => dot.classList.remove('is-active', 'is-done'));
};
heroArrows.forEach(arrow => arrow.addEventListener('click', () => {
  stopAutoplay();
  const target = Math.min(dots.length - 1, Math.max(0, currentIndex() + Number(arrow.dataset.dir)));
  heroTrack.scrollTo({left: target * heroTrack.clientWidth, behavior: scrollBehavior()});
}));
const schedule = ms => {
  clearTimeout(timer);
  startedAt = performance.now();
  remaining = ms;
  running = true;
  timer = setTimeout(advance, ms);
};
const goTo = index => {
  slide = index;
  autoScrolling = true;
  setTimeout(() => { autoScrolling = false; }, 900);
  heroTrack.scrollTo({left: index * heroTrack.clientWidth, behavior: scrollBehavior()});
  markDots();
};
function advance() {
  if (shown >= dots.length) { goTo(0); stopAutoplay(); return; }
  shown += 1;
  goTo((slide + 1) % dots.length);
  schedule(SLIDE_MS);
}
const freeze = () => {
  if (stopped || !running) return;
  running = false;
  clearTimeout(timer);
  remaining = Math.max(0, remaining - (performance.now() - startedAt));
  hero.classList.add('is-paused');
};
const resume = () => {
  if (stopped || running || paused || holding || document.hidden) return;
  hero.classList.remove('is-paused');
  schedule(remaining);
};

if (reduceMotion.matches || !desktopAutoplay.matches) {
  stopAutoplay();
} else {
  pauseButton.hidden = false;
  markDots();
  schedule(SLIDE_MS);
  pauseButton.addEventListener('click', () => {
    if (paused) {
      paused = false;
      pauseButton.setAttribute('aria-pressed', 'false');
      pauseButton.setAttribute('aria-label', 'Pause slideshow');
      resume();
    } else {
      freeze();
      paused = true;
      pauseButton.setAttribute('aria-pressed', 'true');
      pauseButton.setAttribute('aria-label', 'Play slideshow');
    }
  });
  hero.addEventListener('mouseenter', () => { holding = true; freeze(); });
  hero.addEventListener('mouseleave', () => { holding = false; resume(); });
  hero.addEventListener('focusin', () => { holding = true; freeze(); });
  hero.addEventListener('focusout', e => { if (!hero.contains(e.relatedTarget)) { holding = false; resume(); } });
  // A manual scroll or dot tap hands control to the user: stop autoplay.
  heroTrack.addEventListener('scroll', () => {
    if (autoScrolling || stopped) return;
    if (currentIndex() !== slide) stopAutoplay();
  }, {passive: true});
  dots.forEach(dot => dot.addEventListener('click', stopAutoplay));
  document.addEventListener('visibilitychange', () => document.hidden ? freeze() : resume());
}

const rideTrack = document.querySelector('.ride-track');
const [previousRide, nextRide] = document.querySelectorAll('.arrows button');
const moveRide = direction => {
  const card = rideTrack.querySelector('.ride-card');
  const gap = parseFloat(getComputedStyle(rideTrack).columnGap);
  rideTrack.scrollBy({left: direction * (card.offsetWidth + gap), behavior: scrollBehavior()});
};
const updateRideArrows = () => {
  previousRide.disabled = rideTrack.scrollLeft <= 1;
  nextRide.disabled = rideTrack.scrollLeft + rideTrack.clientWidth >= rideTrack.scrollWidth - 2;
};
previousRide.addEventListener('click', () => moveRide(-1));
nextRide.addEventListener('click', () => moveRide(1));
rideTrack.addEventListener('scroll', updateRideArrows, {passive: true});
window.addEventListener('resize', updateRideArrows);
updateRideArrows();

const models = [
  {
    slug: 'bk5sl', model: 'BK5SL', title: 'The easy everyday folder.', shade: '#f3f5f2',
    features: ['16″ wheels', 'Removable battery', 'Folds in seconds', '50–100 km'],
    price: '€599,99', product: 'bk5sl-folding-electric-bike'
  },
  {
    slug: 'bk15', model: 'BK15 4.0', title: 'Built for any road.', shade: '#f7f4ef',
    features: ['26×4.0″ fat tyres', 'App connected', '7-speed', '60–120 km'],
    price: '€899,99', product: 'bk15-4-0-electric-bike'
  },
  {
    slug: 'bk6s', model: 'BK6S Pro', title: 'Fat-tyre power that folds.', shade: '#f0f3f5',
    features: ['20×4.0″ fat tyres', '80 Nm', 'Hydraulic brakes', '70–140 km'],
    price: '€1.199,99', product: 'bk6s-pro-folding-electric-bike'
  }
];
const modelSection = document.querySelector('.models');
const modelTabs = [...modelSection.querySelectorAll('[role="tab"]')];
const panel = modelSection.querySelector('[role="tabpanel"]');
const selectModel = index => {
  const model = models[index];
  modelTabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
  });
  panel.setAttribute('aria-labelledby', modelTabs[index].id);
  modelSection.style.setProperty('--model-shade', model.shade);
  panel.querySelector('h2').textContent = model.title;
  panel.querySelector('.features').replaceChildren(...model.features.map(feature => {
    const item = document.createElement('li');
    item.textContent = '+ ' + feature;
    return item;
  }));
  const image = panel.querySelector('.bike-photo');
  image.src = './assets/bike-' + model.slug + '-hd.webp';
  image.alt = 'HITWAY ' + model.model + ' e-bike';
  panel.querySelector('.price').textContent = model.price;
  const link = panel.querySelector('.model-cta');
  link.href = 'https://hitway.eu/products/' + model.product;
  link.textContent = 'Shop ' + model.model;
};
modelTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectModel(index));
  tab.addEventListener('keydown', event => {
    const last = modelTabs.length - 1;
    const next = {ArrowLeft: index === 0 ? last : index - 1, ArrowRight: index === last ? 0 : index + 1, Home: 0, End: last}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectModel(next);
    modelTabs[next].focus();
  });
});

const count = document.querySelector('.number');
if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  const total = 300000;
  const format = new Intl.NumberFormat('en-GB');
  count.textContent = '0';
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    const start = performance.now();
    const animate = time => {
      const progress = reduceMotion.matches ? 1 : Math.min(1, (time - start) / 1500);
      count.textContent = format.format(Math.floor(progress * total)) + (progress === 1 ? '+' : '');
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, {threshold: 0.45});
  observer.observe(count.closest('.rider-count'));
}

// Riders Club: start centred so both side columns peek in from the edges.
const clubScroll = document.querySelector('.club-scroll');
const centreClub = () => { clubScroll.scrollLeft = (clubScroll.scrollWidth - clubScroll.clientWidth) / 2; };
centreClub();
window.addEventListener('resize', centreClub);

// Riders Club videos: muted loops that play only while on screen.
const saveData = navigator.connection && navigator.connection.saveData;
const autoPlayVideos = !reduceMotion.matches && !saveData;
document.querySelectorAll('.club-video').forEach(figure => {
  const video = figure.querySelector('video');
  const toggle = figure.querySelector('.video-toggle');
  let userPaused = false;
  const sync = () => {
    const playing = !video.paused;
    toggle.setAttribute('aria-pressed', String(playing));
    toggle.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
  };
  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);
  toggle.addEventListener('click', () => {
    if (video.paused) { userPaused = false; video.play(); }
    else { userPaused = true; video.pause(); }
  });
  if (autoPlayVideos && 'IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !userPaused) {
          video.preload = 'auto';
          video.play().catch(() => {});
        } else if (!entry.isIntersecting) {
          video.pause();
        }
      });
    }, {threshold: 0.5}).observe(figure);
  }
});

document.querySelectorAll('[data-open]').forEach(trigger => {
  trigger.addEventListener('click', () => {
    document.getElementById(trigger.dataset.open).showModal();
  });
});
document.querySelectorAll('#site-menu nav a').forEach(link => {
  link.addEventListener('click', () => link.closest('dialog').close());
});
document.querySelector('#newsletter').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#newsletter-status').textContent = 'Newsletter sign-up is disabled in this preview.';
});
