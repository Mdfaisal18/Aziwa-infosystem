import { useEffect, useRef, useState } from 'react';

/** Becomes true the first time the element scrolls into view, then stays true. */
export function useInView<T extends HTMLElement>(margin = '0px 0px -12% 0px') {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        // Also reveal anything already scrolled past, e.g. after a jump link.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) setShown(true);
      },
      { rootMargin: margin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin, shown]);

  return { ref, shown };
}
