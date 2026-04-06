"use client";

import { useMemo, useState } from "react";
import { analyzeAts, resumeToPlainText } from "@/lib/ats";
import { GridPattern } from "@/components/decorative/grid-pattern";
import { MeshBackground } from "@/components/decorative/mesh-background";
import { PageShell } from "@/components/page-shell";
import { useResumeStore } from "@/lib/store";

export default function AtsPage() {
  const resume = useResumeStore((s) => s.resume);
  const [jobText, setJobText] = useState("");

  const jobKeywords = useMemo(() => {
    const tokens = jobText
      .toLowerCase()
      .split(/[^a-z0-9+#./]+/i)
      .map((t) => t.trim())
      .filter((t) => t.length > 2);
    const stop = new Set([
      "and",
      "the",
      "for",
      "with",
      "you",
      "our",
      "are",
      "will",
      "this",
      "that",
      "from",
      "have",
      "has",
      "your",
    ]);
    const scored = new Map();
    for (const t of tokens) {
      if (stop.has(t)) continue;
      scored.set(t, (scored.get(t) ?? 0) + 1);
    }
    return [...scored.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 24)
      .map(([w]) => w);
  }, [jobText]);

  const fullText = useMemo(() => resumeToPlainText(resume), [resume]);

  const result = useMemo(
    () =>
      analyzeAts({
        fullText,
        summary: resume.summary,
        experienceCount: resume.experience.length,
        educationCount: resume.education.length,
        skillsCount: resume.skills.length,
        hasEmail: Boolean(resume.personal.email?.trim()),
        jobKeywords,
      }),
    [
      fullText,
      resume.summary,
      resume.experience.length,
      resume.education.length,
      resume.skills.length,
      resume.personal.email,
      jobKeywords,
    ]
  );

  return (
    <PageShell>
    <div className="space-y-10">
      <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-xl sm:p-10">
        <MeshBackground className="opacity-50" />
        <GridPattern className="opacity-30" />
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Analysis
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
            Tracker readiness
          </h1>
          <p className="mt-3 max-w-2xl text-[var(--muted)]">
            Section coverage, optional keyword overlap with a job description, formatting
            heuristics, and length. Use it as a checklist—not a verdict.
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <label className="block">
            <span className="text-sm font-medium text-[var(--foreground)]">
              Job description (optional)
            </span>
            <textarea
              rows={8}
              className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--foreground)] shadow-inner ring-1 ring-[var(--foreground)]/[0.03] focus:border-teal-500/50 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              placeholder="Paste a posting to compare frequent terms against your resume text."
              value={jobText}
              onChange={(e) => setJobText(e.target.value)}
            />
          </label>

          <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-lg ring-1 ring-[var(--foreground)]/[0.03]">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--muted)]">
              Suggestions
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-[var(--foreground)]">
              {result.suggestions.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
            {result.missingKeywords.length > 0 ? (
              <div className="mt-6">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                  Terms from posting not found in resume text
                </h3>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {result.missingKeywords.join(", ")}
                </p>
              </div>
            ) : null}
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28">
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--surface)] to-teal-500/5 p-6 text-center shadow-lg">
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-teal-500/10 blur-2xl" aria-hidden />
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
              Composite score
            </p>
            <div
              className="relative mx-auto mt-6 h-44 w-44"
              role="img"
              aria-label={`Score ${result.score} out of 100`}
            >
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                <defs>
                  <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0d9488" />
                    <stop offset="100%" stopColor="#7c3aed" />
                  </linearGradient>
                </defs>
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="10"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="url(#scoreGrad)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${(result.score / 100) * 326.72} 326.72`}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="bg-gradient-to-br from-teal-600 to-violet-600 bg-clip-text font-display text-4xl font-bold text-transparent">
                  {result.score}
                </span>
                <span className="text-xs text-[var(--muted)]">/ 100</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-md">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
              Breakdown
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <Row label="Sections" value={result.breakdown.sections} />
              <Row label="Keywords" value={result.breakdown.keywords} />
              <Row label="Formatting" value={result.breakdown.formatting} />
              <Row label="Length" value={result.breakdown.length} />
            </dl>
          </div>
        </aside>
      </div>
    </div>
    </PageShell>
  );
}

function Row({ label, value }) {
  return (
    <div>
      <div className="flex justify-between text-[var(--foreground)]">
        <dt>{label}</dt>
        <dd className="font-semibold">{value}</dd>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-[var(--border)]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-teal-500 to-violet-500 transition-all"
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  );
}
