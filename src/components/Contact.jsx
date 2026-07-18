import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { profile } from "../data/portfolioData";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { GithubIcon, LinkedinIcon } from "./icons";

const INITIAL_FORM = { name: "", email: "", message: "" };

const INFO_CARDS = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: profile.socials.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\/in\//, ""),
    href: profile.socials.linkedin,
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: profile.socials.github.replace(/^https?:\/\/(www\.)?github\.com\//, ""),
    href: profile.socials.github,
  },
  {
    icon: MapPin,
    label: "Location",
    value: profile.location,
    href: null,
  },
];

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const subject = encodeURIComponent(`Portfolio contact from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setSent(true);
    setForm(INITIAL_FORM);
  }

  return (
    <section
      id="contact"
      className="relative px-5 sm:px-8 py-24 max-w-5xl mx-auto border-t border-paper-border dark:border-ink-border overflow-hidden"
    >
      {/* Soft decorative glow behind the section, matches the hero photo glow */}
      <div className="pointer-events-none absolute top-10 right-0 w-80 h-80 rounded-full bg-amber/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 left-10 w-64 h-64 rounded-full bg-teal/10 blur-[100px]" />

      <div className="relative">
        <SectionHeading
          title="Let's Connect"
          description="I'm actively looking for new opportunities. Whether you have a question or just want to say hi — my inbox is always open!"
        />

        <div className="mt-10 grid md:grid-cols-[1fr_1.1fr] gap-6">
          {/* Info cards */}
          <div className="grid sm:grid-cols-2 gap-4 content-start">
            {INFO_CARDS.map((item, i) => (
              <Reveal key={item.label} delay={i * 80}>
                <InfoCard {...item} />
              </Reveal>
            ))}
          </div>

          {/* Message form */}
          <Reveal delay={160}>
            <div className="relative h-full rounded-2xl p-px bg-linear-to-br from-amber/40 via-paper-border dark:via-ink-border to-teal/40">
              <div className="h-full p-6 sm:p-7 rounded-2xl bg-paper-surface dark:bg-ink-surface">
                <h3 className="font-display text-lg font-semibold text-paper-text dark:text-ink-text mb-5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-amber" style={{ minWidth: "6px", minHeight: "6px" }} />
                  Send a Message
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <FormField
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                  />
                  <FormField
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                  />
                  <FormField
                    as="textarea"
                    rows={5}
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                  />

                  <button
                    type="submit"
                    className="group relative w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-ink overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber/25 active:translate-y-0"
                    style={{ background: "linear-gradient(135deg, var(--color-amber), var(--color-teal))" }}
                  >
                    <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-linear-to-r from-transparent via-white/40 to-transparent" />
                    <span className="relative">Send Message</span>
                    <Send size={17} className="relative transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </button>

                  {sent && (
                    <p className="text-center text-teal text-sm animate-fade-up">
                      ✓ opening your mail client…
                    </p>
                  )}
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FormField({ as = "input", ...props }) {
  const Tag = as;
  return (
    <Tag
      required
      {...props}
      className={`w-full px-4 py-3 rounded-lg border border-paper-border dark:border-ink-border bg-paper dark:bg-ink text-paper-text dark:text-ink-text placeholder:text-paper-muted/60 dark:placeholder:text-ink-muted/50 outline-none transition-all duration-200 focus:border-amber focus:ring-2 focus:ring-amber/15 focus:-translate-y-0.5 ${
        as === "textarea" ? "resize-none" : ""
      }`}
    />
  );
}

function InfoCard({ icon: Icon, label, value, href }) {
  const content = (
    <div className="group relative h-full rounded-2xl p-px bg-linear-to-br from-paper-border dark:from-ink-border to-paper-border dark:to-ink-border hover:from-amber hover:to-teal transition-all duration-300">
      <div className="h-full p-5 rounded-2xl bg-paper-surface dark:bg-ink-surface group-hover:-translate-y-1 transition-transform duration-300">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-paper-muted dark:text-ink-muted mb-3">
          {label}
        </p>
        <div
          className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center mb-3 shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
          style={{
            background: "linear-gradient(135deg, var(--color-amber), var(--color-teal))",
            minWidth: "44px",
            minHeight: "44px",
          }}
        >
          <Icon size={19} className="text-ink" />
        </div>
        <p className="text-sm font-semibold text-paper-text dark:text-ink-text wrap-break-word">
          {value}
        </p>
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
      {content}
    </a>
  );
}
