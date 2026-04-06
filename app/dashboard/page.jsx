import Link from "next/link";
import { GridPattern } from "@/components/decorative/grid-pattern";
import { MeshBackground } from "@/components/decorative/mesh-background";
import { PageShell } from "@/components/page-shell";

const cards = [
  {
    href: "/builder",
    title: "Resume builder",
    description: "Manual input with multi-step forms, live preview, PDF download, and a web profile.",
    gradient: "from-teal-500 to-cyan-600",
    glow: "shadow-teal-500/30",
  },
  {
    href: "/parser",
    title: "Upload resume",
    description: "Import PDF, Word, or an image — we open a full profile page from your content.",
    gradient: "from-violet-600 to-fuchsia-600",
    glow: "shadow-violet-500/30",
  },
  {
    href: "/ats",
    title: "Tracker check",
    description: "Score section depth, keyword overlap, formatting, and length with clear next steps.",
    gradient: "from-amber-500 to-orange-600",
    glow: "shadow-amber-500/25",
  },
];

export default function DashboardPage() {
  return (
    <PageShell>
      <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-xl sm:p-10">
        <MeshBackground className="opacity-50" />
        <GridPattern className="opacity-40" />
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Workspace
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Dashboard
          </h1>
          <p className="mt-3 max-w-2xl text-[var(--muted)]">
            Pick a workflow. Everything saves in this browser so you can iterate quickly.
          </p>
        </div>
      </div>

      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {cards.map((c) => (
          <li key={c.href}>
            <Link
              href={c.href}
              className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-lg transition hover:-translate-y-1 hover:shadow-2xl ${c.glow}`}
            >
              <div
                className={`h-2 bg-gradient-to-r ${c.gradient}`}
                aria-hidden
              />
              <div className="flex flex-1 flex-col p-6">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${c.gradient} text-2xl text-white shadow-lg`}
                >
                  →
                </div>
                <h2 className="mt-5 font-display text-lg font-semibold text-[var(--foreground)]">
                  {c.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                  {c.description}
                </p>
                <span className="mt-5 text-sm font-semibold text-[var(--accent)]">
                  Open →
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-12 rounded-3xl border border-dashed border-teal-500/30 bg-teal-500/[0.03] p-8 text-center">
        <p className="text-sm text-[var(--muted)]">
          Want to see your public page?{" "}
          <Link href="/resume-site" className="font-semibold text-[var(--accent)] hover:underline">
            Open live resume site
          </Link>
        </p>
      </div>
    </PageShell>
  );
}
