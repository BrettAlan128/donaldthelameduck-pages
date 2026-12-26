/* Falling King film: starts muted, never loops, respects reduced motion.
   Without this script the page keeps the poster and the browser's own controls. */
(() => {
  const film = document.querySelector('[data-fk-film]');
  if (!film) return;
  const video = film.querySelector('video');
  const bar = film.querySelector('.fk-film-controls');
  const play = film.querySelector('[data-fk-play]');
  const sound = film.querySelector('[data-fk-sound]');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');

  const show = () => {
    play.textContent = video.ended ? 'Replay' : video.paused ? 'Play' : 'Pause';
    sound.textContent = video.muted ? 'Turn sound on' : 'Turn sound off';
  };
  const start = () => {
    if (video.ended) video.currentTime = 0;
    const started = video.play();
    if (started) started.catch(show);
  };

  video.muted = true;
  video.controls = false;
  bar.hidden = false;
  play.addEventListener('click', () => (video.paused || video.ended ? start() : video.pause()));
  sound.addEventListener('click', () => {
    video.muted = !video.muted;
    if (!video.muted && (video.paused || video.ended)) start();
  });
  ['play', 'playing', 'pause', 'ended', 'volumechange'].forEach((name) => video.addEventListener(name, show));
  still.addEventListener('change', () => { if (still.matches) video.pause(); });
  show();
  if (!still.matches) start();
})();
