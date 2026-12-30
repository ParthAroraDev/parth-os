import { useLayoutEffect } from 'react';
import './motion.css';

export function hasMotionBudget() {
  const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return !device.connection?.saveData && (device.deviceMemory ?? 8) > 2 &&
    (device.hardwareConcurrency || 4) > 2;
}

export function usePortfolioMotion() {
  useLayoutEffect(() => {
    if (!hasMotionBudget()) return;
    const main = document.querySelector('main')!;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let dispose: (() => void) | undefined;
    let generation = 0;
    let pending: AbortController | undefined;

    function apply() {
      const current = ++generation;
      pending?.abort();
      dispose?.();
      dispose = undefined;
      main.removeAttribute('data-intro');
      if (preference.matches) return;
      // Start before first paint. Never replay the intro after a preference change.
      if (current === 1 && !location.hash) main.dataset.intro = '';
      const load = () => {
        pending?.abort();
        import('./scrollMotion').then(({ mountScrollMotion }) => {
          if (generation === current) dispose = mountScrollMotion(main);
        }).catch(() => {
          // All content is visible without the optional motion bundle.
        });
      };
      if (matchMedia('(pointer: coarse), (max-width: 900px)').matches && !location.hash) {
        pending = new AbortController();
        const signal = pending.signal;
        // ScrollTrigger measures and restores the current position on mount.
        // Let a first native anchor jump finish before taking that snapshot.
        let settle = 0;
        const onScroll = () => {
          if (!location.hash) return load();
          if ('onscrollend' in document) {
            document.addEventListener('scrollend', load, { once: true, signal });
            return;
          }
          clearTimeout(settle);
          settle = window.setTimeout(load, 400);
        };
        signal.addEventListener('abort', () => clearTimeout(settle), { once: true });
        window.addEventListener('scroll', onScroll, { passive: true, signal });
        // Restore scroll effects when the browser returns to a nonzero position.
        window.addEventListener('pageshow', () => {
          if (scrollY) onScroll();
        }, { once: true, signal });
      } else load();
    }

    apply();
    preference.addEventListener('change', apply);
    return () => {
      generation++;
      pending?.abort();
      preference.removeEventListener('change', apply);
      main.removeAttribute('data-intro');
      dispose?.();
    };
  }, []);
}
