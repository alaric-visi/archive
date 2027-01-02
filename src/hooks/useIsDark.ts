import { useRootClass } from './useRootClass';

/** Follows the site's light/dark switch. */
export const useIsDark = () => useRootClass('dark');
