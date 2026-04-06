"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { ResumeWebPage } from "@/components/resume-web-page";
import { useResumeStore } from "@/lib/store";
import { slugify } from "@/lib/types";

export default function PublicProfilePage() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const resume = useResumeStore((s) => s.resume);

  const effectiveSlug =
    resume.profileSlug?.trim() || slugify(resume.personal.fullName || "");
  const matches = slug && effectiveSlug === slug;

  if (!matches) {
    return (
      <PageShell>
        <div className="mx-auto max-w-lg space-y-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center shadow-xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 text-2xl">
            ◎
          </div>
          <h1 className="font-display text-2xl font-bold text-[var(--foreground)]">
            Profile not linked
          </h1>
          <p className="text-[var(--muted)]">
            This URL does not match your saved profile slug or name. Set the path in the builder,
            or use the link generated from your name.
          </p>
          <Link
            href="/builder"
            className="inline-flex rounded-2xl bg-gradient-to-r from-teal-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-lg"
          >
            Go to builder
          </Link>
        </div>
      </PageShell>
    );
  }

  return <ResumeWebPage resume={resume} editHref="/builder" showToolbar />;
}
