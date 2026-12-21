// Folding e-bike list interactions.

// Category tabs: Folding is built in this preview; other categories point to the live HITWAY lists.
const categoryNote = document.querySelector('.category-note');
const categoryButtons = [...document.querySelectorAll('.category-tabs button')];
categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    categoryButtons.forEach(other => other.removeAttribute('aria-current'));
    button.setAttribute('aria-current', 'page');
    const folding = !button.dataset.href;
    document.querySelector('.model-list').hidden = !folding;
    document.querySelector('.list-toolbar').hidden = !folding;
    document.querySelector('.filters').hidden = !folding;
    categoryNote.hidden = folding;
    if (!folding) {
      categoryNote.replaceChildren(
        `The ${button.dataset.category} list is not part of this preview yet. `,
        Object.assign(document.createElement('a'), {href: button.dataset.href, innerHTML: 'See it on HITWAY EU<svg class="lucide lucide-arrow-right i-after" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14" /> <path d="m12 5 7 7-7 7" /></svg>'})
      );
    }
  });
});

// Performance filters: chips toggle; results come from Shopify product tags in the live store.
const filterNote = document.querySelector('.filter-note');
document.querySelectorAll('.filters button').forEach(chip => {
  chip.addEventListener('click', () => {
    chip.setAttribute('aria-pressed', String(chip.getAttribute('aria-pressed') !== 'true'));
    const active = document.querySelectorAll('.filters [aria-pressed=true]').length;
    filterNote.textContent = active ? 'Preview only: filter results will come from Shopify product tags.' : '';
  });
});
