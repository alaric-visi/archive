import { useRootClass } from './useRootClass';

/** On <html> while a piece has the screen to itself: index.css hides the header and footer. Layout.astro uses it too. */
const FULLSCREEN = 'piece-fullscreen';

// Older versions of Safari only have these under their own names.
type WebkitDocument = Document & { webkitExitFullscreen?: () => void };
type WebkitElement = HTMLElement & { webkitRequestFullscreen?: () => void };

function toggle() {
  const root: WebkitElement = document.documentElement;
  const page: WebkitDocument = document;
  if (root.classList.toggle(FULLSCREEN)) {
    // iPhones can't make a page full screen, and a browser may refuse. The piece still fills the window.
    if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
    else root.webkitRequestFullscreen?.();
  } else if (page.fullscreenElement) {
    page.exitFullscreen().catch(() => {});
  } else {
    page.webkitExitFullscreen?.();
  }
}

/** Gives a piece the whole screen. Leaving with Escape is handled in Layout.astro. */
export const useFullscreen = () => ({ isFullscreen: useRootClass(FULLSCREEN), toggle });
