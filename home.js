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
  image.src = './assets/bike-' + model.slug + '.png';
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

document.querySelectorAll('[data-open]').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const dialog = document.getElementById(trigger.dataset.open);
    if (dialog.id === 'club-preview') {
      dialog.querySelector('img').src = trigger.querySelector('img').src;
    }
    dialog.showModal();
  });
});
document.querySelectorAll('#site-menu nav a').forEach(link => {
  link.addEventListener('click', () => link.closest('dialog').close());
});
document.querySelector('#newsletter').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#newsletter-status').textContent = 'Newsletter sign-up is disabled in this preview.';
});
