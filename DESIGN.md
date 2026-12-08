---
version: alpha
name: OpenDealflow
description: >-
  OpenDealflow's own design layer. It sets only what is particular to this
  app; everything else follows the Clawnify app design system, which every
  build brings in fresh, so an improvement to the platform's design reaches
  this app on its next build.

colors:
  accent: "#DF3656"   # coral, oklch(0.6 0.204 15.7): the app icon. Never a button.
---

# OpenDealflow design

OpenDealflow follows the Clawnify app design system for everything this file
does not mention: white surfaces, an ink primary button (one per screen), a
40px toolbar with its title in 14px / 600, 28px buttons and 32px fields at an
8px corner, inset-ring edges instead of painted card borders, Inter at 15px
body and 13px in tables and pills, sentence-case labels, and the status and
category colour families. The tokens live in `src/client/styles.css`, and
components use only those tokens.

## What is particular to this app

- **Accent: coral**, the platform default. It colours the app icon in the
  sidebar's brand row and nothing else in the chrome.
- **Record types own a colour** in the sidebar: People blue, Companies violet,
  Deals green (`app.tsx`).
- **Stage colours are stored by name.** A pipeline stage keeps one of `sky`,
  `emerald`, `amber`, `rose`, `violet`, `fuchsia`, `teal`, `orange` or `slate`,
  because those are the values the API accepts. The client draws each name in
  the category family nearest its hue (`colorPalette` in
  `src/client/lib/utils.ts`). To change how a stage looks, change that mapping,
  never the stored value.
- **Custom-field badges** map common words to the status families (`won`,
  `hot`, `approved` to success; `pending`, `warm` to warning; `lost`,
  `rejected` to danger; `new`, `open` to info) and hash any other value to a
  category family, so the same value always gets the same colour
  (`src/client/lib/custom-fields.tsx`).
