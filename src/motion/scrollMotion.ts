import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function mountScrollMotion(main: HTMLElement) {
  const media = gsap.matchMedia();
  media.add({ compact: '(max-width: 900px), (pointer: coarse)', all: 'all' }, context => {
    const compact = context.conditions!.compact || navigator.hardwareConcurrency <= 4;
    const distance = compact ? 10 : 24;
    const duration = compact ? .38 : .65;

    // Start on entry instead of pre-hiding elements. Deep links and keyboard
    // navigation should never have to wait for a reveal to finish.
    const reveal = (element: HTMLElement, title: boolean) => {
      if (!element.offsetHeight || element.getBoundingClientRect().top < innerHeight) return;
      const tween = gsap.from(element, {
        paused: true,
        immediateRender: false,
        y: distance,
        opacity: title ? .15 : .35,
        ...(title && !compact ? { clipPath: 'inset(0% 0% 97% 0%)' } : {}),
        duration: title ? duration + .1 : duration,
        ease: 'power3.out',
        clearProps: 'transform,opacity,clipPath',
      });
      ScrollTrigger.create({
        trigger: element,
        start: 'top 94%',
        once: true,
        onEnter: self => {
          if (self.progress === 1 || element.matches(':focus-within')) tween.progress(1);
          else tween.play();
        },
      });
    };

    main.querySelectorAll<HTMLElement>('.section-heading, .contact-main-heading')
      .forEach(el => reveal(el, true));
    main.querySelectorAll<HTMLElement>('.section-kicker, .section-subtitle, .timeline-entry, .tech-column, .project-art, .about-visual-column, .contact-composer-card')
      .forEach(el => reveal(el, false));

    gsap.fromTo('.journey-timeline', { '--journey-progress': 0 }, {
      '--journey-progress': 1,
      ease: 'none',
      scrollTrigger: { trigger: '.journey-timeline', start: 'top 78%', end: 'bottom 78%', scrub: true },
    });
    if (!compact) {
      gsap.to('.horizon', {
        yPercent: -16, ease: 'none',
        scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
      });
    }
  }, main);

  // Recompute trigger positions after a filter, expanded skill or font load.
  let pending = 0;
  const resize = new ResizeObserver(() => {
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(() => ScrollTrigger.refresh());
  });
  main.querySelectorAll('section').forEach(section => resize.observe(section));
  return () => {
    resize.disconnect();
    cancelAnimationFrame(pending);
    media.revert();
  };
}
