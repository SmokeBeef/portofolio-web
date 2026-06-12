import type { Job } from "@/lib/types";
import SectionHead from "./SectionHead";

export default function QuestLog({ history }: { history: Job[] }) {
  return (
    <section id="quests">
      <SectionHead tag="04" title="QUEST LOG · WORK HISTORY" />
      <div className="quest-log">
        {history.map((h) => (
          <div key={`${h.company}-${h.period}`} className="quest rv">
            <span className={`status${h.active ? " active" : ""}`}>
              {h.active ? "◉ ACTIVE QUEST" : "✔ COMPLETED"}
            </span>
            <h3>{h.role}</h3>
            <div className="meta">
              <b>{h.company}</b> · {h.period}
            </div>
            <p>{h.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
