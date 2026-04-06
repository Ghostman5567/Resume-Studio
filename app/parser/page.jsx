"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { GridPattern } from "@/components/decorative/grid-pattern";
import { MeshBackground } from "@/components/decorative/mesh-background";
import { PageShell } from "@/components/page-shell";
import { ResumePreview } from "@/components/resume-preview";
import { useResumeStore } from "@/lib/store";
import { slugify } from "@/lib/types";

export default function ParserPage() {
  const router = useRouter();
  const loadResume = useResumeStore((s) => s.loadResume);
  const setProfileSlug = useResumeStore((s) => s.setProfileSlug);
  const resume = useResumeStore((s) => s.resume);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [ocrMode, setOcrMode] = useState(false);

  const onFile = useCallback(
    async (file) => {
      setError(null);
      if (!file) return;
      const isImage =
        file.type.startsWith("image/") ||
        /\.(png|jpe?g|webp|gif|bmp|tiff?)$/i.test(file.name);
      setOcrMode(isImage);
      setLoading(true);
      try {
        const fd = new FormData();
        fd.append("file", file);
        const res = await fetch("/api/parse", { method: "POST", body: fd });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error ?? "Upload failed.");
          return;
        }
        const parsed = data.resume;
        loadResume(parsed);
        setProfileSlug(slugify(parsed.personal.fullName || "profile"));
        router.push("/resume-site");
      } catch {
        setError("Network error. Try again.");
      } finally {
        setLoading(false);
        setOcrMode(false);
      }
    },
    [loadResume, router, setProfileSlug]
  );

  const onDrop = useCallback(
    (e) => {
      e.preventDefault();
      const f = e.dataTransfer.files?.[0];
      if (f) void onFile(f);
    },
    [onFile]
  );

  return (
    <div className="relative">
      <PageShell>
        <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-2xl shadow-teal-900/5">
          <MeshBackground className="opacity-60" />
          <GridPattern className="opacity-50" />
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Import
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
              Upload your resume
            </h1>
            <p className="mt-3 max-w-2xl text-[var(--muted)]">
              We extract text from PDF, Word, or image files (PNG, JPEG, WebP, and more) and open a
              full profile site instantly. Photos use on-device OCR on the server—use a clear scan
              for best results. Refine details anytime in the builder.
            </p>
          </div>
        </div>

        <div
          className="relative mt-10 overflow-hidden rounded-3xl border-2 border-dashed border-teal-500/30 bg-gradient-to-br from-teal-500/5 via-transparent to-violet-500/10 p-1 transition hover:border-teal-500/50"
          onDragOver={(e) => e.preventDefault()}
          onDrop={onDrop}
        >
          <div className="rounded-[1.35rem] bg-[var(--surface)]/90 p-10 text-center backdrop-blur-sm">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 shadow-lg shadow-teal-500/30">
              <svg
                className="h-8 w-8 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                />
              </svg>
            </div>
            <label className="mx-auto flex max-w-lg cursor-pointer flex-col items-center gap-2">
              <span className="text-lg font-semibold text-[var(--foreground)]">
                Drop a file here or browse
              </span>
              <span className="text-sm text-[var(--muted)]">
                PDF, DOCX, or images · text + OCR on the server
              </span>
              <input
                type="file"
                accept=".pdf,.docx,.png,.jpg,.jpeg,.webp,.gif,.bmp,.tiff,.tif,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,image/png,image/jpeg,image/webp,image/gif,image/bmp,image/tiff"
                className="sr-only"
                onChange={(e) => void onFile(e.target.files?.[0] ?? null)}
              />
              <span className="mt-4 inline-flex rounded-full bg-gradient-to-r from-teal-600 to-cyan-600 px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110">
                Choose file
              </span>
            </label>
            {loading ? (
              <div className="mt-6 flex items-center justify-center gap-2 text-sm text-[var(--muted)]">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-teal-500 border-t-transparent" />
                {ocrMode
                  ? "Scanning image (OCR) & building your page…"
                  : "Reading & building your page…"}
              </div>
            ) : null}
            {error ? (
              <p className="mt-4 text-sm text-red-600" role="alert">
                {error}
              </p>
            ) : null}
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-[var(--muted)]">
          After upload you land on your live resume site.{" "}
          <Link href="/resume-site" className="font-semibold text-[var(--accent)] hover:underline">
            Open it anytime
          </Link>
        </p>

        <section className="relative mt-16 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-lg">
          <div
            className="absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-gradient-to-br from-violet-500/10 to-transparent"
            aria-hidden
          />
          <h2 className="font-display text-lg font-semibold text-[var(--foreground)]">
            Workspace snapshot
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Data other tools read from this browser session.
          </p>
          <div className="mt-6 max-h-[28rem] overflow-auto rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
            <ResumePreview resume={resume} />
          </div>
        </section>
      </PageShell>
    </div>
  );
}
