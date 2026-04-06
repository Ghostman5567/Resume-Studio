import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#0f172a",
    lineHeight: 1.45,
  },
  name: { fontSize: 20, fontWeight: 600, marginBottom: 4 },
  headline: { fontSize: 11, color: "#0d9488", marginBottom: 8 },
  contact: { fontSize: 9, color: "#64748b", marginBottom: 12 },
  sectionTitle: {
    fontSize: 9,
    fontWeight: 600,
    letterSpacing: 1,
    color: "#64748b",
    marginTop: 10,
    marginBottom: 6,
    textTransform: "uppercase",
  },
  body: { fontSize: 10, marginBottom: 8 },
  role: { fontSize: 10, fontWeight: 600 },
  meta: { fontSize: 8, color: "#64748b", marginBottom: 4 },
  bullet: { fontSize: 9, marginLeft: 8, marginBottom: 2 },
});

export function ResumePdfDocument({ resume }) {
  const { personal, summary, education, experience, skills, projects, certifications } =
    resume;

  const contactLine = [
    personal.email,
    personal.phone,
    personal.location,
    personal.website,
    personal.linkedin,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.name}>{personal.fullName || "Name"}</Text>
        {personal.headline ? (
          <Text style={styles.headline}>{personal.headline}</Text>
        ) : null}
        {contactLine ? <Text style={styles.contact}>{contactLine}</Text> : null}

        {summary ? (
          <>
            <Text style={styles.sectionTitle}>Summary</Text>
            <Text style={styles.body}>{summary}</Text>
          </>
        ) : null}

        {experience.length > 0 ? (
          <>
            <Text style={styles.sectionTitle}>Experience</Text>
            {experience.map((x) => (
              <View key={x.id} wrap={false}>
                <Text style={styles.role}>
                  {x.title || "Role"} — {x.company || "Company"}
                </Text>
                <Text style={styles.meta}>
                  {[x.location, [x.start, x.end].filter(Boolean).join(" – ")]
                    .filter(Boolean)
                    .join(" · ")}
                </Text>
                {x.bullets.map((b, i) => (
                  <Text key={i} style={styles.bullet}>
                    • {b}
                  </Text>
                ))}
              </View>
            ))}
          </>
        ) : null}

        {education.length > 0 ? (
          <>
            <Text style={styles.sectionTitle}>Education</Text>
            {education.map((e) => (
              <View key={e.id} style={{ marginBottom: 6 }}>
                <Text style={styles.role}>{e.school}</Text>
                <Text style={styles.meta}>
                  {e.degree}
                  {e.field ? `, ${e.field}` : ""}
                  {(e.start || e.end) &&
                    ` · ${e.start}${e.start || e.end ? "–" : ""}${e.end}`}
                </Text>
              </View>
            ))}
          </>
        ) : null}

        {skills.length > 0 ? (
          <>
            <Text style={styles.sectionTitle}>Skills</Text>
            <Text style={styles.body}>{skills.join(", ")}</Text>
          </>
        ) : null}

        {projects.length > 0 ? (
          <>
            <Text style={styles.sectionTitle}>Projects</Text>
            {projects.map((p) => (
              <View key={p.id} style={{ marginBottom: 6 }}>
                <Text style={styles.role}>{p.name}</Text>
                {p.description ? (
                  <Text style={styles.body}>{p.description}</Text>
                ) : null}
                {p.link ? <Text style={styles.meta}>{p.link}</Text> : null}
              </View>
            ))}
          </>
        ) : null}

        {certifications.length > 0 ? (
          <>
            <Text style={styles.sectionTitle}>Certifications</Text>
            {certifications.map((c) => (
              <Text key={c.id} style={styles.body}>
                {c.name}
                {c.issuer ? ` — ${c.issuer}` : ""}
                {c.date ? ` (${c.date})` : ""}
              </Text>
            ))}
          </>
        ) : null}
      </Page>
    </Document>
  );
}
