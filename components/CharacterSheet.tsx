import type { Contact, Profile } from "@/lib/types";
import SectionHead from "./SectionHead";

function Corners() {
  return (
    <>
      <span className="corner tl" />
      <span className="corner tr" />
      <span className="corner bl" />
      <span className="corner br" />
    </>
  );
}

export { Corners };

export default function CharacterSheet({
  profile,
  contacts,
}: {
  profile: Profile;
  contacts: Contact[];
}) {
  const vitals = [
    { cls: "hp", label: "HP · SHIPPING ENERGY", value: profile.hp },
    { cls: "mp", label: "MP · PROBLEM SOLVING", value: profile.mp },
    { cls: "cr", label: "CRIT · CODE QUALITY", value: profile.crit },
  ];

  return (
    <section id="character">
      <SectionHead tag="01" title="CHARACTER SHEET" />
      <div className="char-sheet rv">
        <Corners />
        <div className="char-left">
          <div className="avatar">{profile.avatar}</div>
          <div className="player-class">{profile.class}</div>
          <h1 className="player-name">
            <span>{profile.name}</span>
            <span className="cursor">_</span>
          </h1>
          <div className="player-title">{profile.title}</div>
          <p className="player-bio">{profile.bio}</p>
        </div>
        <div className="char-right">
          <div className="vitals">
            {vitals.map((v) => (
              <div key={v.cls} className={`vital ${v.cls}`}>
                <label>
                  <span>{v.label}</span>
                  <span>{v.value} / 100</span>
                </label>
                <div className="bar">
                  <div className="fill" data-w={v.value} />
                </div>
              </div>
            ))}
          </div>
          <div className="contact-grid">
            {contacts.map((c) => (
              <a key={c.url} className="c-btn" href={c.url} target="_blank" rel="noopener">
                <span className="ico">{c.ico}</span>
                {c.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
