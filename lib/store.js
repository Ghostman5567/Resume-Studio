import { create } from "zustand";
import { persist } from "zustand/middleware";
import { emptyResume, slugify } from "./types";

export const useResumeStore = create(
  persist(
    (set, get) => ({
      resume: emptyResume(),
      setPersonal: (patch) =>
        set((s) => ({
          resume: {
            ...s.resume,
            personal: { ...s.resume.personal, ...patch },
          },
        })),
      setSummary: (summary) =>
        set((s) => ({ resume: { ...s.resume, summary } })),
      setEducation: (education) =>
        set((s) => ({ resume: { ...s.resume, education } })),
      setExperience: (experience) =>
        set((s) => ({ resume: { ...s.resume, experience } })),
      setSkills: (skills) => set((s) => ({ resume: { ...s.resume, skills } })),
      setProjects: (projects) =>
        set((s) => ({ resume: { ...s.resume, projects } })),
      setCertifications: (certifications) =>
        set((s) => ({ resume: { ...s.resume, certifications } })),
      setProfileSlug: (profileSlug) =>
        set((s) => ({ resume: { ...s.resume, profileSlug } })),
      loadResume: (data) => set({ resume: data }),
      reset: () => set({ resume: emptyResume() }),
      syncSlugFromName: () => {
        const name = get().resume.personal.fullName;
        if (name)
          set((s) => ({
            resume: { ...s.resume, profileSlug: slugify(name) },
          }));
      },
    }),
    { name: "resume-platform-data" }
  )
);
