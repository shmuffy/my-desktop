# XP Micrographics — Desktop UI Kit

A high-fidelity recreation of a Windows-XP style desktop, restyled with the project's micrographics design language. This is the **portfolio surface itself** — open `index.html` and you land on the desktop with icons, taskbar, Start menu, and draggable windows.

## Files

| File | What it is |
|---|---|
| `index.html` | Click-thru desktop — boots, shows icons, draggable windows, taskbar. |
| `Desktop.jsx` | Top-level shell — wallpaper, icon grid, window stack, taskbar. |
| `Window.jsx` | Draggable window with titlebar / menu / body / status bar. |
| `Taskbar.jsx` | Start button, running-app pills, system tray clock. |
| `StartMenu.jsx` | Two-column XP Luna start menu. |
| `DesktopIcon.jsx` | A single 75 px desktop icon with selection + double-click. |
| `Buttons.jsx` | XP push button + the rounded green Start button. |
| `Apps.jsx` | The window contents (About, Projects, Resume, Blog, Contact, Recycle, Terminal). |

## What's modeled

- **Boot sequence** — quick logo flash → desktop. ~1 s total.
- **Desktop icons** — 8 icons. Single-click selects, double-click opens.
- **Windows** — drag by titlebar, raise on click, minimize, maximize, close. No resize (deliberate).
- **Taskbar** — running windows show as pills. Click pill to focus / minimize. Live clock.
- **Start menu** — two columns; right column is the portfolio's actual nav (About, Projects, etc.). Click anywhere outside to close.
- **Apps** — content is real-ish portfolio copy for placeholder owner *Sam*. Substitute with the real owner's content via the props in `Apps.jsx`.

## What's NOT modeled

- Right-click context menus
- Window resize handles
- File system / drag-and-drop between windows
- Real audio / login / shutdown sounds

These can be layered on later if the user wants. The kit is a faithful **visual** recreation, not a real OS.
