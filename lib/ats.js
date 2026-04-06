const SECTION_WEIGHT = 0.35;
const KEYWORD_WEIGHT = 0.3;
const FORMAT_WEIGHT = 0.2;
const LENGTH_WEIGHT = 0.15;

const EXPECTED_SECTIONS = [
  "contact",
  "summary",
  "experience",
  "education",
  "skills",
];

function hasContactSignals(text, hasEmail) {
  const lower = text.toLowerCase();
  return (
    hasEmail ||
    /\b(linkedin|github|portfolio|http)\b/i.test(lower) ||
    /\b\d{3}[-.\s]?\d{3}[-.\s]?\d{4}\b/.test(text)
  );
}

function sectionScore(resume) {
  let hits = 0;
  if (hasContactSignals(resume.fullText, resume.hasEmail)) hits++;
  if (resume.summary.trim().length >= 40) hits++;
  if (resume.experienceCount > 0) hits++;
  if (resume.educationCount > 0) hits++;
  if (resume.skillsCount >= 3) hits++;
  return (hits / EXPECTED_SECTIONS.length) * 100;
}

function keywordScore(fullText, jobKeywords) {
  if (jobKeywords.length === 0) return 75;
  const lower = fullText.toLowerCase();
  const matched = jobKeywords.filter((k) =>
    lower.includes(k.toLowerCase().trim())
  ).length;
  return Math.min(100, (matched / jobKeywords.length) * 100 + 20);
}

function formattingScore(fullText) {
  let score = 100;
  if (fullText.includes("\t")) score -= 15;
  const weird = (fullText.match(/[^\x20-\x7E\n\r]/g) || []).length;
  if (weird > 20) score -= 10;
  if (fullText.length > 8000) score -= 15;
  if (fullText.split(/\n{3,}/).length > 15) score -= 10;
  return Math.max(0, score);
}

function lengthScore(charCount) {
  if (charCount < 400) return 40;
  if (charCount < 1200) return 70;
  if (charCount <= 6000) return 100;
  if (charCount <= 9000) return 85;
  return 60;
}

export function analyzeAts(input) {
  const sections = sectionScore(input);
  const keywords = keywordScore(input.fullText, input.jobKeywords);
  const formatting = formattingScore(input.fullText);
  const length = lengthScore(input.fullText.length);

  const score = Math.round(
    sections * SECTION_WEIGHT +
      keywords * KEYWORD_WEIGHT +
      formatting * FORMAT_WEIGHT +
      length * LENGTH_WEIGHT
  );

  const suggestions = [];
  if (sections < 70) {
    suggestions.push(
      "Add clear sections: contact details, a short professional summary, experience, education, and a skills list."
    );
  }
  if (!input.hasEmail) {
    suggestions.push("Include a professional email in your header or contact block.");
  }
  if (input.experienceCount === 0) {
    suggestions.push("Add at least one role with impact-focused bullet points.");
  }
  if (input.skillsCount < 5) {
    suggestions.push("Expand skills to match common terms in your target role.");
  }
  if (input.fullText.length < 800) {
    suggestions.push("Your document is quite short; add measurable outcomes where possible.");
  }
  if (input.fullText.length > 8500) {
    suggestions.push("Consider tightening length—many systems favor concise, scannable resumes.");
  }
  if (formatting < 85) {
    suggestions.push("Reduce special characters, excessive tabs, and large gaps between sections.");
  }

  const lower = input.fullText.toLowerCase();
  const missingKeywords = input.jobKeywords.filter(
    (k) => !lower.includes(k.toLowerCase().trim())
  );

  if (input.jobKeywords.length && missingKeywords.length) {
    suggestions.push(
      `Align phrasing with the role: weave in missing terms naturally where accurate.`
    );
  }

  return {
    score: Math.min(100, Math.max(0, score)),
    breakdown: {
      sections: Math.round(sections),
      keywords: Math.round(keywords),
      formatting: Math.round(formatting),
      length: Math.round(length),
    },
    suggestions: [...new Set(suggestions)].slice(0, 8),
    missingKeywords: missingKeywords.slice(0, 12),
  };
}

export function resumeToPlainText(resume) {
  const {
    personal,
    summary,
    education,
    experience,
    skills,
    projects,
    certifications,
  } = resume;
  const lines = [
    personal.fullName,
    personal.headline,
    personal.email,
    personal.phone,
    personal.location,
    personal.website,
    personal.linkedin,
    "",
    summary,
    "",
    "Education",
    ...education.flatMap((e) => [
      e.school,
      e.degree,
      e.field,
      `${e.start}–${e.end}`,
      "",
    ]),
    "Experience",
    ...experience.flatMap((x) => [
      x.company,
      x.title,
      x.location,
      `${x.start}–${x.end}`,
      ...x.bullets,
      "",
    ]),
    "Skills",
    skills.join(", "),
    "",
    "Projects",
    ...projects.flatMap((p) => [p.name, p.description, p.link, ""]),
    "Certifications",
    ...certifications.flatMap((c) => [c.name, c.issuer, c.date, ""]),
  ];
  return lines.filter(Boolean).join("\n");
}
