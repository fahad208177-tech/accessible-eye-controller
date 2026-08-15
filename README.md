# Accessible Eye Controller

A webcam-based accessibility prototype that lets a laptop be controlled with
eye movement and blink gestures — gaze tracking, blink clicking, an emergency
action, and inclusive display options (colour themes, text sizes, language
choices) so it's usable by people who can't rely on a mouse or keyboard.

## What's in this repo

This repo holds the **project landing page** — `index.html`, `styles.css`,
`script.js` — a static site introducing the project, with a live theme
preview (soothing / high-contrast / colour-blind-friendly) and a link to
download the working app.

The **actual application** (the Python eye-tracking backend, its own setup
instructions, and source) is distributed as a packaged download rather than
tracked directly in this repo — see
[**Releases**](https://github.com/fahad208177-tech/accessible-eye-controller/releases)
for `Accessible_Eye_Controller_Final.zip`, which includes:

- `app_server.py`, `frontend.py`, `launch_web_frontend.py` — the app itself
- `src/` — eye/gaze tracking and gesture control
- `web/` — the app's own local UI (separate from this repo's landing page)
- its own `README.md` and `RUN_INSTRUCTIONS.txt` with full setup steps

## Viewing the landing page

Open `index.html` directly in a browser, or serve the folder locally:

```
python -m http.server 8000
```

then visit `http://localhost:8000`.

## Development notes

`INTERACTION_LOGS.md` documents how this project was built, including the
AI-assisted workflow used along the way.
