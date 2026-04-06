"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ResumeWebPage } from "@/components/resume-web-page";
import { useResumeStore } from "@/lib/store";

export default function ResumeSitePage() {
  const resume = useResumeStore((s) => s.resume);
  const router = useRouter();

  const hasContent =
    Boolean(resume.personal.fullName?.trim()) ||
    Boolean(resume.summary?.trim()) ||
    resume.experience.length > 0 ||
    resume.education.length > 0 ||
    resume.skills.length > 0 ||
    resume.projects.length > 0 ||
    resume.certifications.length > 0;

  useEffect(() => {
    if (!hasContent) {
      router.replace("/parser");
    }
  }, [hasContent, router]);

  if (!hasContent) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center px-4 text-center">
        <p className="text-[var(--muted)]">Loading…</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <ResumeWebPage resume={resume} editHref="/builder" showToolbar />
      <div className="border-t border-[var(--resume-card-border)] bg-[var(--resume-bg)] py-8 text-center">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--resume-card-border)] bg-[var(--resume-card)] px-6 py-2.5 text-sm font-medium text-[var(--resume-fg)] shadow-sm transition hover:border-teal-500/30"
        >
          ← Back to dashboard
        </Link>
      </div>
    </div>
  );
}
