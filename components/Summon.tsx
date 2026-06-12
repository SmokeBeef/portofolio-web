import type { Contact, Profile } from "@/lib/types";
import SectionHead from "./SectionHead";
import { Corners } from "./CharacterSheet";
import ExportCvButton from "./ExportCvButton";

export default function Summon({
  profile,
  contacts,
}: {
  profile: Profile;
  contacts: Contact[];
}) {
  const title = "READY TO ADD ME TO YOUR PARTY?";
  return (
    <section id="contact">
      <SectionHead tag="05" title="SUMMON THE DEVELOPER" />
      <div className="summon rv">
        <Corners />
        <h3 className="glitchable" data-text={title}>
          READY TO ADD ME <em>TO YOUR PARTY?</em>
        </h3>
        <p>{profile.cta}</p>
        <div className="row">
          {contacts.slice(0, 3).map((c) => (
            <a key={c.url} className="c-btn" href={c.url} target="_blank" rel="noopener">
              <span className="ico">{c.ico}</span>
              {c.label}
            </a>
          ))}
        </div>
        <div className="row" style={{ marginTop: 18 }}>
          <ExportCvButton name={profile.name} variant="big" />
        </div>
      </div>
    </section>
  );
}
