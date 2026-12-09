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
  const restoring = useRef(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    let frame = 0;
    const record = () => {
      if (restoring.current) return;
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

      // Lazy images keep growing the page after the route renders, so re-apply the
      // offset for a moment until the page is tall enough to hold it. Recording is
      // paused meanwhile so a clamped value never overwrites the real one.
      restoring.current = true;
      let cancelled = false;
      const cancel = () => {
        cancelled = true;
        restoring.current = false;
      };
      // touchmove, not touchstart: the tap that navigates here must not cancel the restore
      window.addEventListener('touchmove', cancel, { passive: true, once: true });
      window.addEventListener('wheel', cancel, { passive: true, once: true });
      window.addEventListener('keydown', cancel, { once: true });

      // late-loading images keep growing the page; re-apply while that happens
      const observer = typeof ResizeObserver === 'function'
        ? new ResizeObserver(() => { if (!cancelled) window.scrollTo(0, target); })
        : null;
      if (observer) observer.observe(document.body);

      const attempts = [0, 80, 200, 400, 700, 1100, 1600, 2200, 3000];
      const timers = attempts.map((delay, index) => setTimeout(() => {
        if (cancelled) return;
        window.scrollTo(0, target);
        if (index === attempts.length - 1) {
          restoring.current = false;
          // stop watching once the page has settled, or the next scroll gets pulled back
          if (observer) observer.disconnect();
        }
      }, delay));

      return () => {
        cancelled = true;
        restoring.current = false;
        timers.forEach(clearTimeout);
        if (observer) observer.disconnect();
        window.removeEventListener('touchmove', cancel);
        window.removeEventListener('wheel', cancel);
        window.removeEventListener('keydown', cancel);
      };
    }

    window.scrollTo(0, 0);
    return undefined;
  }, [location.key, navigationType]);

  return null;
}
