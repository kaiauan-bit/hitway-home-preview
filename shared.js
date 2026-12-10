// Shared by the homepage and product pages.
const sharedReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const count = document.querySelector('.number');
if (count && !sharedReduceMotion.matches && 'IntersectionObserver' in window) {
  const total = 300000;
  const format = new Intl.NumberFormat('en-GB');
  count.textContent = '0';
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    const start = performance.now();
    const animate = time => {
      const progress = sharedReduceMotion.matches ? 1 : Math.min(1, (time - start) / 1500);
      count.textContent = format.format(Math.floor(progress * total)) + (progress === 1 ? '+' : '');
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, {threshold: 0.45});
  observer.observe(count.closest('.rider-count'));
}

// Riders Club: start centred so both side columns peek in from the edges.
const clubScroll = document.querySelector('.club-scroll');
const centreClub = () => { if (clubScroll) clubScroll.scrollLeft = (clubScroll.scrollWidth - clubScroll.clientWidth) / 2; };
centreClub();
window.addEventListener('resize', centreClub);

// Riders Club videos: muted loops that play only while on screen.
const saveData = navigator.connection && navigator.connection.saveData;
const autoPlayVideos = !sharedReduceMotion.matches && !saveData;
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
document.querySelector('#newsletter')?.addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#newsletter-status').textContent = 'Newsletter sign-up is disabled in this preview.';
});
