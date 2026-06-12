import type { Metadata, Viewport } from "next";
import { Press_Start_2P, JetBrains_Mono } from "next/font/google";
import profile from "@/data/profile.json";
import Starfield from "@/components/Starfield";
import PixelCursor from "@/components/PixelCursor";
import GameEffects from "@/components/GameEffects";
import Toast from "@/components/Toast";
import "./globals.css";

const displayFont = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--display",
});

const bodyFont = JetBrains_Mono({
  weight: ["400", "600", "800"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--body",
});

export const metadata: Metadata = {
  title: `DEV.QUEST — ${profile.name} · Developer Portfolio`,
  description: `${profile.name} — ${profile.class}. ${profile.bio}`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0814",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable}`}>
        <Starfield />
        <div className="scanlines" />
        <div className="vignette" />
        <PixelCursor />
        <GameEffects />
        <Toast />
        {children}
      </body>
    </html>
  );
}
