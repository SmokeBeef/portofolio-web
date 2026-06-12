"use client";

import { exportCV } from "@/lib/export";

export default function ExportCvButton({
  name,
  variant,
}: {
  name: string;
  variant: "hud" | "big";
}) {
  if (variant === "hud") {
    return (
      <button className="hud-btn export" onClick={() => exportCV(name)}>
        📄 Export CV
      </button>
    );
  }
  return (
    <button className="c-btn export-big" onClick={() => exportCV(name)}>
      📄 DOWNLOAD CV AS PDF
    </button>
  );
}
