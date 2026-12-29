/**
 * Runs `start` once: a little after the page has opened and come to rest, or as soon as `el` is within `margin`
 * pixels of the screen. Heavy pieces get ready this way before anyone scrolls to them. Returns a way to call it off.
 */
export function whenCalm(el: Element, margin: number, start: () => void) {
  let timer: ReturnType<typeof setTimeout>;
  const stop = () => {
    clearTimeout(timer);
    near.disconnect();
    removeEventListener('scroll', wait);
  };
  const go = () => {
    stop();
    start();
  };
  // one heavy piece after another, never two at once
  const wait = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const now = performance.now();
      if (now < free) return wait();
      free = now + 700;
      go();
    }, 900);
  };
  const near = new IntersectionObserver((entries) => entries[entries.length - 1].isIntersecting && go(), {
    rootMargin: `${margin}px 0px`,
  });
  near.observe(el);
  free = Math.max(free, performance.now() + 5000); // the opening comes first
  addEventListener('scroll', wait, { passive: true });
  wait();
  return stop;
}
let free = 0;
