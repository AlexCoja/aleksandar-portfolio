import { useLenis } from 'lenis/react';
import { useCallback, useEffect, useState } from 'react';

/** Open state of the mobile menu, with scroll lock and Escape to close. */
export const useMobileMenu = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useLenis();

  // Lock scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen, lenis]);

  const toggleMenu = useCallback(() => setMenuOpen((open) => !open), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return { menuOpen, toggleMenu, closeMenu };
};
