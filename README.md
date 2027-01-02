# Metro de Santiago — Station Quiz

An interactive, single-file web app for learning **Santiago Metro** stations across Lines 1, 2, 3, 4, 4A, 5, and 6. It features a colored schematic map with smooth camera animations, 10-question rounds, an interactive Study mode with pan/zoom, and full English, Spanish, and German localization.

> **Note:** This is an unofficial learning tool and is not affiliated with Metro de Santiago.

## Features

- **10-Question Rounds:** Practice station order with **in-between** (default), **next station**, **previous station**, or a **mix** of all three.
- **Interactive Study Mode:** Toggle directly from the header to explore the entire schematic map. Drag to pan, scroll to zoom (or use the corner `+` / `−` / `⌖` controls), and tap any station to inspect its name and lines.
- **Two Answer Modes:**
  - **Multiple Choice:** Pick from 4 options (with `1`–`4` keyboard shortcuts).
  - **Type the Name:** Forgiving Spanish input matching that ignores accents, punctuation, and common prefixes/abbreviations (e.g., `u` for `Universidad`).
- **Colored Line Filters:** Practice all lines at once or focus on a specific line (`1`, `2`, `3`, `4`, `4A`, `5`, `6`) using the color-coded chip selector inside Settings.
- **Configurable Hints:** Choose how clues are revealed:
  - *Nearby stations on map* (default)
  - *Next & previous stations*
  - *Wider line stretch (3 stops out)*
  - *First letter clue (text only)*
- **Multilingual UI:** Switch between **English (`EN`)**, **Spanish (`ES`)**, and **German (`DE`)** inside the Settings drawer.
- **Theme Support:** Automatically adapts to your system's light or dark mode.

## Getting Started

No build step, server, or dependencies required.

1. Save the HTML code as `index.html`.
2. Open `index.html` in any modern web browser.

## Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `1` – `4` | Select a multiple-choice answer |
| `H` | Show hint |
| `S` | Skip current question ("I don't know") |
| `Enter` / `Space` | Advance to the next question |
| `Esc` | Close the Settings drawer |

## Accessibility & Customization

- Respects `prefers-reduced-motion` for camera fly animations.
- Uses `aria-live` regions for score updates and quiz feedback.
- Station coordinates are anchored at key interchanges and bends, with intermediate stations linearly interpolated—making it easy to adjust the schematic layout inside the `L` array in the script.

## Credits

Sound Effect by <a href="https://pixabay.com/users/universfield-28281460/">Universfield</a> from <a href="https://pixabay.com/sound-effects/">Pixabay</a>