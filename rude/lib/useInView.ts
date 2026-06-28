"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Lightweight scroll-reveal hook.
 * Avoids any animation library: a single IntersectionObserver
 * flips a boolean once, and Tailwind handles the transition.
 * Keeps the JS bundle small and respects prefers-reduced-motion
 * via the CSS in globals.css.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: IntersectionObserverInit = { threshold: 0.18 }
) {
  const ref = useRef<T | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.disconnect();
      }
    }, options);

    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, isInView };
}
