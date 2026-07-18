import { useEffect, useRef } from "react";

/**
 * Attaches an IntersectionObserver to the returned ref and toggles
 * `.is-visible` every time the element enters/leaves the viewport, so
 * the reveal animation replays each time you scroll (or nav-jump) back
 * to a section — not just once per page load.
 * Pairs with the `.reveal` class defined in index.css — no animation
 * library needed, just the platform API + Tailwind transitions.
 */
export function useScrollReveal({ threshold = 0.15, rootMargin = "0px 0px -60px 0px" } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return ref;
}