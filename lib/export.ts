import { beep } from "./sound";
import { toast } from "./fx";

/* The hidden #cvDoc is server-rendered from the JSON data; print CSS swaps
   the game UI for the clean A4 CV. Saving via the print dialog = the PDF. */
export function exportCV(name: string) {
  toast("📄 OPENING PRINT — CHOOSE 'SAVE AS PDF'");
  beep(660, 0.08);
  setTimeout(() => beep(880, 0.12), 90);
  const prevTitle = document.title;
  document.title = (name || "CV").replace(/\s+/g, "_") + "_CV";
  setTimeout(() => {
    window.print();
    document.title = prevTitle;
  }, 350);
}
