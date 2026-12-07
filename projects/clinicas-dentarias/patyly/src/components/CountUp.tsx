import { useEffect, useRef, useState } from 'react';

const DURATION_MS = 1200;

type CountUpProps = {
  value: number;
};

/**
 * A number that counts up to `value` when it scrolls into view. Shows the final value at once
 * without IntersectionObserver (tests) or when the visitor prefers reduced motion.
 */
export function CountUp({ value }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [canAnimate] = useState(
    () =>
      typeof IntersectionObserver !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [shown, setShown] = useState(canAnimate ? 0 : value);

  useEffect(() => {
    const element = ref.current;
    if (!canAnimate || !element) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / DURATION_MS, 1);
        setShown(Math.round(value * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [canAnimate, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
}
