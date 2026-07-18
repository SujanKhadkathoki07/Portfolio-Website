import { about, profile } from "../data/portfolioData";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="px-5 sm:px-8 py-24 max-w-5xl mx-auto">
      <SectionHeading title="About" />

      <div className="mt-10 grid md:grid-cols-[1.6fr_1fr] gap-10 md:gap-16">
        <Reveal>
          <div className="space-y-5 text-[15px] sm:text-base leading-relaxed text-paper-muted dark:text-ink-muted">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="border border-paper-border dark:border-ink-border rounded-lg p-5 bg-paper-surface dark:bg-ink-surface">
            <p className="font-mono text-xs text-paper-muted dark:text-ink-muted mb-3">
              currently based in
            </p>
            <p className="text-paper-text dark:text-ink-text font-display font-medium mb-5">
              {profile.location}
            </p>

            <p className="font-mono text-xs text-paper-muted dark:text-ink-muted mb-3">
              currently focused on
            </p>
            <div className="flex flex-wrap gap-2">
              {about.focus.map((item, i) => (
                <Reveal key={item} delay={i * 70} className="inline-block">
                  <span className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-paper-border dark:border-ink-border font-mono text-xs text-paper-text dark:text-ink-text hover:border-amber hover:bg-amber/10 hover:-translate-y-0.5 transition-all duration-200 cursor-default">
                    <span className="text-amber transition-transform duration-200 group-hover:translate-x-0.5">
                      ▹
                    </span>
                    {item}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}