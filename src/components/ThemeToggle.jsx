import { useTheme } from "../context/ThemeContext";

/**
 * A slider-style theme switch: ☀️ on the left, 🌙 on the right, with a
 * sliding knob in between that moves left (light) or right (dark).
 */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="flex items-center gap-1.5 cursor-pointer select-none"
    >
      <span className="text-sm leading-none">☀️</span>

      <span
        className={`relative inline-flex h-5 w-9 items-center rounded-full border transition-colors duration-300 ${
          isDark
            ? "bg-ink-surface-2 border-ink-border"
            : "bg-paper-border border-paper-border"
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-amber shadow-sm transition-transform duration-300 ${
            isDark ? "translate-x-4.5" : "translate-x-0.75"
          }`}
        />
      </span>

      <span className="text-sm leading-none">🌙</span>
    </button>
  );
}
