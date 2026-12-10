// Sold-out page: the restock form is a preview and does not collect addresses.
document.querySelector('#notify-form').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#notify-status').textContent = 'Restock sign-up is disabled in this preview.';
});
document.getElementById('notify-sheet').addEventListener('click', event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
