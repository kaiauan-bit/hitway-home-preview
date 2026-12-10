// BK6S Pro product page interactions.
const pdpReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const pdpScroll = () => pdpReduceMotion.matches ? 'instant' : 'smooth';

// Gallery: swipe only (no autoplay), counter follows the visible slide.
const galleryTrack = document.querySelector('.gallery-track');
const galleryIndex = document.querySelector('.gallery-count span');
galleryTrack.addEventListener('scroll', () => {
  galleryIndex.textContent = String(Math.round(galleryTrack.scrollLeft / galleryTrack.clientWidth) + 1);
}, {passive: true});

// Colour choice updates the label and the cart sheet.
document.querySelectorAll('input[name="colour"]').forEach(input => {
  input.addEventListener('change', () => {
    document.getElementById('colour-name').textContent = input.value;
    document.querySelector('.cart-colour').textContent = input.value;
  });
});

// Section tabs: underline the section in view.
const sectionTabs = [...document.querySelectorAll('.section-tabs a')];
const tabTargets = sectionTabs.map(tab => document.querySelector(tab.getAttribute('href')));
const markTab = () => {
  const line = document.querySelector('.section-tabs').offsetHeight + 8;
  let active = 0;
  tabTargets.forEach((target, i) => { if (target.getBoundingClientRect().top <= line) active = i; });
  sectionTabs.forEach((tab, i) => tab.setAttribute('aria-current', String(i === active)));
};
window.addEventListener('scroll', markTab, {passive: true});
markTab();

// Compare: arrows move one model column at a time.
const compareTrack = document.querySelector('.compare-columns');
const compareArrows = [...document.querySelectorAll('.compare-arrows button')];
const updateCompareArrows = () => {
  compareArrows[0].disabled = compareTrack.scrollLeft <= 1;
  compareArrows[1].disabled = compareTrack.scrollLeft + compareTrack.clientWidth >= compareTrack.scrollWidth - 2;
};
compareArrows.forEach(button => button.addEventListener('click', () => {
  compareTrack.scrollBy({left: Number(button.dataset.dir) * 116, behavior: pdpScroll()});
}));
compareTrack.addEventListener('scroll', updateCompareArrows, {passive: true});
window.addEventListener('resize', updateCompareArrows);
updateCompareArrows();

// Cart sheet: tap the scrim to close.
const cartSheet = document.getElementById('cart-sheet');
cartSheet.addEventListener('click', event => { if (event.target === cartSheet) cartSheet.close(); });
