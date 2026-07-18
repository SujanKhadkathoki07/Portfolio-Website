import { profile } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="px-5 sm:px-8 py-8 max-w-5xl mx-auto border-t border-paper-border dark:border-ink-border">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-paper-muted dark:text-ink-muted">
        <p className="text-lg font-bold">
          © {new Date().getFullYear()} {profile.name} — built with React &amp; Tailwind.All rights are reserved.
           
        </p>
      
      </div>
    </footer>
  );
}
