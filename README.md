# Ankur Deshmukh, lead graphic designer

A responsive portfolio in plain HTML, CSS and JavaScript. There is nothing to install or build.

## Run it on your computer

    python -m http.server 3000 --bind 127.0.0.1

Then open http://localhost:3000

## Change things

- **Text:** all of it is in `content.js`.
- **Images:** see `images/README.md`.
- **Videos:** in the `videos` folder. Each video has a `.mp4` and a still image (`.jpg`) with the same name, and is listed under `films` or `reels` in `content.js`. Keep each video under about 25 MB: GitHub refuses files over 100 MB.
- **Colours and sizes:** the top of `style.css`.
- **Effects:** `site.js` (the photo, the phone-to-wall scroll, the blocks between sections, the line through the work).

People who have turned off animation on their device see the same pages without the moving effects.
