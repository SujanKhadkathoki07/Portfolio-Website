/**
 * Shared heading used at the top of every section (About, Skills,
 * Projects, Experience, Contact) so title/description styling stays
 * consistent in one place.
 */
export default function SectionHeading({ title, description }) {
  return (
    <div>
      <h2 className="font-display text-2xl sm:text-3xl font-medium text-paper-text dark:text-ink-text tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-paper-muted dark:text-ink-muted max-w-lg">
          {description}
        </p>
      )}
    </div>
  );
}
