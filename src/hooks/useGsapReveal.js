import { useEffect } from 'react';

export function useGsapReveal(selector = '.gsap-reveal') {
  useEffect(() => {
    let ctx;
    let cancelled = false;

    const reveal = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);

      if (cancelled) {
        return;
      }

      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
      gsap.utils.toArray(selector).forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 32 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 82%',
            },
          },
        );
      });
      });
    };

    reveal();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [selector]);
}
