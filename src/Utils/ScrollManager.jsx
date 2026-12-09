import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const STORE_KEY = 'portfolio-scroll-positions';

const readStore = () => {
  try {
    const raw = sessionStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) || {} : {};
  } catch {
    return {};
  }
};

const saveStore = (store) => {
  try {
    sessionStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {
    // storage blocked or full: scrolling still works, it just will not be restored
  }
};

/**
 * Keeps one scroll offset per history entry.
 * Opening a page (push) always starts at the top, so a project page opens on its hero.
 * Going back (pop) returns to the offset the user left, so the grid is where he left it.
 */
export default function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const currentKey = useRef(location.key);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    let frame = 0;
    const record = () => {
      const store = readStore();
      store[currentKey.current] = Math.round(window.scrollY);
      saveStore(store);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(record);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    record();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const store = readStore();
    store[currentKey.current] = Math.round(window.scrollY);
    saveStore(store);
    currentKey.current = location.key;

    if (navigationType === 'POP') {
      const target = store[location.key];
      if (target === undefined) return undefined;

      let cancelled = false;
      const cancel = () => { cancelled = true; };
      window.addEventListener('touchstart', cancel, { passive: true, once: true });
      window.addEventListener('wheel', cancel, { passive: true, once: true });

      window.scrollTo(0, target);
      const timers = [120, 320].map((delay) => setTimeout(() => {
        if (!cancelled) window.scrollTo(0, target);
      }, delay));

      return () => {
        cancelled = true;
        timers.forEach(clearTimeout);
        window.removeEventListener('touchstart', cancel);
        window.removeEventListener('wheel', cancel);
      };
    }

    window.scrollTo(0, 0);
    return undefined;
  }, [location.key, navigationType]);

  return null;
}
