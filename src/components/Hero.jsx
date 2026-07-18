import { ArrowDown, Mail } from "lucide-react";
import { profile } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon } from "./icons";

export default function Hero() {
  // The name animates letter-by-letter, so its total duration depends on
  // how long the name is. Everything after it waits until it's done.
  const nameRevealEnd = 80 + profile.name.length * 35 + 200;

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center px-5 sm:px-8 pt-24 pb-16 max-w-5xl mx-auto"
    >
      <div className="w-full grid sm:grid-cols-[1.3fr_1fr] gap-12 items-center">
        {/* Text column */}
        <div className="text-center sm:text-left order-2 sm:order-1">
          <p className="text-amber font-medium animate-fade-up">Hello, I'm</p>

          <h1 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold text-paper-text dark:text-ink-text tracking-tight flex flex-wrap justify-center sm:justify-start whitespace-nowrap">
            {profile.name.split("").map((char, i) => (
              <span
                key={i}
                className="inline-block animate-fade-up hover:text-amber transition-colors duration-150"
                style={{ animationDelay: `${80 + i * 35}ms` }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h1>

          <h2
            className="mt-2 text-xl sm:text-2xl font-medium text-paper-muted dark:text-ink-muted animate-fade-up"
            style={{ animationDelay: `${nameRevealEnd}ms` }}
          >
            {profile.role} <span className="text-amber">({profile.stack})</span>
          </h2>

          <p
            className="mt-5 max-w-xl mx-auto sm:mx-0 text-paper-muted dark:text-ink-muted leading-relaxed animate-fade-up"
            style={{ animationDelay: `${nameRevealEnd + 60}ms` }}
          >
            {profile.tagline}
          </p>

          <div
            className="mt-8 flex flex-wrap items-center justify-center sm:justify-start gap-3 animate-fade-up"
            style={{ animationDelay: `${nameRevealEnd + 120}ms` }}
          >
            <a
              href="#projects"
              className="px-5 py-2.5 rounded-md bg-amber text-ink font-medium hover:bg-amber-dim transition-colors"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-md border border-paper-border dark:border-ink-border text-paper-text dark:text-ink-text font-medium hover:border-amber hover:text-amber transition-colors"
            >
              Contact Me
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-md border border-paper-border dark:border-ink-border text-paper-text dark:text-ink-text font-medium hover:border-amber hover:text-amber transition-colors"
              >
                Download CV
              </a>
            )}
          </div>

          <div
            className="mt-6 flex items-center justify-center sm:justify-start gap-1 animate-fade-up"
            style={{ animationDelay: `${nameRevealEnd + 180}ms` }}
          >
            <IconLink href={profile.socials.github} label="GitHub">
              <GithubIcon size={19} />
            </IconLink>
            <IconLink href={profile.socials.linkedin} label="LinkedIn">
              <LinkedinIcon size={19} />
            </IconLink>
            <IconLink href={`mailto:${profile.email}`} label="Email">
              <Mail size={19} />
            </IconLink>
          </div>
        </div>

        {/* Photo column */}
        <div
          className="order-1 sm:order-2 flex justify-center sm:justify-end animate-fade-up"
          style={{ animationDelay: "120ms" }}
        >
          <div className="relative w-56 h-56 sm:w-80 sm:h-80">
            {/* stronger warm glow */}
            <div className="absolute inset-0 rounded-full bg-amber/30 blur-3xl scale-90" />

            {/* photo frame */}
            <div className="relative w-full h-full rounded-full p-1 bg-amber shadow-2xl">
              <img
                src={profile.photo}
                alt={profile.name}
                className="w-full h-full object-cover object-[center_20%] rounded-full"
              />
            </div>
          </div>
        </div>
      
      
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 text-paper-muted dark:text-ink-muted hover:text-amber transition-colors animate-float"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
}

function IconLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="p-2 rounded-md text-paper-muted dark:text-ink-muted hover:text-amber transition-colors"
    >
      {children}
    </a>
  );
}
