import type { PortfolioData, Skill } from "@/lib/types";

/* Hidden on screen; @media print swaps the game UI for this clean A4 CV.
   Levels are translated into recruiter language so the PDF stays ATS-friendly. */

function levelWord(n: number) {
  if (n >= 85) return "Expert";
  if (n >= 70) return "Advanced";
  if (n >= 50) return "Proficient";
  return "Familiar";
}

function groupByCat(skills: Skill[]) {
  const byCat = new Map<string, Skill[]>();
  for (const s of skills) {
    const cat = s.cat || "Other";
    if (!byCat.has(cat)) byCat.set(cat, []);
    byCat.get(cat)!.push(s);
  }
  return [...byCat.entries()];
}

export default function CvDocument({ data }: { data: PortfolioData }) {
  const { profile, contacts, skills, projects, history } = data;
  const generated = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div id="cvDoc" aria-hidden="true">
      <div className="cv-head">
        <h1 className="cv-name">{profile.name}</h1>
        <div className="cv-role">{profile.class}</div>
        <div className="cv-contacts">
          {contacts.map((c) => (
            <span key={c.url}>{c.label}</span>
          ))}
        </div>
      </div>

      <div className="cv-sec">
        <h2>Profile</h2>
        <p className="cv-summary">{profile.bio}</p>
      </div>

      <div className="cv-sec">
        <h2>Skills</h2>
        {groupByCat(skills).map(([cat, arr]) => (
          <div key={cat} className="cv-skill-row">
            <b>{cat}:</b>{" "}
            {arr.map((s, i) => (
              <span key={s.name}>
                {i > 0 && " · "}
                {s.name} <span className="lw">({levelWord(s.level)})</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="cv-sec">
        <h2>Work Experience</h2>
        {history.map((h) => (
          <div key={`${h.company}-${h.period}`} className="cv-job">
            <div className="top">
              <h3>
                {h.role} — <span className="co">{h.company}</span>
              </h3>
              <span className="when">{h.period}</span>
            </div>
            <p>{h.desc}</p>
          </div>
        ))}
      </div>

      <div className="cv-sec">
        <h2>Selected Projects</h2>
        {projects.map((pr) => (
          <div key={pr.title} className="cv-proj">
            <h3>{pr.title}</h3> <span className="tg">· {pr.tags.join(", ")}</span>
            <p>{pr.desc}</p>
            {pr.link ? <div className="lk">{pr.link}</div> : null}
          </div>
        ))}
      </div>

      <div className="cv-foot">
        Interactive portfolio available on request · Generated {generated}
      </div>
    </div>
  );
}
