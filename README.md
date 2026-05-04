# XP Micrographics — Design System

A personal-portfolio design system that fuses the **Windows XP desktop** shell (Luna theme) with the **micrographics** aesthetic — dense fields of tiny pixel-art icons, 1‑bit dithered textures, and 8×8 / 16×16 sprites used as decorative pattern. It is meant for a single user (a personal portfolio) but is structured as a reusable kit so the same vocabulary can drive future surfaces (case-study pages, slides, blog).

## What is "micrographics" here

We mean **tiny pixel art used as graphic language**: 8×8 to 32×32 sprites, 1‑bit dither fills, and pixel-perfect chrome. Think Susan Kare icon density, ICQ era buddy lists, the back of a Nintendo Power magazine — but tiled, repeated, and used as decorative scaffolding around a recognizable Win‑XP Luna shell. Big elements (titlebars, taskbar, Start) read as XP. Small elements (cursors, bullets, dividers, wallpaper) read as 1‑bit micrographics.

## Source material

- `shmuffy/my-desktop` — empty placeholder repo (only contains a 31‑byte README). The desktop portfolio is being designed *here*.
- `shmuffy/personal-portfolio` (Next.js) — the user's existing portfolio, used as a tone reference. Projects are electrical/embedded engineering: CubeSat battery card, custom BMS electronic load, Formula SAE BMS + sensor hub, FPGA SDR, high-speed Ethernet PCB. Implies an audience of engineers + recruiters.
- `shmuffy/millennium_bug` — Y2K-themed prior portfolio (heavy GIFs, Apple 2001 logo, MySpace nostalgia). Confirms the user's appetite for retro-OS pastiche.

The user did not attach a Figma. No existing brand colors, marks, or fonts were provided — everything in this system is original to this project, modeled on the public Win XP Luna theme + classic pixel-art idioms.

## Index — what's in this folder

| Path | What it is |
|---|---|
| `README.md` | This file. Start here. |
| `SKILL.md` | Agent-Skills entry point. |
| `colors_and_type.css` | All design tokens (CSS vars) — base + semantic. Import this anywhere. |
| `fonts/` | Bundled webfonts (Tahoma fallback stack + a pixel display face). |
| `assets/` | Logos, wallpapers, icon sprites, cursors, BMP-style backgrounds. |
| `assets/icons/` | 16×16 / 32×32 pixel-art SVG icons, plus a manifest. |
| `preview/` | Small HTML cards that populate the **Design System** review tab. |
| `ui_kits/desktop/` | The XP-Micrographics desktop UI kit — components + interactive `index.html`. |

## Content fundamentals

> Voice: **first-person, dry, faintly nostalgic, slightly nerdy.** This is *my computer*, not a marketing site.

- **Person.** First-person ("I", "my"). Directly addresses the visitor as "you" only when it's a UI hint ("double‑click to open"). Never "we"; there is no team.
- **Tone.** Calm, plain-spoken, technically literate. Specifics over adjectives ("4‑layer stack‑up, 2 oz copper" beats "robust"). Occasional dry humor. No hype words: *innovative, passionate, leverage, unlock, disrupt* are banned.
- **Casing.** Sentence case for everything except UI chrome that XP itself title-cases (`File`, `Edit`, `View`, `Help`, `Start`, `My Computer`, `Recycle Bin`). Body copy never shouts.
- **Length.** Short. Project blurbs ≤ 2 sentences on the icon hover; the full case study lives inside the window.
- **Punctuation.** Em dashes are fine. Ellipses are reserved for menu items that open dialogs (`Save As…`). No exclamation marks except inside dialog boxes that are deliberately joking (`Hello, world!`).
- **Numbers and units.** Numerals always (`4 layers`, not "four"). SI units, lowercase k/M/G ("3 V", "12 Mbps"). Hex addresses and part numbers stay in their canonical case.
- **Emoji.** **No emoji.** Decorative meaning is carried by pixel-art icons, not Unicode emoji. Wingdings/Webdings are also off-limits.
- **Error / system voice.** When a UI element speaks as the OS (a fake dialog), it copies real XP voice exactly: `An error has occurred. To continue: Press Enter to return to Windows.` Sentence ends with a period, never an exclamation.
- **Examples.**
  - Hero: *"Hi, I'm Sam. I design battery management systems and the firmware that lives on them."*
  - Project blurb: *"Custom 4‑quadrant electronic load. ±60 A, 0–80 V, 5 kHz CC/CV/CR loop. Built it because the off-the-shelf one was $14k."*
  - Empty state: *"This folder is empty."* (verbatim XP)
  - 404: *"The page you requested was not found. Press Back to return."*

## Visual foundations

### Colors
- **Luna chrome.** XP-accurate gradients on titlebars and taskbar — `#0058E6 → #3F8CF3 → #1F66D9` for active titlebar; deep blue `#245EDC → #3A6EA5` for the taskbar; the iconic green Start button gradient `#388438 → #6FBF6F`. Inactive titlebar uses the desaturated `#7A96DF` ramp.
- **Surface.** Window body is `#ECE9D8` (the warm XP "bone" gray). Buttons sit on `#EFEDE0` with a 1 px outer light highlight + 1 px inner dark shadow (the engraved bevel).
- **Desktop.** A flat **teal** field `#3A6EA5` is the default; the second supported wallpaper is **black** with a tiled 1‑bit micrographic pattern. Bliss-style photo wallpapers are *not* used.
- **Accent ink (micrographics layer).** Pure black `#000000` and pure white `#FFFFFF` for 1‑bit pixel art, plus one CMYK accent: cyan `#00A8E8`, magenta `#E63995`, yellow `#FFD400`, key black. Use accents sparingly — at most one per screen.
- **Selection / focus.** Highlight blue `#316AC5` with white text, dotted 1‑px focus ring (`outline: 1px dotted #000`).
- **Semantic.** Error red `#C42B1C`, warning yellow `#F2C811`, success green `#107C10`. Always paired with a pixel icon, never color alone.

### Typography
- **Body / chrome.** `Tahoma, "MS Sans Serif", system-ui, sans-serif` — 11 px is the canonical UI size, 13 px for body, 16 px for window titles. Antialiasing is **off** (`-webkit-font-smoothing: none; font-smooth: never;`) on chrome to preserve the bitmap feel.
- **Pixel display.** A bitmap pixel face (we ship a Google Fonts substitute — *VT323* or *Press Start 2P* depending on weight). Used only for very large hero numerals, the boot screen, and the `MY COMPUTER` desktop label. Never for body copy.
- **Mono.** `"Lucida Console", Consolas, "Courier New", monospace` for terminal/Notepad windows.

### Spacing
- **Pixel grid.** Everything snaps to 1 px. The base unit is **4 px**. Common steps: 2, 4, 8, 12, 16, 24, 32. No half-pixels, no fractional values, no `rem`-based fluid scales — this system is intentionally fixed-grid.
- **Window padding.** 8 px around the content area; 4 px between buttons in a row.

### Backgrounds & motifs
- **Desktop wallpaper.** Default is flat teal. Optional micrographic wallpaper is a **tiled 16×16 1‑bit pattern** (small dots, hatches, or a sparse field of tiny icons on black).
- **Window backgrounds.** Always solid `#ECE9D8`, never gradient. The only gradients in the system are titlebars and taskbar.
- **No photographs** as decoration. Photographs only appear inside content (project hero shots, blog post inline images), framed by a 2 px engraved border.

### Borders, bevels, shadows
- **Engraved bevel** is *the* visual primitive. Every panel, button, and field uses a 4‑edge bevel composed of `#FFFFFF` (top, left highlight) and `#404040` / `#808080` (bottom, right shadow). Inset for sunken (text fields, listboxes), outset for raised (buttons, panels).
- **Window drop shadow.** A hard 4 px black shadow at 50 % alpha, *no blur, no spread* — flat, pixelated, like the Win XP open-window shadow.
- **Corner radius.** Window titlebars have a **3 px** top-left/top-right radius (XP's signature). Everything else is `border-radius: 0`.
- **No inner glow, no neumorphism, no soft shadows.**

### Animation
- **Easing.** `cubic-bezier(0, 0, 0, 1)` (linear-out) for window opens; everything else is `step(1)` or `step(8)` to preserve the pixelated feel.
- **Open window.** Fades in from 0 → 100 % over 100 ms, no scale.
- **Minimize.** Slides linearly to taskbar in 200 ms.
- **Hourglass cursor.** 8‑frame spin at 8 fps when content loads.
- **No bounce, no spring physics, no smooth scroll, no parallax.**

### Hover, press, focus
- **Hover (chrome buttons).** Background lightens by ~6 %, border becomes the Luna blue. Cursor stays as the arrow.
- **Hover (icons on desktop).** Selection rectangle appears (1 px dotted black). Label background turns `#316AC5` with white text.
- **Press.** Button bevel inverts (highlight ↔ shadow), label shifts 1 px down + 1 px right.
- **Focus.** 1 px dotted black outline, 1 px inside the element.
- **Disabled.** Text turns `#808080` with a 1 px white shadow offset 1 px down-right (the classic XP embossed-disabled look).

### Cards
There is *no* "card" in the modern web sense. The container primitive is the **window** (titlebar + body + optional status bar). Mini grouped content uses the **group box** — a 1‑px engraved frame with a label cut into the top edge.

### Transparency, blur
- **None.** No backdrop-filter blur, no translucency. The XP Luna theme used flat colors with bevels; we keep that constraint. The single allowed exception is the 50 % black drop shadow under windows.

### Layout rules
- **Fixed.** Taskbar (28 px tall, pinned bottom). Optional desktop sidebar widget (240 px wide, top-right). Everything else lives in draggable windows.
- **Z-order.** Active window is on top. Taskbar is always topmost. Start menu opens above the taskbar but below modal dialogs.
- **Desktop icon grid.** 75 px column × 75 px row. Icons are 32 × 32, label below, 2 lines max.

### Imagery vibe
- **1‑bit, high contrast, no anti-alias.** Icons are pixel-art SVG (rect-based; integer coordinates). Photographs in content are kept full-color but displayed at native resolution inside an engraved frame; we deliberately do *not* desaturate them — the tension between flat 1‑bit chrome and a normal color photo is the point.

## Iconography

- **Primary set:** **custom 1‑bit pixel-art SVGs** living in `assets/icons/`, drawn on a 16 × 16 or 32 × 32 grid using only fully opaque rects. They mirror the *function* of XP system icons (My Computer, folder, Recycle Bin, Internet Explorer-style "globe", text document, image, mail) without copying Microsoft's actual artwork.
- **No icon font.** No Lucide / Heroicons / Material — those are line-based and would destroy the pixel feel.
- **No emoji, no Unicode pictographs.** The single Unicode chars used as graphics are box-drawing (`└ ─ │`) inside terminal/Notepad windows, and `▼ ▲ ◄ ►` for spinner/scrollbar arrows.
- **PNG fallbacks.** Each SVG has a `@1x` 16 px and `@2x` 32 px PNG side-car for use in places SVG won't render (e.g. real .ico downloads). For now we ship only SVG; the PNGs can be generated on demand.
- **Mascot / flag.** No fake "Microsoft flag" — instead we use a custom **8 × 8 pixel mark** (`assets/logo-8x8.svg`) as the Start-button glyph.
- **Cursors.** A pixel arrow + a pixel hourglass `.cur` substitute (CSS-cursor PNGs) live in `assets/cursors/`.

## Micrographics layer (added direction)

Beyond the pixel-art chrome, the system carries a second layer informed by the current "micrographics" trend — **technical-information-as-texture**: tiny monospace metric tables, serial numbers, lot codes, schematic crosshatch, registration marks, and CMYK printer-stripe headers. This layer should appear on:
- Wallpaper option B (serial / metric overlay) and option C (guilloché)
- CMYK accent strips at the top of windows or status bars
- The footer of any case-study window (`SN ·LOT ·REV ·CRC` row)
Use it as scaffolding, never as the headline. Tahoma chrome stays primary.

## Caveats / substitutions
- **Fonts.** Tahoma is loaded from the system stack (we cannot redistribute Microsoft's font). For pixel display we ship **VT323** (Google Fonts) as the closest free substitute; flag this if you want a different pixel face.
- **Microsoft-trademarked icons** (the Windows flag, IE blue "e", the actual Bliss photo) are **not** used. Everything is an original pixel reinterpretation that *evokes* XP without copying it.
