import { getPortfolio } from "@/lib/data";
import BootScreen from "@/components/BootScreen";
import Hud from "@/components/Hud";
import CharacterSheet from "@/components/CharacterSheet";
import SkillTree from "@/components/SkillTree";
import Inventory from "@/components/Inventory";
import QuestLog from "@/components/QuestLog";
import Summon from "@/components/Summon";
import CvDocument from "@/components/CvDocument";
import SpaceObjects from "@/components/SpaceObjects";

export default function Home() {
  const data = getPortfolio();

  return (
    <>
      <BootScreen />
      <Hud name={data.profile.name} />

      <main>
        <CharacterSheet profile={data.profile} contacts={data.contacts} />
        <SkillTree skills={data.skills} />
        <Inventory projects={data.projects} />
        <QuestLog history={data.history} />
        <Summon profile={data.profile} contacts={data.contacts} />
      </main>

      <CvDocument data={data} />

      <footer>
        CRAFTED WITH <b>♥</b> AND TOO MUCH COFFEE · {data.profile.name.toUpperCase()} · GAME
        OVER? NEVER.
      </footer>

      <SpaceObjects />
    </>
  );
}
