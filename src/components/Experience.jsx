import { experience } from "../data/portfolioData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section
      id="experience"
      className="px-5 sm:px-8 py-24 max-w-5xl mx-auto border-t border-paper-border dark:border-ink-border"
    >
      <SectionHeading title="Experience" />

      <div className="mt-10 relative">
        <div className="absolute left-1.75 top-2 bottom-2 w-px bg-paper-border dark:bg-ink-border" />

        <ul className="space-y-10">
          {experience.map((job, i) => (
            <Reveal key={job.role} delay={i * 100}>
              <li className="relative pl-8">
                <span className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-paper dark:bg-ink border-2 border-amber" />

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-display text-lg font-medium text-paper-text dark:text-ink-text">
                    {job.role}
                  </h3>
                  <span className="text-paper-muted dark:text-ink-muted text-sm">
                    @ {job.company}
                  </span>
                  <span className="font-mono text-xs text-amber ml-auto">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-3 space-y-1.5">
                  {job.points.map((point, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-paper-muted dark:text-ink-muted leading-relaxed flex gap-2"
                    >
                      <span className="text-teal font-mono shrink-0">-</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
