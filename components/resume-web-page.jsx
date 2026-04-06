"use client";

import Link from "next/link";

function initials(name) {
  const p = name.trim().split(/\s+/).filter(Boolean);
  if (p.length === 0) return "?";
  if (p.length === 1) return p[0].slice(0, 2).toUpperCase();
  return (p[0][0] + p[p.length - 1][0]).toUpperCase();
}

const icons = {
  mail: (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  ),
  phone: (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  ),
  map: (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  ),
  link: (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
    </svg>
  ),
};

export function ResumeWebPage({
  resume,
  editHref = "/builder",
  showToolbar = true,
}) {
  const { personal, summary, education, experience, skills, projects, certifications } = resume;
  const name = personal.fullName?.trim() || "Your name";

  const contacts = [];
  if (personal.email) contacts.push({ label: "Email", value: personal.email, icon: icons.mail });
  if (personal.phone) contacts.push({ label: "Phone", value: personal.phone, icon: icons.phone });
  if (personal.location) contacts.push({ label: "Location", value: personal.location, icon: icons.map });
  if (personal.website) contacts.push({ label: "Web", value: personal.website, icon: icons.link });
  if (personal.linkedin) contacts.push({ label: "Profile", value: personal.linkedin, icon: icons.link });

  return (
    <div className="resume-web relative min-h-screen w-full overflow-x-hidden bg-[var(--resume-bg)] text-[var(--resume-fg)]">
      <section className="relative isolate px-4 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-16 lg:px-12">
        <div className="absolute inset-0 bg-hero-mesh opacity-90" aria-hidden />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(45,212,191,0.25),transparent)]" aria-hidden />
        <div className="absolute inset-0 bg-grid-fade opacity-40" aria-hidden />

        {showToolbar ? (
          <div className="relative z-10 mx-auto mb-10 flex max-w-5xl flex-wrap items-center justify-between gap-4">
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-teal-200/90 backdrop-blur-md">
              Live resume site
            </span>
            <div className="flex flex-wrap gap-2">
              <Link
                href={editHref}
                className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition hover:bg-white/20"
              >
                Edit details
              </Link>
              <Link
                href="/parser"
                className="rounded-full bg-teal-400 px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-teal-500/25 transition hover:bg-teal-300"
              >
                New upload
              </Link>
            </div>
          </div>
        ) : null}

        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center lg:flex-row lg:items-end lg:gap-16 lg:text-left">
          <div className="relative mb-8 lg:mb-0">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-teal-400 via-cyan-400 to-violet-500 opacity-75 blur-lg" aria-hidden />
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-slate-800 to-slate-950 text-4xl font-bold text-white shadow-2xl ring-4 ring-white/10 sm:h-44 sm:w-44 sm:text-5xl">
              {initials(name)}
            </div>
          </div>
          <div className="flex-1">
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {name}
            </h1>
            {personal.headline ? (
              <p className="mt-4 max-w-2xl text-lg text-teal-100/90 sm:text-xl">
                {personal.headline}
              </p>
            ) : (
              <p className="mt-4 text-slate-400">Add a headline in the builder</p>
            )}
            {contacts.length > 0 ? (
              <ul className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                {contacts.map((c) => (
                  <li
                    key={c.label + c.value}
                    className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-200 backdrop-blur-md transition hover:border-teal-400/30 hover:bg-white/10"
                  >
                    <span className="text-teal-300">{c.icon}</span>
                    <span className="max-w-[220px] truncate">{c.value}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </section>

      <div className="relative z-10 mx-auto max-w-5xl space-y-16 px-4 pb-24 sm:px-8 lg:px-12">
        {summary ? (
          <section className="animate-rise">
            <div className="flex items-center gap-3">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" />
              <h2 className="font-display text-sm font-semibold uppercase tracking-[0.25em] text-teal-600 dark:text-teal-400">
                About
              </h2>
              <span className="h-px flex-1 bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" />
            </div>
            <div className="mt-6 rounded-3xl border border-[var(--resume-card-border)] bg-[var(--resume-card)] p-8 shadow-xl shadow-slate-900/5 backdrop-blur-sm">
              <p className="text-lg leading-relaxed text-[var(--resume-muted)]">{summary}</p>
            </div>
          </section>
        ) : null}

        {experience.length > 0 ? (
          <section className="animate-rise">
            <h2 className="font-display text-center text-2xl font-bold text-[var(--resume-fg)] sm:text-left sm:text-3xl">
              Experience
            </h2>
            <div className="relative mt-10 space-y-10 pl-0 sm:pl-8">
              <div className="absolute left-[11px] top-2 hidden h-[calc(100%-1rem)] w-0.5 bg-gradient-to-b from-teal-500 via-cyan-500/50 to-violet-500/50 sm:block" aria-hidden />
              {experience.map((job, i) => (
                <article
                  key={job.id}
                  className="relative rounded-2xl border border-[var(--resume-card-border)] bg-[var(--resume-card)] p-6 shadow-lg transition hover:border-teal-500/20 hover:shadow-xl"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="absolute -left-8 top-8 hidden h-4 w-4 rounded-full border-4 border-[var(--resume-bg)] bg-teal-500 shadow-[0_0_12px_rgba(45,212,191,0.8)] sm:block" aria-hidden />
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-[var(--resume-fg)]">{job.title}</h3>
                      <p className="mt-1 text-teal-600 dark:text-teal-400">{job.company}</p>
                      {job.location ? (
                        <p className="mt-1 text-sm text-[var(--resume-muted)]">{job.location}</p>
                      ) : null}
                    </div>
                    <time className="rounded-full bg-teal-500/10 px-3 py-1 text-xs font-medium text-teal-700 dark:text-teal-300">
                      {job.start}
                      {job.start || job.end ? " — " : ""}
                      {job.end || "Present"}
                    </time>
                  </div>
                  {job.bullets.length > 0 ? (
                    <ul className="mt-5 space-y-2 border-t border-[var(--resume-card-border)] pt-5">
                      {job.bullets.map((b, j) => (
                        <li key={j} className="flex gap-3 text-[var(--resume-muted)]">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-teal-400 to-violet-500" />
                          <span className="leading-relaxed">{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {education.length > 0 ? (
          <section className="animate-rise">
            <h2 className="font-display text-2xl font-bold text-[var(--resume-fg)] sm:text-3xl">
              Education
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {education.map((e) => (
                <div
                  key={e.id}
                  className="group rounded-2xl border border-[var(--resume-card-border)] bg-gradient-to-br from-[var(--resume-card)] to-transparent p-6 transition hover:border-violet-500/20"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z" />
                    </svg>
                  </div>
                  <h3 className="mt-4 font-semibold text-[var(--resume-fg)]">{e.school}</h3>
                  <p className="mt-1 text-teal-600 dark:text-teal-400">
                    {e.degree}
                    {e.field ? ` · ${e.field}` : ""}
                  </p>
                  <p className="mt-2 text-sm text-[var(--resume-muted)]">
                    {e.start}
                    {e.start || e.end ? " — " : ""}
                    {e.end}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {skills.length > 0 ? (
          <section className="animate-rise">
            <h2 className="font-display text-2xl font-bold text-[var(--resume-fg)] sm:text-3xl">
              Skills
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              {skills.map((s) => (
                <span
                  key={s}
                  className="skill-chip rounded-full border border-teal-500/20 bg-gradient-to-r from-teal-500/10 to-violet-500/10 px-5 py-2.5 text-sm font-medium text-[var(--resume-fg)] shadow-sm backdrop-blur-sm"
                >
                  {s}
                </span>
              ))}
            </div>
          </section>
        ) : null}

        {projects.length > 0 ? (
          <section className="animate-rise">
            <h2 className="font-display text-2xl font-bold text-[var(--resume-fg)] sm:text-3xl">
              Projects
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="overflow-hidden rounded-2xl border border-[var(--resume-card-border)] bg-[var(--resume-card)] shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
                >
                  <div className="h-2 bg-gradient-to-r from-teal-500 via-cyan-500 to-violet-500" />
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-[var(--resume-fg)]">{p.name}</h3>
                    {p.description ? (
                      <p className="mt-2 text-sm leading-relaxed text-[var(--resume-muted)]">
                        {p.description}
                      </p>
                    ) : null}
                    {p.link ? (
                      <p className="mt-3 truncate text-sm font-medium text-teal-600 dark:text-teal-400">
                        {p.link}
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {certifications.length > 0 ? (
          <section className="animate-rise">
            <h2 className="font-display text-2xl font-bold text-[var(--resume-fg)] sm:text-3xl">
              Certifications
            </h2>
            <ul className="mt-8 space-y-4">
              {certifications.map((c) => (
                <li
                  key={c.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--resume-card-border)] bg-[var(--resume-card)] px-6 py-4"
                >
                  <div>
                    <p className="font-medium text-[var(--resume-fg)]">{c.name}</p>
                    {c.issuer ? (
                      <p className="text-sm text-[var(--resume-muted)]">{c.issuer}</p>
                    ) : null}
                  </div>
                  {c.date ? (
                    <span className="rounded-lg bg-slate-500/10 px-3 py-1 text-xs font-medium text-[var(--resume-muted)]">
                      {c.date}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <footer className="border-t border-[var(--resume-card-border)] pt-12 text-center text-sm text-[var(--resume-muted)]">
          <p>Built with Resumé Studio · {name}</p>
        </footer>
      </div>
    </div>
  );
}
