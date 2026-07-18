import { skills } from "../data/portfolioData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  const categories = Object.entries(skills);

  return (
    <section
      id="skills"
      className="px-5 sm:px-8 py-24 max-w-5xl mx-auto border-t border-paper-border dark:border-ink-border"
    >
      <SectionHeading
        title="Skills"
        description="Tools I reach for regularly, grouped by where they sit in the stack."
      />

      <div className="mt-10 grid sm:grid-cols-2 gap-8">
        {categories.map(([category, items], i) => (
          <Reveal key={category} delay={i * 80}>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-paper-muted dark:text-ink-muted mb-3">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-md border border-paper-border dark:border-ink-border font-mono text-[13px] text-paper-text dark:text-ink-text hover:border-amber hover:text-amber transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
