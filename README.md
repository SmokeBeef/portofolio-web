# DEV.QUEST — Interactive Developer Portfolio

A retro-arcade, RPG-style developer portfolio built with **Next.js** (App Router + TypeScript) and **Bun**. All content is driven by plain JSON files — edit them, rebuild, done. No CMS, no database.

## Quick start

```bash
bun install      # install dependencies
bun run dev      # start dev server → http://localhost:3000
bun run build    # production build
bun run start    # serve the production build
```

## ✏️ Editing your content (the "dashboard")

Everything you see on the site comes from the JSON files in [`data/`](data/). Edit them with any text editor — in dev mode the page refreshes automatically; for production just rebuild.

| File | Controls |
|---|---|
| `data/profile.json` | Name, avatar emoji, class/role, title line, bio, HP/MP/CRIT stats (0–100), contact-section text |
| `data/contacts.json` | Contact buttons — emoji icon, label, URL (`mailto:` / `https:` / `tel:`) |
| `data/skills.json` | Skill tree — name, level (0–100), category. Categories also group skills in the PDF CV |
| `data/projects.json` | Inventory cards — emoji icon, title, description, tags, rarity (`common` / `rare` / `epic` / `legendary`), optional link |
| `data/history.json` | Quest log — role, company, period, `active` (`true` = pulsing "ACTIVE QUEST" badge), description |

The first 3 entries of `contacts.json` also appear as the big buttons in the contact section.

## 🎮 Features

**For visitors & HR**
- "PRESS START" boot screen, animated starfield with mouse parallax, CRT scanlines, optional 8-bit sound effects (mute in the HUD)
- Visitors earn XP and level up as they scroll; full scroll unlocks an achievement
- Pixel-art cursor with trail, targeting reticle and click bursts (desktop only; touch devices get the normal pointer)
- Character sheet, skill tree with level bars, projects as loot cards with rarity tiers, work history as a quest timeline
- Clickable pixel planets that warp to each section, UFO flybys (+100 XP if you catch it), a waving alien, a drifting astronaut, shooting stars
- 🕹 Konami code (`↑↑↓↓←→←→BA`) toggles rainbow mode
- Respects `prefers-reduced-motion` and is responsive down to small phones

**📄 CV export**
- "Export CV" (HUD) or "Download CV as PDF" (contact section) opens the print dialog with a clean, black-on-white, ATS-friendly A4 CV generated from the same JSON data — skill levels are translated to recruiter language (Lv.90 → "Expert"). Choose **Save as PDF** and the filename is pre-set to `Your_Name_CV`.

## Project structure

```
data/         ← your content (edit these!)
app/          ← Next.js app: layout, page, global styles
components/   ← game UI: HUD, sections, starfield, cursor, space objects, CV
lib/          ← types, JSON loader, sound/FX helpers, CV export
```

## Deploying

Works anywhere Next.js runs (Vercel, Netlify, a VPS with `bun run build && bun run start`). Remember: after editing `data/*.json`, **rebuild** to publish the changes.
