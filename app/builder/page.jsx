"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { DownloadPdfButton } from "@/components/download-pdf-button";
import { PageShell } from "@/components/page-shell";
import { ResumePreview } from "@/components/resume-preview";
import { useResumeStore } from "@/lib/store";
import { slugify } from "@/lib/types";

const STEPS = [
  "Profile",
  "Education",
  "Experience",
  "Skills",
  "Projects & certs",
  "Review",
];

function uid() {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export default function BuilderPage() {
  const resume = useResumeStore((s) => s.resume);
  const setPersonal = useResumeStore((s) => s.setPersonal);
  const setSummary = useResumeStore((s) => s.setSummary);
  const setEducation = useResumeStore((s) => s.setEducation);
  const setExperience = useResumeStore((s) => s.setExperience);
  const setSkills = useResumeStore((s) => s.setSkills);
  const setProjects = useResumeStore((s) => s.setProjects);
  const setCertifications = useResumeStore((s) => s.setCertifications);
  const setProfileSlug = useResumeStore((s) => s.setProfileSlug);
  const syncSlugFromName = useResumeStore((s) => s.syncSlugFromName);

  const [step, setStep] = useState(0);
  const [skillInput, setSkillInput] = useState("");

  const profileHref = useMemo(() => {
    const slug = resume.profileSlug || slugify(resume.personal.fullName || "profile");
    return `/profile/${slug}`;
  }, [resume.profileSlug, resume.personal.fullName]);

  function addEducation() {
    const row = {
      id: uid(),
      school: "",
      degree: "",
      field: "",
      start: "",
      end: "",
    };
    setEducation([...resume.education, row]);
  }

  function addExperience() {
    const row = {
      id: uid(),
      company: "",
      title: "",
      location: "",
      start: "",
      end: "",
      bullets: [],
    };
    setExperience([...resume.experience, row]);
  }

  function addProject() {
    const row = { id: uid(), name: "", description: "", link: "" };
    setProjects([...resume.projects, row]);
  }

  function addCert() {
    const row = { id: uid(), name: "", issuer: "", date: "" };
    setCertifications([...resume.certifications, row]);
  }

  return (
    <PageShell>
    <div className="relative grid gap-10 lg:grid-cols-[1fr_minmax(280px,380px)] lg:items-start">
      <div
        className="pointer-events-none absolute -left-24 top-0 h-56 w-56 rounded-full bg-gradient-to-br from-teal-400/20 to-violet-500/20 blur-3xl"
        aria-hidden
      />
      <div className="relative space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Build
          </p>
          <h1 className="font-display text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
            Resume builder
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Complete each step. Your preview updates as you go.
          </p>
        </div>

        <ol className="flex flex-wrap gap-2" aria-label="Steps">
          {STEPS.map((label, i) => (
            <li key={label}>
              <button
                type="button"
                onClick={() => setStep(i)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  step === i
                    ? "bg-[var(--foreground)] text-[var(--background)]"
                    : "bg-[var(--surface)] text-[var(--muted)] ring-1 ring-[var(--border)] hover:text-[var(--foreground)]"
                }`}
              >
                {i + 1}. {label}
              </button>
            </li>
          ))}
        </ol>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl shadow-slate-900/5 ring-1 ring-[var(--foreground)]/[0.04]">
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-[var(--foreground)]">Profile</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="text-[var(--muted)]">Full name</span>
                  <input
                    className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[var(--foreground)]"
                    value={resume.personal.fullName}
                    onChange={(e) => setPersonal({ fullName: e.target.value })}
                  />
                </label>
                <label className="block text-sm">
                  <span className="text-[var(--muted)]">Headline</span>
                  <input
                    className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[var(--foreground)]"
                    value={resume.personal.headline}
                    onChange={(e) => setPersonal({ headline: e.target.value })}
                  />
                </label>
                <label className="block text-sm">
                  <span className="text-[var(--muted)]">Email</span>
                  <input
                    type="email"
                    autoComplete="email"
                    className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[var(--foreground)]"
                    value={resume.personal.email}
                    onChange={(e) => setPersonal({ email: e.target.value })}
                  />
                </label>
                <label className="block text-sm">
                  <span className="text-[var(--muted)]">Phone</span>
                  <input
                    className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[var(--foreground)]"
                    value={resume.personal.phone}
                    onChange={(e) => setPersonal({ phone: e.target.value })}
                  />
                </label>
                <label className="block text-sm sm:col-span-2">
                  <span className="text-[var(--muted)]">Location</span>
                  <input
                    className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[var(--foreground)]"
                    value={resume.personal.location}
                    onChange={(e) => setPersonal({ location: e.target.value })}
                  />
                </label>
                <label className="block text-sm">
                  <span className="text-[var(--muted)]">Website</span>
                  <input
                    className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[var(--foreground)]"
                    value={resume.personal.website}
                    onChange={(e) => setPersonal({ website: e.target.value })}
                  />
                </label>
                <label className="block text-sm">
                  <span className="text-[var(--muted)]">LinkedIn</span>
                  <input
                    className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[var(--foreground)]"
                    value={resume.personal.linkedin}
                    onChange={(e) => setPersonal({ linkedin: e.target.value })}
                  />
                </label>
              </div>
              <label className="block text-sm">
                <span className="text-[var(--muted)]">Professional summary</span>
                <textarea
                  rows={5}
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-[var(--foreground)]"
                  value={resume.summary}
                  onChange={(e) => setSummary(e.target.value)}
                />
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => syncSlugFromName()}
                  className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--foreground)]/5"
                >
                  Generate profile URL from name
                </button>
              </div>
              <label className="block text-sm">
                <span className="text-[var(--muted)]">Public profile path</span>
                <input
                  className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 font-mono text-sm text-[var(--foreground)]"
                  value={resume.profileSlug || slugify(resume.personal.fullName || "")}
                  onChange={(e) =>
                    setProfileSlug(slugify(e.target.value || "profile"))
                  }
                  placeholder="your-name"
                />
              </label>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold text-[var(--foreground)]">Education</h2>
                <button
                  type="button"
                  onClick={addEducation}
                  className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  Add school
                </button>
              </div>
              {resume.education.length === 0 ? (
                <p className="text-sm text-[var(--muted)]">No entries yet.</p>
              ) : (
                <ul className="space-y-6">
                  {resume.education.map((e, idx) => (
                    <li
                      key={e.id}
                      className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
                    >
                      <div className="mb-3 flex justify-between">
                        <span className="text-xs font-medium text-[var(--muted)]">
                          School {idx + 1}
                        </span>
                        <button
                          type="button"
                          className="text-xs text-red-600 hover:underline"
                          onClick={() =>
                            setEducation(resume.education.filter((x) => x.id !== e.id))
                          }
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Field
                          label="School"
                          value={e.school}
                          onChange={(v) => {
                            const next = [...resume.education];
                            next[idx] = { ...e, school: v };
                            setEducation(next);
                          }}
                        />
                        <Field
                          label="Degree"
                          value={e.degree}
                          onChange={(v) => {
                            const next = [...resume.education];
                            next[idx] = { ...e, degree: v };
                            setEducation(next);
                          }}
                        />
                        <Field
                          label="Field"
                          value={e.field}
                          onChange={(v) => {
                            const next = [...resume.education];
                            next[idx] = { ...e, field: v };
                            setEducation(next);
                          }}
                        />
                        <Field
                          label="Start"
                          value={e.start}
                          onChange={(v) => {
                            const next = [...resume.education];
                            next[idx] = { ...e, start: v };
                            setEducation(next);
                          }}
                        />
                        <Field
                          label="End"
                          value={e.end}
                          onChange={(v) => {
                            const next = [...resume.education];
                            next[idx] = { ...e, end: v };
                            setEducation(next);
                          }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold text-[var(--foreground)]">Experience</h2>
                <button
                  type="button"
                  onClick={addExperience}
                  className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  Add role
                </button>
              </div>
              {resume.experience.length === 0 ? (
                <p className="text-sm text-[var(--muted)]">No roles yet.</p>
              ) : (
                <ul className="space-y-6">
                  {resume.experience.map((x, idx) => (
                    <li
                      key={x.id}
                      className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
                    >
                      <div className="mb-3 flex justify-between">
                        <span className="text-xs font-medium text-[var(--muted)]">
                          Role {idx + 1}
                        </span>
                        <button
                          type="button"
                          className="text-xs text-red-600 hover:underline"
                          onClick={() =>
                            setExperience(resume.experience.filter((r) => r.id !== x.id))
                          }
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Field
                          label="Company"
                          value={x.company}
                          onChange={(v) => {
                            const next = [...resume.experience];
                            next[idx] = { ...x, company: v };
                            setExperience(next);
                          }}
                        />
                        <Field
                          label="Title"
                          value={x.title}
                          onChange={(v) => {
                            const next = [...resume.experience];
                            next[idx] = { ...x, title: v };
                            setExperience(next);
                          }}
                        />
                        <Field
                          label="Location"
                          value={x.location}
                          onChange={(v) => {
                            const next = [...resume.experience];
                            next[idx] = { ...x, location: v };
                            setExperience(next);
                          }}
                        />
                        <Field
                          label="Start"
                          value={x.start}
                          onChange={(v) => {
                            const next = [...resume.experience];
                            next[idx] = { ...x, start: v };
                            setExperience(next);
                          }}
                        />
                        <Field
                          label="End"
                          value={x.end}
                          onChange={(v) => {
                            const next = [...resume.experience];
                            next[idx] = { ...x, end: v };
                            setExperience(next);
                          }}
                        />
                      </div>
                      <label className="mt-3 block text-sm">
                        <span className="text-[var(--muted)]">Bullets (one per line)</span>
                        <textarea
                          rows={4}
                          className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--foreground)]"
                          value={x.bullets.join("\n")}
                          onChange={(e) => {
                            const bullets = e.target.value
                              .split("\n")
                              .map((b) => b.trim())
                              .filter(Boolean);
                            const next = [...resume.experience];
                            next[idx] = { ...x, bullets };
                            setExperience(next);
                          }}
                        />
                      </label>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-[var(--foreground)]">Skills</h2>
              <p className="text-sm text-[var(--muted)]">
                Add skills one at a time, or paste a comma-separated list.
              </p>
              <div className="flex flex-wrap gap-2">
                {resume.skills.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--foreground)]/10 px-3 py-1 text-xs font-medium text-[var(--foreground)]"
                  >
                    {s}
                    <button
                      type="button"
                      className="text-[var(--muted)] hover:text-red-600"
                      aria-label={`Remove ${s}`}
                      onClick={() =>
                        setSkills(resume.skills.filter((k) => k !== s))
                      }
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)]"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  placeholder="Type a skill and press Add"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      const v = skillInput.trim();
                      if (v && !resume.skills.includes(v)) {
                        setSkills([...resume.skills, v]);
                        setSkillInput("");
                      }
                    }
                  }}
                />
                <button
                  type="button"
                  className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white"
                  onClick={() => {
                    const v = skillInput.trim();
                    if (v && !resume.skills.includes(v)) {
                      setSkills([...resume.skills, v]);
                      setSkillInput("");
                    }
                  }}
                >
                  Add
                </button>
              </div>
              <button
                type="button"
                className="text-sm font-medium text-[var(--accent)] hover:underline"
                onClick={() => {
                  const parts = skillInput
                    .split(/[,;]/)
                    .map((p) => p.trim())
                    .filter(Boolean);
                  const merged = [...new Set([...resume.skills, ...parts])];
                  setSkills(merged);
                  setSkillInput("");
                }}
              >
                Import from comma-separated input
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-[var(--foreground)]">Projects</h2>
                  <button
                    type="button"
                    onClick={addProject}
                    className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Add project
                  </button>
                </div>
                {resume.projects.length === 0 ? (
                  <p className="text-sm text-[var(--muted)]">No projects yet.</p>
                ) : (
                  <ul className="space-y-4">
                    {resume.projects.map((p, idx) => (
                      <li
                        key={p.id}
                        className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
                      >
                        <div className="mb-2 flex justify-end">
                          <button
                            type="button"
                            className="text-xs text-red-600 hover:underline"
                            onClick={() =>
                              setProjects(resume.projects.filter((x) => x.id !== p.id))
                            }
                          >
                            Remove
                          </button>
                        </div>
                        <div className="grid gap-3">
                          <Field
                            label="Name"
                            value={p.name}
                            onChange={(v) => {
                              const next = [...resume.projects];
                              next[idx] = { ...p, name: v };
                              setProjects(next);
                            }}
                          />
                          <label className="block text-sm">
                            <span className="text-[var(--muted)]">Description</span>
                            <textarea
                              rows={2}
                              className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--foreground)]"
                              value={p.description}
                              onChange={(e) => {
                                const next = [...resume.projects];
                                next[idx] = { ...p, description: e.target.value };
                                setProjects(next);
                              }}
                            />
                          </label>
                          <Field
                            label="Link"
                            value={p.link}
                            onChange={(v) => {
                              const next = [...resume.projects];
                              next[idx] = { ...p, link: v };
                              setProjects(next);
                            }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-[var(--foreground)]">
                    Certifications
                  </h2>
                  <button
                    type="button"
                    onClick={addCert}
                    className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Add certification
                  </button>
                </div>
                {resume.certifications.length === 0 ? (
                  <p className="text-sm text-[var(--muted)]">No certifications yet.</p>
                ) : (
                  <ul className="space-y-4">
                    {resume.certifications.map((c, idx) => (
                      <li
                        key={c.id}
                        className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
                      >
                        <div className="mb-2 flex justify-end">
                          <button
                            type="button"
                            className="text-xs text-red-600 hover:underline"
                            onClick={() =>
                              setCertifications(
                                resume.certifications.filter((x) => x.id !== c.id)
                              )
                            }
                          >
                            Remove
                          </button>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <Field
                            label="Name"
                            value={c.name}
                            onChange={(v) => {
                              const next = [...resume.certifications];
                              next[idx] = { ...c, name: v };
                              setCertifications(next);
                            }}
                          />
                          <Field
                            label="Issuer"
                            value={c.issuer}
                            onChange={(v) => {
                              const next = [...resume.certifications];
                              next[idx] = { ...c, issuer: v };
                              setCertifications(next);
                            }}
                          />
                          <Field
                            label="Date"
                            value={c.date}
                            onChange={(v) => {
                              const next = [...resume.certifications];
                              next[idx] = { ...c, date: v };
                              setCertifications(next);
                            }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-[var(--foreground)]">Review</h2>
              <p className="text-sm text-[var(--muted)]">
                Export a PDF or open your public profile. The profile uses data saved in this
                browser.
              </p>
              <div className="flex flex-wrap gap-3">
                <DownloadPdfButton resume={resume} />
                <Link
                  href="/resume-site"
                  className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-teal-600 to-cyan-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-teal-500/20 hover:brightness-110"
                >
                  View live resume site
                </Link>
                <Link
                  href={profileHref}
                  className="inline-flex items-center justify-center rounded-lg border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--foreground)] hover:bg-[var(--foreground)]/5"
                >
                  Shareable URL
                </Link>
              </div>
            </div>
          )}

          <div className="mt-8 flex justify-between border-t border-[var(--border)] pt-6">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="rounded-lg px-4 py-2 text-sm font-medium text-[var(--muted)] disabled:opacity-40"
            >
              Back
            </button>
            <button
              type="button"
              disabled={step === STEPS.length - 1}
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
              className="rounded-lg bg-[var(--foreground)] px-4 py-2 text-sm font-semibold text-[var(--background)] disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <aside className="relative lg:sticky lg:top-24">
        <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-500/10 blur-2xl" aria-hidden />
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
          Live preview
        </p>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-lg">
          <ResumePreview resume={resume} />
        </div>
      </aside>
    </div>
    </PageShell>
  );
}

function Field({ label, value, onChange }) {
  return (
    <label className="block text-sm">
      <span className="text-[var(--muted)]">{label}</span>
      <input
        className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-[var(--foreground)]"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
