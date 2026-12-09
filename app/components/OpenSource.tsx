import SectionTitle from "./SectionTitle";
import { openSource } from "@/lib/data";

// Pull requests to other people's projects, as the same two-column list
// the skills use: the project on the left, what was fixed on the right.
// The text and the numbers live in lib/data.ts (openSource).
export default function OpenSource() {
  return (
    <section className="section">
      <SectionTitle
        title="Open-source contributions"
        subtitle={`Pull requests to projects I do not own, since ${openSource.since}. Counts are from ${openSource.asOf}.`}
      />
      <dl className="spec">
        {openSource.rows.map((r) => (
          <div key={r.name}>
            <dt>
              {r.name}
              <span className="meta mt-0.5 block font-medium">{r.note}</span>
            </dt>
            <dd className="max-w-[56ch] text-[0.9375rem] leading-[1.65] text-[var(--text-muted)]">
              {r.text}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-5">
        <a
          href={openSource.mergedLink}
          target="_blank"
          rel="noopener noreferrer"
          // The padding makes the link easier to tap; the negative margin
          // keeps it where it was.
          className="link-quiet -my-3 py-3"
        >
          Merged pull requests on GitHub
          <span aria-hidden>→</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
    </section>
  );
}
