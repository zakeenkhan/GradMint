import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname, search } = useLocation();

  // Force manual scroll restoration so browser doesn't keep old scroll
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      try {
        window.history.scrollRestoration = 'manual';
      } catch {}
    }
  }, []);

  useLayoutEffect(() => {
    const scrollTop = () => {
      // Force instant jump to top
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    // Synchronous before paint
    scrollTop();

    // Then again on next frame (for components that mount after paint)
    const raf = requestAnimationFrame(scrollTop);

    // And again shortly after to counter late layout shifts
    const t0 = window.setTimeout(scrollTop, 0);
    const t1 = window.setTimeout(scrollTop, 150);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t0);
      clearTimeout(t1);
    };
  }, [pathname, search]);

  return null;
};

export default ScrollToTop;
