import type { Project } from "@/lib/types";
import SectionHead from "./SectionHead";

export default function Inventory({ projects }: { projects: Project[] }) {
  return (
    <section id="projects">
      <SectionHead tag="03" title="INVENTORY · PROJECTS" />
      <div className="inv-grid">
        {projects.map((pr) => (
          <div key={pr.title} className={`item rv ${pr.rarity}`}>
            <span className="rarity">{pr.rarity}</span>
            <div className="ic">{pr.icon}</div>
            <h3>{pr.title}</h3>
            <p>{pr.desc}</p>
            <div className="tags">
              {pr.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {pr.link ? (
              <a href={pr.link} target="_blank" rel="noopener">
                Inspect item →
              </a>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
