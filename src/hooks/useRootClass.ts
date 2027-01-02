import { useSyncExternalStore } from 'react';

function watch(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

/** Whether <html> has a class. False in HTML built ahead of time, where there is no page to ask. */
export const useRootClass = (name: string): boolean =>
  useSyncExternalStore(watch, () => document.documentElement.classList.contains(name), () => false);
