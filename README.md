# Nebula Synth

Nebula Synth is a zero-dependency, single-page browser toy for sketching sound and visuals directly in the browser.

## Run

Start a local static server:

```sh
npm start
```

Then open:

```text
http://127.0.0.1:4173
```

The start script uses Python's built-in `http.server` and falls back from `python3` to `python`. No npm install step is required. You can also serve the folder with any static server you already have available.

## Controls

- `Start Audio`: enables Web Audio after an explicit user action.
- `Palette`: cycles the nebula color system.
- `Pause`: pauses or resumes the animation.
- Click, tap, or drag: spawn ripples, particles, and synth notes once audio is enabled.
- `P`: change palette.
- `Space`: pause or resume.
- `R`: trigger a random burst.
- `A`: start audio from the keyboard.

## Audio Note

Browsers block audio until the user interacts with the page. Nebula Synth never autoplays sound; use `Start Audio` or press `A` before expecting tones.

## Mobile Note

Nebula Synth is designed to work with touch input. Mobile browsers may reduce audio performance or suspend audio when the tab is backgrounded, the device is muted, or low-power mode is enabled.

## Smoke Test

Run the built-in smoke test:

```sh
npm run smoke
```

The test uses only Node built-in modules. It verifies the expected project files, checks that the npm scripts stay dependency-free, and looks for key static app anchors in `index.html`.
