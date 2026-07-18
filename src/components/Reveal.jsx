import { useScrollReveal } from "../hooks/useScrollReveal";

/**
 * Wrap any block of content to have it fade/slide in once it scrolls
 * into view. `delay` accepts a Tailwind-safe inline style in ms so
 * sibling reveals can stagger without needing a JS animation lib.
 */
export default function Reveal({ children, delay = 0, className = "" }) {
  const ref = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
