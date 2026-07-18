import { ExternalLink } from "lucide-react";
import { projects } from "../data/portfolioData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { GithubIcon } from "./icons";

export default function Projects() {
  return (
    <section
      id="projects"
      className="px-5 sm:px-8 py-24 max-w-5xl mx-auto border-t border-paper-border dark:border-ink-border"
    >
      <SectionHeading
        title="Projects"
        description="A few things I've worked on and built. "
      />

      <div className="mt-10 grid sm:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={(i % 2) * 100}>
            <article className="h-full p-6 rounded-lg border border-paper-border dark:border-ink-border bg-paper-surface dark:bg-ink-surface hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/30 transition-all duration-300">
              <h3 className="font-display text-lg font-semibold text-paper-text dark:text-ink-text">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-amber font-medium">{project.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-paper-muted dark:text-ink-muted">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full text-xs text-paper-muted dark:text-ink-muted border border-paper-border dark:border-ink-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-paper-muted dark:text-ink-muted hover:text-amber transition-colors"
                >
                  <GithubIcon size={15} /> Source
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-paper-muted dark:text-ink-muted hover:text-amber transition-colors"
                  >
                    <ExternalLink size={15} /> Live
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
