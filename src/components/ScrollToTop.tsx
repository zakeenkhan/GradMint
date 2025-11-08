import { useEffect } from 'react';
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

  useEffect(() => {
    const scrollTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    // Immediate scroll
    scrollTop();
    // Delayed scroll to handle late content/layout shifts
    const t = window.setTimeout(scrollTop, 150);
    return () => window.clearTimeout(t);
  }, [pathname, search]);

  return null;
};

export default ScrollToTop;
