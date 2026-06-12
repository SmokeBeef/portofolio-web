import type { Skill } from "@/lib/types";
import SectionHead from "./SectionHead";

export default function SkillTree({ skills }: { skills: Skill[] }) {
  return (
    <section id="skills">
      <SectionHead tag="02" title="SKILL TREE" />
      <div className="skill-cols">
        {skills.map((s) => (
          <div key={s.name} className="skill rv">
            <div className="top">
              <span className="nm">{s.name}</span>
              <span className="lv">LV.{s.level}</span>
            </div>
            <div className="bar">
              <div className="fill" data-w={s.level} />
            </div>
            <div className="cat">{s.cat}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
