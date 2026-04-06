import Link from "next/link";
import { GridPattern } from "@/components/decorative/grid-pattern";
import { MeshBackground } from "@/components/decorative/mesh-background";
import { PageShell } from "@/components/page-shell";

const features = [
  {
    title: "Manual builder",
    desc: "Step through your story with a live preview, structured sections, and a polished export.",
    gradient: "from-teal-500/20 to-cyan-500/5",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.25}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
      </svg>
    ),
  },
  {
    title: "Upload & structure",
    desc: "Drop a PDF, Word file, or screenshot — we OCR images and open a full-screen profile page.",
    gradient: "from-violet-500/20 to-fuchsia-500/5",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.25}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
      </svg>
    ),
  },
  {
    title: "Tracker readiness",
    desc: "See how your document scores on sections, keywords, length, and formatting signals.",
    gradient: "from-amber-500/15 to-orange-500/5",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.25}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v8.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125v-8.25zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <PageShell className="!pb-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] shadow-2xl shadow-teal-900/10">
        <MeshBackground className="opacity-70" />
        <GridPattern />
        <div className="relative z-10 grid gap-12 p-8 sm:p-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-teal-700 dark:text-teal-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-400" />
              Resumé Studio
            </p>
            <h1 className="mt-6 font-display text-balance text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Resumes that shine—on screen and in hiring pipelines.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
              Build from scratch, import a file into a gorgeous profile page, and tune how your
              resume reads in applicant tracking workflows—all in one polished workspace.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-teal-600 to-cyan-600 px-8 py-3.5 text-sm font-semibold text-white shadow-xl shadow-teal-500/25 transition hover:brightness-110"
              >
                Open dashboard
              </Link>
              <Link
                href="/resume-site"
                className="inline-flex items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-8 py-3.5 text-sm font-semibold text-[var(--foreground)] shadow-sm transition hover:border-teal-500/30 hover:shadow-md"
              >
                View live site
              </Link>
            </div>
            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[var(--muted)]">
              {["Mobile-first", "PDF export", "Instant profile page"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-teal-500/15 text-teal-600 dark:text-teal-400">
                    ✓
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-teal-500/10 via-violet-500/10 to-transparent blur-xl" aria-hidden />
            <div className="relative rounded-3xl border border-[var(--border)] bg-[var(--background)]/80 p-8 shadow-inner backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                Flow
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-[var(--foreground)]">
                Three paths, one brand
              </h2>
              <ol className="mt-8 space-y-4">
                {[
                  "Guided builder with live preview",
                  "Upload → instant profile website",
                  "Tracker check with clear next steps",
                ].map((t, i) => (
                  <li
                    key={t}
                    className="flex gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition hover:border-teal-500/20"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-[var(--muted)]">{t}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-20" aria-labelledby="features-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="features-heading"
              className="font-display text-3xl font-bold text-[var(--foreground)]"
            >
              What you can do
            </h2>
            <p className="mt-2 text-[var(--muted)]">Designed to feel premium, not busy.</p>
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <article
              key={f.title}
              className={`group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-gradient-to-br ${f.gradient} p-[1px] shadow-lg transition hover:shadow-xl`}
            >
              <div className="h-full rounded-[1.4rem] bg-[var(--surface)] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--foreground)]/5 text-teal-600 transition group-hover:scale-105 group-hover:bg-teal-500/10 dark:text-teal-400">
                  {f.icon}
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-[var(--foreground)]">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{f.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative mt-20 overflow-hidden rounded-[2rem] border border-[var(--border)] p-10 text-center shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-teal-900/90 to-violet-950 dark:from-slate-950 dark:via-teal-950/80" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40" />
        <div className="relative z-10">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Ready when you are
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-teal-100/80">
            Ship a resume and a shareable web profile in minutes.
          </p>
          <Link
            href="/parser"
            className="mt-8 inline-flex rounded-2xl bg-white px-8 py-3.5 text-sm font-semibold text-slate-900 shadow-lg transition hover:bg-teal-50"
          >
            Upload & generate site
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
