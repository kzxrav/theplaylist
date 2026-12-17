# Our Story Mix — standalone V2

Open `index.html` after extracting the complete ZIP. Click a song or the central play button. No Spotify, no external scripts, no account, no external requests. The ten MP3s supplied in Somudubu.zip are included unchanged, renamed 01.mp3–10.mp3.

## Publish (only if you have permission to distribute the recordings)
Upload the **contents** of this folder to the root of your existing `theplaylist` repository, replacing index.html, style.css, tracks.js and player.js. Include spectrum.js, the assets/ directory and audio/ directory. Do not upload the ZIP itself. Keep the GitHub Pages publishing source as main / (root). Each MP3 is below 25 MB. Your calendar link does not need to change if you use the same repository. Once the deployment succeeds, refresh the playlist page. GitHub Pages is generally public, so only publish media you have permission to share publicly. Otherwise use the extracted website privately on a device with the files.

## Controls
Play/pause, previous (restarts after three seconds), next, shuffle, repeat off/all/one, seek, volume/mute, and favourites. Favourites and volume are browser-local. Playback starts after a user gesture. Mobile hardware controls are supported where Media Session is available; iOS may require hardware volume buttons. Background playback depends on the browser and OS.

## Audio visualizer
HTTP(S) uses Web Audio's live frequency analyser. For file:// and when Web Audio is unavailable, spectrum.js contains frequency envelopes computed from the actual supplied audio at 10 frames per second, synchronized to the playback position. If you replace audio files, regenerate these envelopes or omit spectrum.js (hosted live analysis still works). The visualizer respects reduced-motion preferences.

## Testing
Chromium tests with embedded actual MP3 bytes: Raabta and Lover playback, pause, seek, next, favourites, shuffle, repeat, mute and live frequency bars; fallback bars also tested. All ten MP3s decoded with FFmpeg. Layout tested at 1649x796, 1440x900, 1280x720, 1366x625, 1920x1080 and 390x844. Local-server navigation was blocked by the test environment; actual file:// and GitHub Pages deployment have not been tested here. Mobile deliberately scrolls for readable touch targets.
