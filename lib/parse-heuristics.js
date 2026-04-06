import { emptyResume } from "./types";

function linesFromText(text) {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
}

/** Very lightweight structure guess from plain text (upload pipeline). */
export function structureFromPlainText(raw) {
  const resume = emptyResume();
  const lines = linesFromText(raw);
  if (lines.length === 0) return resume;

  const emailLine = lines.find((l) => /\S+@\S+\.\S+/.test(l));
  if (emailLine) {
    const email = emailLine.match(/\S+@\S+\.\S+/)?.[0] ?? "";
    resume.personal.email = email;
    resume.personal.fullName = lines[0] === emailLine ? "Candidate" : lines[0];
  } else {
    resume.personal.fullName = lines[0];
  }

  const phone = raw.match(/\b\+?\d[\d\s().-]{8,}\b/);
  if (phone) resume.personal.phone = phone[0].trim();

  const lowerBlocks = raw.toLowerCase();
  let summaryStart = 1;
  for (let i = 1; i < Math.min(lines.length, 6); i++) {
    if (lines[i].length > 80) {
      resume.summary = lines.slice(i, i + 3).join(" ");
      summaryStart = i + 3;
      break;
    }
  }

  const skillSectionIdx = lines.findIndex((l) =>
    /^(skills|technical skills|core competencies)$/i.test(l)
  );
  if (skillSectionIdx >= 0) {
    const chunk = lines.slice(skillSectionIdx + 1, skillSectionIdx + 8).join(" ");
    resume.skills = chunk
      .split(/[,•|]/)
      .map((s) => s.trim())
      .filter((s) => s.length > 1 && s.length < 40)
      .slice(0, 24);
  }

  const eduIdx = lines.findIndex((l) => /^(education|academic)$/i.test(l));
  if (eduIdx >= 0) {
    const school = lines[eduIdx + 1] ?? "";
    const degree = lines[eduIdx + 2] ?? "";
    if (school) {
      resume.education.push({
        id: crypto.randomUUID(),
        school,
        degree: degree || "Program",
        field: "",
        start: "",
        end: "",
      });
    }
  }

  const expIdx = lines.findIndex((l) =>
    /^(experience|work experience|employment)$/i.test(l)
  );
  if (expIdx >= 0) {
    const company = lines[expIdx + 1] ?? "";
    const title = lines[expIdx + 2] ?? "";
    if (company) {
      resume.experience.push({
        id: crypto.randomUUID(),
        company,
        title: title || "Role",
        location: "",
        start: "",
        end: "",
        bullets: lines
          .slice(expIdx + 3, expIdx + 8)
          .filter((l) => /^[-•*]/.test(l) || l.length > 20),
      });
    }
  }

  if (!resume.summary && summaryStart < lines.length) {
    resume.summary = lines.slice(summaryStart, summaryStart + 4).join(" ");
  }

  if (!lowerBlocks.includes("skill") && resume.skills.length === 0) {
    const maybeSkills = lines.find(
      (l) => l.includes(",") && l.length < 200 && l.split(",").length >= 3
    );
    if (maybeSkills) {
      resume.skills = maybeSkills.split(",").map((s) => s.trim()).slice(0, 20);
    }
  }

  return resume;
}
