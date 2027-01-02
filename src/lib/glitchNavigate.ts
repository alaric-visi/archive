import { navigate } from 'astro:transitions/client';

/**
 * Goes to a page of the site behind the archive's glitch: bands sweep across while the page warps, the page
 * changes underneath, and the bands sweep away. People who ask for less motion go straight there.
 *
 * It needs the #swipe element from NavigationBar and the #warp filter from Layout. Its styles are in index.css.
 */

const COVER_MS = 640;
const WARP_IN_MS = 380;
const WARP_OUT_MS = 500;
const MAX_WARP = 24;
const STEP_LIMIT_MS = 1000;

const between = (min: number, max: number) => min + Math.random() * (max - min);
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Moves on once a step is done, or after a second if the browser is too busy to draw it. A click must always arrive. */
const inTime = (...step: Promise<unknown>[]) => Promise.race([Promise.all(step), wait(STEP_LIMIT_MS)]);

function buildBands(swipe: HTMLElement): HTMLElement[] {
  swipe.innerHTML = '';
  const count = 5 + Math.floor(Math.random() * 3);
  const accent = Math.floor(Math.random() * count);
  let top = 0;
  return Array.from({ length: count }, (_, i) => {
    const height = i === count - 1 ? 100 - top : Math.min(100 - top, between(8, 28));
    const band = document.createElement('div');
    band.className = i === accent ? 'band alt' : 'band';
    band.style.top = `${top}%`;
    band.style.height = `${height}%`;
    swipe.appendChild(band);
    top += height;
    return band;
  });
}

function moveBands(bands: HTMLElement[], from: string, to: string) {
  const order = bands.map((_, i) => i).sort(() => Math.random() - 0.5);
  return Promise.all(
    bands.map(
      (band, i) =>
        band.animate(
          [
            { transform: `translateX(${from})` },
            { transform: `translateX(${between(-3, 3)}%)`, offset: 0.5 },
            { transform: `translateX(${to})` },
          ],
          {
            duration: COVER_MS * 0.55,
            delay: (order.indexOf(i) / bands.length) * COVER_MS * 0.45,
            easing: 'steps(6, end)',
            fill: 'forwards',
          },
        ).finished,
    ),
  );
}

function warpTo(scale: number, ms: number) {
  const displacement = document.getElementById('disp');
  const turbulence = document.getElementById('turb');
  if (!displacement || !turbulence) return Promise.resolve();

  const start = performance.now();
  const startScale = Number(displacement.getAttribute('scale') ?? 0);
  return new Promise<void>((resolve) => {
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / ms);
      displacement.setAttribute('scale', ((startScale + (scale - startScale) * progress) * between(0.7, 1.1)).toFixed(1));
      if (Math.random() < 0.2) turbulence.setAttribute('seed', String(Math.floor(Math.random() * 50)));
      if (progress < 1) requestAnimationFrame(step);
      else resolve();
    };
    step(start);
  });
}

const pageChange = () =>
  new Promise<void>((resolve) => document.addEventListener('astro:after-swap', () => resolve(), { once: true }));

let running = false;

export async function glitchNavigate(url: string): Promise<void> {
  if (running) return;

  const swipe = document.getElementById('swipe');
  if (!swipe || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    navigate(url);
    return;
  }

  running = true;
  try {
    const bands = buildBands(swipe);
    document.querySelector('main')?.classList.add('chroma');
    swipe.classList.add('on');
    await inTime(warpTo(MAX_WARP, WARP_IN_MS), moveBands(bands, '-102%', '0%'));

    const changed = pageChange();
    navigate(url);
    await inTime(changed);

    document.querySelector('main')?.classList.add('chroma');
    await wait(between(60, 120));
    await inTime(moveBands(bands, '0%', '102%'), warpTo(0, WARP_OUT_MS));
  } finally {
    swipe.classList.remove('on');
    document.querySelector('main')?.classList.remove('chroma');
    document.getElementById('disp')?.setAttribute('scale', '0');
    running = false;
  }
}
