const byId = id => document.getElementById(id);
const assetBase = new URL('./assets/', document.currentScript.src);
const asset = name => new URL(name, assetBase).href;

const slides = {
  silver: ['silver-main.webp', 'Silver BK6S Pro, front three-quarter view'],
  black: ['black-main.webp', 'Black BK6S Pro, front three-quarter view'],
  overhead: ['overhead.webp', 'Silver BK6S Pro viewed from above'],
  front: ['gallery-front.webp', 'Front light, suspension fork and fat tyre'],
  gears: ['gallery-gears.webp', 'Shimano gears and rear disc brake'],
  handlebar: ['handlebar.webp', 'The handlebar from the rider’s view'],
  outdoor: ['outdoor.webp', 'Rider with their bike outdoors']
};

const track = document.querySelector('.gallery-track');
const photoCount = byId('photo-count');
const previous = byId('photo-prev');
const next = byId('photo-next');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let colour = 'Silver';
let currentSlides = [];
let selectedPhoto = 0;
let totalItems = 0;

function updateGallery() {
  const lead = colour === 'Silver' ? ['silver', 'overhead'] : ['black'];
  currentSlides = [...lead, 'front', 'gears', 'handlebar', 'outdoor'];
  track.replaceChildren(...currentSlides.map((key, index) => {
    const [file, description] = slides[key];
    const image = new Image();
    image.alt = description;
    image.loading = index === 0 ? 'eager' : 'lazy';
    image.decoding = 'async';
    if (index === 0) image.fetchPriority = 'high';
    image.draggable = false;
    if (key === 'outdoor') image.className = 'gallery-lifestyle';
    image.src = asset(file);
    return image;
  }));
  track.scrollLeft = 0;
  selectedPhoto = 0;
  updateCount();
}

function updateCount() {
  photoCount.textContent = (selectedPhoto + 1) + ' / ' + currentSlides.length;
  previous.disabled = selectedPhoto === 0;
  next.disabled = selectedPhoto === currentSlides.length - 1;
}
function goToPhoto(index) {
  selectedPhoto = Math.max(0, Math.min(index, currentSlides.length - 1));
  track.scrollTo({left: selectedPhoto * track.clientWidth, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
  updateCount();
}
track.addEventListener('scroll', () => {
  selectedPhoto = Math.max(0, Math.min(Math.round(track.scrollLeft / track.clientWidth), currentSlides.length - 1));
  updateCount();
}, {passive: true});
track.addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  goToPhoto(selectedPhoto + (event.key === 'ArrowRight' ? 1 : -1));
});
previous.addEventListener('click', () => goToPhoto(selectedPhoto - 1));
next.addEventListener('click', () => goToPhoto(selectedPhoto + 1));
const colourButtons = [...document.querySelectorAll('[data-colour]')];
colourButtons.forEach(button => button.addEventListener('click', () => {
  colour = button.dataset.colour;
  byId('selected-colour').textContent = colour;
  colourButtons.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
  updateGallery();
}));
updateGallery();

const specs = [
  ['Battery & range', [['Battery','48V 18Ah · 864 Wh'],['Range','70–140 km'],['Charge time','6–7 hours']]],
  ['Motor', [['Type','250 W rear hub motor'],['Torque','80 Nm'],['Assist speed','Up to 25 km/h']]],
  ['Brakes & tyres', [['Brakes','Hydraulic disc brakes'],['Tyres','20 × 4.0″ fat tyres']]],
  ['Frame & weight', [['Frame','Folding aluminium alloy'],['Weight','29 kg'],['Max load','120 kg']]],
  ['Display & lights', [['Display','LCD with NFC and app'],['Lights','Front and rear lights']]]
];

function pair(label, value, letter) {
  return '<div><dt>' + (letter ? '<span class="badge">' + letter + '</span>' : '') + label + '</dt><dd>' + value + '</dd></div>';
}
byId('spec-list').innerHTML = specs.map(([group, rows]) => '<details open><summary>' + group + '</summary><dl>' + rows.map(([label, value]) => pair(label, value)).join('') + '</dl></details>').join('');
const measurements = [['Overall length','174 cm'],['Handlebar height','109 cm'],['Wheelbase','119 cm'],['Handlebar width','74 cm'],['Seat height','87–106 cm'],['Wheel size','20 × 4.0″']];
byId('measurement-list').innerHTML = measurements.map(([label,value], index) => pair(label, value, 'ABCDEF'[index])).join('');
const box = [['E-bike',1],['Charger (3.0 A)',1],['Keys',2],['NFC cards',2],['Lock',1],['Bicycle pump',1],['Installation tools',1],['Manual',1]];
byId('box-list').innerHTML = box.map(([label, quantity]) => pair(label, '× ' + quantity)).join('');

const tabs = [...document.querySelectorAll('[role="tab"]')];
function activateTab(tab, focus = false) {
  tabs.forEach(candidate => {
    const isSelected = candidate === tab;
    candidate.setAttribute('aria-selected', String(isSelected));
    candidate.tabIndex = isSelected ? 0 : -1;
    byId(candidate.getAttribute('aria-controls')).hidden = !isSelected;
  });
  if (focus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const target = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs.at(-1) : tabs[1 - index];
    activateTab(target, true);
  });
});
document.querySelector('.fit-guide').addEventListener('click', () => activateTab(tabs[0]));

byId('review-bars').innerHTML = [188,13,0,0,0].map((count, i) =>
  '<div class="review-bar"><span>' + (5 - i) + ' <svg class="lucide lucide-star" aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" /></svg></span><meter min="0" max="201" value="' + count + '" aria-label="' + count + ' reviews at ' + (5 - i) + ' stars"></meter><span>' + count + '</span></div>').join('');

const models = [
  ['BK6S Pro','black-main.webp',null,[['Silver','silver'],['Black','black']],'€1.199,99','864 Wh','70–140 km','Speed','29 kg','165–190 cm'],
  ['BK6S Plus','5dd7516ce517236d.png','https://hitway.eu/products/bk6s-plus-cargo-electric-bike',[['Black','black']],'€1.399,99','1296 Wh','140–160 km','Torque','41 kg<span class="model-note">with baskets</span>','170–195 cm'],
  ['BK6S L1','l1.webp','https://hitway.eu/products/bk6s',[['Black','black'],['Silver','silver'],['Red','red'],['Steel blue','steel-blue']],'€899,99<span class="model-note">Sold out</span>','562 Wh','70–150 km','','29 kg','162–188 cm']
];
const fields = ['Colours','Price','Battery','Range','Sensor','Weight','Rider height'];
const heads = models.map(([name,file,url]) => '<th scope="col">' + name + '<img src="' + asset(file) + '" alt="' + name + '" loading="lazy">' + (url ? '<a href="' + url + '" aria-label="View ' + name + '" target="_blank" rel="noreferrer">View<svg class="lucide lucide-arrow-right i-after" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14" /> <path d="m12 5 7 7-7 7" /></svg></a>' : '') + '</th>').join('');
const rows = fields.map((field, i) => '<tr><th scope="row">' + field + '</th>' + models.map(model => {
  const value = i === 0 ? model[3].map(([name,shade]) => '<span class="colour-value"><i class="' + shade + '"></i>' + name + '</span>').join('') : model[3 + i];
  return '<td>' + value + '</td>';
}).join('') + '<td></td></tr>').join('');
byId('comparison-table').innerHTML = '<thead><tr><td></td>' + heads + '<th scope="col"><button id="add-model" type="button">Add a model</button></th></tr></thead><tbody>' + rows + '</tbody>';

const navigation = document.querySelector('.section-nav');
navigation.addEventListener('click', event => {
  const selected = event.target.closest('a');
  if (!selected) return;
  navigation.querySelectorAll('a').forEach(link => link.removeAttribute('aria-current'));
  selected.setAttribute('aria-current', 'location');
  if (selected.hash === '#geometry') activateTab(tabs[0]);
});

const menuDialog = byId('menu-dialog');
const cartDialog = byId('cart-dialog');
const compareDialog = byId('compare-dialog');
[byId('menu'), byId('search')].forEach(button => button.addEventListener('click', () => menuDialog.showModal()));
menuDialog.querySelectorAll('a').forEach(link => link.addEventListener('click', () => menuDialog.close()));
[byId('compare-more'), byId('add-model')].forEach(button => button.addEventListener('click', () => compareDialog.showModal()));
document.querySelectorAll('dialog .close').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
const cart = new Map();
function showCart() {
  byId('cart-content').textContent = totalItems === 0 ? 'Your preview cart is empty.' : [...cart].map(([shade, count]) => 'BK6S Pro · ' + shade + ' × ' + count).join(' / ');
  byId('clear-cart').hidden = totalItems === 0;
  const badge = document.querySelector('.cart-count');
  badge.hidden = totalItems === 0;
  badge.textContent = String(totalItems);
}
byId('cart-open').addEventListener('click', () => cartDialog.showModal());
byId('add-to-cart').addEventListener('click', () => {
  cart.set(colour, (cart.get(colour) || 0) + 1);
  totalItems += 1;
  showCart();
  cartDialog.showModal();
});
byId('clear-cart').addEventListener('click', () => {
  cart.clear();
  totalItems = 0;
  showCart();
});
byId('newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  byId('newsletter-message').textContent = 'Signup preview. Your email was not submitted.';
});

const features = [...document.querySelectorAll('.feature[data-video]')];
const visibleFeatures = new Set();
function startFeature(feature, manual = false) {
  const video = feature.querySelector('video');
  const play = feature.querySelector('.motion-play');
  if (reducedMotion.matches && !manual && feature.dataset.manual !== 'true') {
    play.hidden = false;
    return;
  }
  if (manual) feature.dataset.manual = 'true';
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.loop = true;
  video.autoplay = true;
  if (!video.hasAttribute('src')) video.src = asset(feature.dataset.video);
  video.play().catch(() => {
    if (visibleFeatures.has(feature) || manual) play.hidden = false;
  });
}

function pauseFeature(feature) {
  const video = feature.querySelector('video');
  video.autoplay = false;
  video.pause();
}

features.forEach(feature => {
  const video = feature.querySelector('video');
  const play = feature.querySelector('.motion-play');
  play.addEventListener('click', () => startFeature(feature, true));
  video.addEventListener('playing', () => {
    feature.classList.add('playing');
    play.hidden = true;
  });
  video.addEventListener('error', () => {
    feature.classList.remove('playing');
    play.hidden = false;
  });
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const feature = entry.target;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
        visibleFeatures.add(feature);
        if (!document.hidden) startFeature(feature);
      } else {
        visibleFeatures.delete(feature);
        pauseFeature(feature);
      }
    });
  }, {threshold: [0, 0.35]});
  features.forEach(feature => observer.observe(feature));
} else {
  features.forEach(feature => { feature.querySelector('.motion-play').hidden = false; });
}
document.addEventListener('visibilitychange', () => {
  visibleFeatures.forEach(feature => {
    if (document.hidden) pauseFeature(feature);
    else startFeature(feature);
  });
});
reducedMotion.addEventListener('change', () => {
  visibleFeatures.forEach(feature => {
    if (reducedMotion.matches && feature.dataset.manual !== 'true') pauseFeature(feature);
    startFeature(feature);
  });
});

const detailAnimations = [...document.querySelectorAll('.detail-grid img[data-motion]')];
const visibleDetails = new Set();
function showDetailMotion(image) {
  const moving = visibleDetails.has(image) && !reducedMotion.matches && !document.hidden;
  const source = moving ? asset(image.dataset.motion) : image.dataset.still;
  if (image.getAttribute('src') !== source) image.setAttribute('src', source);
}

detailAnimations.forEach(image => {
  image.dataset.still = image.getAttribute('src');
  image.addEventListener('error', () => {
    if (image.getAttribute('src') !== image.dataset.still) image.src = image.dataset.still;
  });
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      if (isIntersecting) visibleDetails.add(target);
      else visibleDetails.delete(target);
      showDetailMotion(target);
    });
  });
  detailAnimations.forEach(image => observer.observe(image));
}
reducedMotion.addEventListener('change', () => visibleDetails.forEach(showDetailMotion));
document.addEventListener('visibilitychange', () => visibleDetails.forEach(showDetailMotion));
