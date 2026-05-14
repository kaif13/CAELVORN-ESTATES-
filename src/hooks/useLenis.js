import { useEffect } from 'react';

export function useLenis() {
  useEffect(() => {
    let lenis;
    let frameId;
    let cancelled = false;

    const start = async () => {
      const { default: Lenis } = await import('lenis');

      if (cancelled) {
        return;
      }

      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        wheelMultiplier: 0.9,
      });

      window.lenis = lenis;

      const raf = (time) => {
        lenis.raf(time);
        frameId = requestAnimationFrame(raf);
      };

      frameId = requestAnimationFrame(raf);
    };

    start();

    return () => {
      cancelled = true;
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
      delete window.lenis;
      lenis?.destroy();
    };
  }, []);
}
