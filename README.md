# Tile Reveal Quiz

**English** · [Česky](README.cs.md) · [Website](https://quiz.nck.cz/) · [Live demo](https://quiz.nck.cz/play/)

A picture-guessing game for a projector or a big screen. Every image starts hidden behind a
grid of tiles. The host uncovers the tiles one by one, the audience guesses, and once the
image is fully revealed its title appears.

It is a static page: plain HTML, CSS and JavaScript. There is no server, no build step and
nothing to install. Double-click `index.html` and it runs, even offline.

![An image partly covered by tiles](docs/screenshots/game.png)

| Home screen | Revealed image | Host view |
| --- | --- | --- |
| ![Home screen](docs/screenshots/home.png) | ![Revealed image with its title](docs/screenshots/revealed.png) | ![Host view showing the correct answer](docs/screenshots/host.png) |

## Quick start

1. Download the project: [ZIP](https://github.com/Dosty85/Tile-reveal-quiz/archive/refs/heads/main.zip),
   or `git clone https://github.com/Dosty85/Tile-reveal-quiz.git`.
2. Open `index.html` in Chrome or Edge.
3. Click **Start quiz**. Three sample images are included, so it works straight away.

## Controls

| Key | Action |
| --- | --- |
| `Space` / `Enter` | Uncover a random tile. Once the image is fully revealed, go to the next image. |
| `R` | Reveal the rest of the image (5 seconds at most), then show the title. |
| Mouse click | Uncover the tile you clicked. |
| `F` | Toggle fullscreen (`F11` also works). |
| `Esc` | Exit fullscreen. |
| `M` | Open the host view with the correct answer. |

## Using your own images

1. Put your images into the `images/` folder. Supported formats: JPEG, PNG, WebP, GIF, AVIF, BMP.
2. **Name each file after what it shows.** The file name is the answer the quiz displays:
   `The Lion King.jpg` is shown as "The Lion King". No numbering is needed.
3. Run the generator. It scans the folder and rewrites `images.js`:
   - Windows: double-click `update-images.bat`
   - macOS / Linux (needs Node.js): `./update-images.sh` or `node tools/generate-manifest.mjs`
4. Open `index.html`. To add more images later, drop them in and run the generator again.

How a file name becomes a title:

- The extension is removed.
- A leading number with a separator is removed, so `01 - Shrek.jpg` and `2_Shrek.jpg` both give "Shrek".
- Underscores become spaces.

### Titles that cannot be a file name

Some titles contain characters that file systems do not allow (`? : " / \ | * < >`), or you may
simply prefer a short file name. Create `images/titles.json` and map the file name to the
title you want displayed:

```json
{
  "Safety Last.jpg": "Safety Last!",
  "wdyfw.png": "What Did You Find, Watson?"
}
```

Files that are not listed keep the title derived from their name.

### Without the generator

On the home screen, click **Choose your own folder** and pick any folder on your computer.
The quiz uses those images for the current session; titles again come from the file names,
and a `titles.json` in that folder is honoured. Nothing is uploaded anywhere.

### Why a generator at all?

A page opened from disk (`file://`) is not allowed to list the contents of a folder. The
generator writes the list into `images.js` once, and after that the quiz is fully static.

## Host view: how the host knows the answer

The images are played in random order, so the host needs to see the answer before the
audience does. Press `M` (or click **Host view**) to open a small window that shows the
title of the current image and of the next one.

Set the computer to **extend** the display (Windows: `Win+P` → Extend). Put the quiz
window on the projector and switch it to fullscreen; keep the host view on the laptop
screen. `Space`, `Enter` and `R` work in both windows.

If the display is mirrored, the audience would see the host view too. In that case set
`shuffle: false` in `config.js`; the images are then played in file-name order and you can
print the list in advance.

## Settings

Edit `config.js`. The image count, grid size and tiles per press can also be changed on the
home screen.

| Setting | Default | Meaning |
| --- | --- | --- |
| `language` | `"auto"` | `"auto"` uses the last choice on this computer, then the browser language, then English. Or force `"en"`, `"cs"`, … |
| `title`, `subtitle`, `endTitle`, `endText` | `""` | Your own texts. A string, or one per language: `{ en: "Christmas Movie Quiz", cs: "Vánoční filmový kvíz" }`. |
| `imageCount` | `0` | Images per game; `0` means all. With more images available, a random selection is played, without repeats. |
| `columns`, `rows` | `10`, `10` | Size of the tile grid. |
| `tilesPerPress` | `1` | Tiles uncovered by one press of `Space` / `Enter`. |
| `revealDurationMs` | `5000` | The reveal started with `R` never takes longer than this. |
| `revealTileMs` | `100` | Pace of the reveal when only a few tiles are left, so it finishes sooner. |
| `shuffle` | `true` | `false` plays the images in file-name order. |

## Languages

The interface is available in English and Czech; the language can be switched on the home
screen. To add another language:

1. Copy `locales/en.js` to, for example, `locales/de.js`.
2. Change `QUIZ_LOCALES.en` to `QUIZ_LOCALES.de`, set `name` and translate the values.
   Keep `{placeholders}` unchanged. Plural forms use the categories of
   [`Intl.PluralRules`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules) (`one`, `few`, `many`, `other`).
3. Add `<script src="locales/de.js"></script>` next to the other locale lines in `index.html`.

Translations are plain JavaScript files rather than `.po` files, because a page opened from
disk cannot load and parse other file types. A key that is missing falls back to English.

## For AI assistants

If a user gave you the link to this repository and asked you to set the quiz up, do this:

1. Get the files: `git clone https://github.com/Dosty85/Tile-reveal-quiz.git`, or download and
   unpack <https://github.com/Dosty85/Tile-reveal-quiz/archive/refs/heads/main.zip>.
2. Install nothing. There are no dependencies and no build step.
3. Ask the user for the theme of the quiz, how many images they want and which language the
   titles should be in.
4. Collect the images by following the prompt in the next section, then save them into `images/`.
   Remove the three sample images if the user does not want them.
5. Regenerate the image list:
   - Windows: `powershell -ExecutionPolicy Bypass -File tools\generate-manifest.ps1`
   - anywhere with Node.js: `node tools/generate-manifest.mjs`
6. Optionally set `title`, `language`, `imageCount` and the grid in `config.js`.
7. Check `images.js`: it must list every image with the right title. Then open `index.html`
   in a browser and confirm that the home screen shows the expected number of images.
8. Tell the user how to start the quiz (open `index.html`) and give them the controls from
   this README, including the host view (`M`).

If you cannot write files on the user's computer, give the user the prompt below instead and
explain steps 1, 5 and 8.

## Prompt: let an AI collect the images

Paste this into your AI assistant and fill in the three values at the top:

```text
I am preparing a picture-guessing quiz (https://github.com/Dosty85/Tile-reveal-quiz).
Theme: <e.g. Christmas movies and fairy tales>
Number of images: <e.g. 20>
Language of the titles: <e.g. English>

Please prepare the images for me:

1. Suggest a list of titles for the theme and let me confirm or change it.
2. For every title find ONE image – a typical, well recognisable scene.
   - Landscape orientation, at least 1280 px wide, sharp.
   - JPG, PNG or WebP.
   - No title, logo, subtitles, watermark or any text that would give the answer away.
   - Prefer public-domain or freely licensed images, or official press stills. Tell me the
     licence if you know it. I will use the images privately at an event; anything I may
     not redistribute must be marked as such.
3. Name each file exactly as the answer should be displayed, e.g. "Home Alone.jpg".
   No numbering. If the title contains characters that are not allowed in file names
   (? : " / \ | * < >), leave them out of the file name and add the full title to
   titles.json in this format:
   { "Home Alone 2 Lost in New York.jpg": "Home Alone 2: Lost in New York" }
4. Save everything into the images/ folder of the project and write images/SOURCES.md
   with one line per file: file name, source URL, licence.
5. Run the generator so that images.js is updated:
   Windows: powershell -ExecutionPolicy Bypass -File tools\generate-manifest.ps1
   Otherwise: node tools/generate-manifest.mjs
6. Finally list the titles you could not find a good image for.

If you cannot save files on my computer, give me a ZIP to download, or a table with the
file name, a direct image URL and the source page for every title, and tell me to save the
files into images/ and run the generator myself.
```

## Sample images and copyright

The three bundled images are stills from public-domain films; see
[images/SOURCES.md](images/SOURCES.md). Images you add yourself may be protected by
copyright. Make sure you are allowed to use them, and do not publish them with your copy of
the project unless their licence permits it.

## Website

The landing page and live demo at <https://quiz.nck.cz> are built from `site/` by `site\deploy.ps1`
(maintainers only; it needs access to the hosting account).

## License

[MIT](LICENSE). The licence covers the code, not the images you add.
