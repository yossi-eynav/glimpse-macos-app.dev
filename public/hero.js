// Rotates the wallpapers on the Mac in the hero. Pause and Next photo in its menu really work.
const stage = document.querySelector('.wallpapers');
const photos = [...stage.querySelectorAll('.wallpaper')];

if (photos.length > 1) {
  const pauseButton = document.querySelector('[data-hero="pause"]');
  const nextButton = document.querySelector('[data-hero="next"]');
  const everyMs = Number(stage.dataset.seconds) * 1000;
  let current = 0;
  let wanted = 0;
  let timer;

  /** Starts loading a photo if needed. Resolves to whether it can be shown. */
  const load = (photo) =>
    new Promise((resolve) => {
      if (photo.dataset.src) {
        photo.src = photo.dataset.src;
        delete photo.dataset.src;
      }
      if (photo.complete) return resolve(photo.naturalWidth > 0);
      photo.addEventListener('load', () => resolve(true), { once: true });
      photo.addEventListener('error', () => resolve(false), { once: true });
    });
  const schedule = () => {
    clearTimeout(timer);
    if (timer !== null) timer = setTimeout(next, everyMs);
  };
  const next = async () => {
    const target = (wanted = (wanted + 1) % photos.length);
    // Fade only once the photo is ready; skip one that fails to load.
    const ready = !document.hidden && (await load(photos[target]));
    if (target !== wanted) return; // "Next photo" was clicked meanwhile
    if (ready) {
      photos[current].classList.remove('is-shown');
      photos[target].classList.add('is-shown');
      current = target;
      void load(photos[(current + 1) % photos.length]);
    }
    schedule();
  };
  const setPaused = (paused) => {
    clearTimeout(timer);
    timer = paused ? null : undefined;
    pauseButton.textContent = paused ? 'Resume' : 'Pause';
    schedule();
  };

  pauseButton.addEventListener('click', () => setPaused(timer !== null));
  nextButton.addEventListener('click', next);
  pauseButton.disabled = nextButton.disabled = false;
  setPaused(matchMedia('(prefers-reduced-motion: reduce)').matches);
}
