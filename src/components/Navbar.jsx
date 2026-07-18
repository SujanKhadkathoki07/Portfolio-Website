import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data/portfolioData";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Add a border/shadow once the user scrolls past the hero, so the
  // nav reads as "docked" rather than floating awkwardly on top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-paper-surface/80 dark:bg-ink/80 backdrop-blur-md border-b border-paper-border dark:border-ink-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="font-mono text-sm text-paper-text dark:text-ink-text flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-amber inline-block" />
          {profile.name}
        </a>

        <ul className="hidden md:flex items-center gap-1 font-mono text-[13px]">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3 py-1.5 rounded-md text-paper-muted dark:text-ink-muted hover:text-paper-text dark:hover:text-ink-text hover:bg-paper-border/50 dark:hover:bg-ink-surface transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-md text-paper-muted dark:text-ink-muted hover:text-paper-text dark:hover:text-ink-text cursor-pointer"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <ul className="md:hidden font-mono text-sm bg-paper-surface dark:bg-ink-surface border-t border-paper-border dark:border-ink-border px-5 py-3 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-paper-muted dark:text-ink-muted hover:text-paper-text dark:hover:text-ink-text"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}