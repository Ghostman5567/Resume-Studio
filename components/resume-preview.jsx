export function ResumePreview({ resume }) {
  const { personal, summary, education, experience, skills, projects, certifications } =
    resume;

  return (
    <article className="rounded-2xl border border-[var(--border)] bg-gradient-to-br from-[var(--surface)] to-[var(--background)] p-6 shadow-inner ring-1 ring-[var(--foreground)]/[0.04]">
      <header className="border-b border-[var(--border)] pb-4">
        <h2 className="font-display text-2xl font-bold text-[var(--foreground)]">
          {personal.fullName || "Your name"}
        </h2>
        {personal.headline ? (
          <p className="mt-1 text-[var(--accent)]">{personal.headline}</p>
        ) : null}
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-[var(--muted)]">
          {personal.email ? <li>{personal.email}</li> : null}
          {personal.phone ? <li>{personal.phone}</li> : null}
          {personal.location ? <li>{personal.location}</li> : null}
          {personal.website ? <li>{personal.website}</li> : null}
          {personal.linkedin ? <li>{personal.linkedin}</li> : null}
        </ul>
      </header>

      {summary ? (
        <section className="mt-4">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Summary
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--foreground)]">
            {summary}
          </p>
        </section>
      ) : null}

      {experience.length > 0 ? (
        <section className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Experience
          </h3>
          <ul className="mt-3 space-y-4">
            {experience.map((x) => (
              <li key={x.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-[var(--foreground)]">
                    {x.title || "Role"} — {x.company || "Company"}
                  </span>
                  <span className="text-xs text-[var(--muted)]">
                    {x.start}
                    {x.start || x.end ? " – " : ""}
                    {x.end}
                  </span>
                </div>
                {x.location ? (
                  <p className="text-xs text-[var(--muted)]">{x.location}</p>
                ) : null}
                {x.bullets.length > 0 ? (
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--foreground)]">
                    {x.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {education.length > 0 ? (
        <section className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Education
          </h3>
          <ul className="mt-3 space-y-3 text-sm">
            {education.map((e) => (
              <li key={e.id}>
                <p className="font-medium text-[var(--foreground)]">{e.school}</p>
                <p className="text-[var(--muted)]">
                  {e.degree}
                  {e.field ? `, ${e.field}` : ""}
                  {(e.start || e.end) && (
                    <span>
                      {" "}
                      · {e.start}
                      {e.start || e.end ? "–" : ""}
                      {e.end}
                    </span>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {skills.length > 0 ? (
        <section className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Skills
          </h3>
          <p className="mt-2 text-sm text-[var(--foreground)]">{skills.join(" · ")}</p>
        </section>
      ) : null}

      {projects.length > 0 ? (
        <section className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Projects
          </h3>
          <ul className="mt-3 space-y-3 text-sm">
            {projects.map((p) => (
              <li key={p.id}>
                <p className="font-medium text-[var(--foreground)]">{p.name}</p>
                {p.description ? <p className="text-[var(--muted)]">{p.description}</p> : null}
                {p.link ? (
                  <p className="text-xs text-[var(--accent)]">{p.link}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {certifications.length > 0 ? (
        <section className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            Certifications
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-[var(--foreground)]">
            {certifications.map((c) => (
              <li key={c.id}>
                {c.name}
                {c.issuer ? ` — ${c.issuer}` : ""}
                {c.date ? ` (${c.date})` : ""}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
