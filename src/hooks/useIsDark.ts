import { useEffect, useState } from 'react';

const isDark = () => document.documentElement.classList.contains('dark');

/** Follows the site's light/dark toggle. For `client:only` components, as it reads the document straight away. */
export function useIsDark(): boolean {
  const [dark, setDark] = useState(isDark);

  useEffect(() => {
    const update = () => setDark(isDark());
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return dark;
}
