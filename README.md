# Happy Birthday, Pheello — An Interactive Birthday Gift Website
 
A personal, single-page birthday website made as a surprise gift. Visitors are greeted by a 3D gift box. Each click makes the box bigger and shake, and on the third click it bursts into confetti and the page scrolls down to reveal a scrapbook-style birthday page with a sliding photo film strip, polaroids, a handwritten message and background music.
 
**Live site:** [https://mbali-coder504.github.io/Birthday-Website/]
**Made by:** Mbali Dladla
**For:** Pheello Modise
**Date:** 7 December 2026
 
---
 
## Table of contents
 
1. [About the project](#about-the-project)
2. [Features](#features)
3. [How the experience works](#how-the-experience-works)
4. [Built with](#built-with)
5. [Project structure](#project-structure)
6. [Running it locally](#running-it-locally)
7. [Customising the site](#customising-the-site)
8. [Deploying with GitHub Pages](#deploying-with-github-pages)
9. [Responsive design](#responsive-design)
10. [Accessibility](#accessibility)
11. [Troubleshooting](#troubleshooting)
12. [Credits and notes](#credits-and-notes)
 
---
 
## About the project
 
This project was created to turn a normal birthday message into something the recipient has to *open*. Instead of landing straight on a page, the visitor sees a closed gift box and has to tap it three times. The box grows with every tap, and the last tap triggers a confetti explosion before the birthday page appears.
 
The birthday page itself follows a design originally made in Canva: black-and-white photography, red lettering, film-strip graphics, polaroid photos and hand-drawn flower line art. It was rebuilt as a real website so that it works on any phone or computer, plays music, and has a live, moving photo slideshow.
 
## Features
 
- **Interactive 3D gift box:** grows larger with each of 3 clicks, with a shake animation and a small confetti puff on clicks 1 and 2.
- **Confetti explosion:** a large, custom-built confetti effect (no external library) on the third click, with extra bursts from the bottom corners.
- **Automatic scroll:** after the explosion the birthday page appears and the browser scrolls down to it smoothly. Scrolling is locked until then so the surprise can't be skipped.
- **Hero section:** full-screen black-and-white photo with "HAPPY BIRTHDAY" in red lettering.
- **Moving film strip:** a photo slideshow that moves from right to left and loops continuously until the visitor leaves.
- **Name and polaroids:** "Pheello Modise" in red script above three tilted polaroid photos, decorated with cameras, a cake doodle and flower line art.
- **Film-reel section:** a framed portrait next to a handwritten-style birthday message.
- **Background music:** an audio player (play/pause and volume) fixed to the top-right corner. Music starts on the first gift click.
- **"Open the gift again" button:** in the footer, resets the whole experience so the gift can be opened again.
- **Footer:** "Enjoy your birthday - Mbali Dladla | 2026/12/07".
- **Fully responsive:** fills the screen on desktop and adapts to phones and tablets.
 
## How the experience works
 
1. **Gift page:** a closed gift box and the hint *"Tap the box to open it"*. Three dots show progress.
2. **Click 1 and 2:** the box shakes and scales up (about 1.4× then 1.85×) with a small confetti puff. The hint text changes. The music also starts on the first click, because browsers only allow audio after a user interaction.
3. **Click 3:** the box grows once more, pops and fades, and the confetti explodes.
4. **Reveal:** about 1.4 seconds later the birthday page is shown and the page scrolls down to it automatically. Page scrolling is unlocked.
5. **Birthday page:** the visitor scrolls through the hero photo, the sliding film strip, the name and polaroids, and the message section.
6. **Replay:** the footer button scrolls back up, resets the gift and lets it be opened again. The music keeps playing.
 
## Built with
 
| Technology | Used for |
|---|---|
| **HTML5** | Page structure (gift page, hero, strip, collage, reel, footer, audio player) |
| **CSS3** | Layout (flexbox, aspect-ratio, `clamp()`), animations (shake, pop, film-strip scroll), responsive design |
| **Vanilla JavaScript** | Click counter, gift scaling, confetti (HTML `<canvas>`), slideshow builder, audio controls, scroll handling |
| **Google Fonts** | Italiana (title), Pinyon Script (name), Reenie Beanie (handwritten message), Fredoka (gift page) |
| **Canva** | Original design and the decorative graphics (cameras, flowers, cake doodle, film strips) |
| **GitHub Pages** | Free hosting |
 
The site is plain HTML, CSS and JavaScript.
 
## Project structure
 
```
Happy-Birthday/
├── index.html          # The whole site: HTML, CSS and JavaScript
├── images/             # All photos and graphics
│   ├── ...             # Hero photo, slideshow photos, polaroids, film-strip image,
│   │                   # cameras, flowers, cake doodle
│   └── song.mp3        # Background music (or wherever your file is stored)
└── README.md           # This file
```
 
> The exact file names inside `images/` may differ from the list above. Whatever names you use, the paths in `index.html` must match them exactly, including capital letters.
 
## Running it locally
 
No installation is needed.
 
1. Download or clone the repository:
   ```bash
   git clone https://github.com/Mbali-coder504/Happy-Birthday.git
   ```
2. Open the folder and double-click `index.html`. It opens in your default browser.
3. Tap the gift box three times.
 
For the best results, use a current version of Chrome, Edge, Firefox or Safari.
 
## Customising the site
 
Everything is edited in `index.html`.
 
**Change the slideshow photos**
Find the `SLIDES` list in the `<script>` section at the bottom of the file and add, remove or rename paths:
```js
var SLIDES = [
  'images/slide-1.jpg',
  'images/slide-2.jpg',
  // add more here
];
var SECONDS_PER_SLIDE = 3;   // lower number = faster movement
```
 
**Change the song and its title**
Update the `src` of the `<audio id="song">` tag and the text inside `<span class="ptitle">`.
 
**Change the name, message or footer**
Edit the text in the `.name` heading, the `.note` paragraph and the `.foot` paragraph.
 
**Change the colours**
The main red is the `--red` variable at the top of the CSS:
```css
:root { --red: #e0201b; }
```
 
**Change the fonts**
Edit the Google Fonts `<link>` in the `<head>` and the `font-family` values in the CSS.
 
**Change the number of gift clicks**
In the script, edit the `scales` array and the `clicks < 3` check.
 
## Deploying with GitHub Pages
 
1. Make sure `index.html` is in the **root** of the repository, not inside another folder.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the **/ (root)** folder, then click **Save**.
5. Wait 1 to 2 minutes. The site is published at:
   `https://<username>.github.io/<repository-name>/`
 
Every time you commit a change to `main`, the site updates automatically.
 
## Responsive design
 
- The site is **full width** on desktop. The hero photo fills the screen height.
- On **phones and tablets**, sizes scale with the screen using `clamp()` and viewport units. The hero is slightly shorter on phones so the film strip is visible sooner.
- The polaroid collage keeps its proportions and stays centred on large screens.
- The volume slider is hidden on very small screens. The play/pause button and song title remain.
- The layout adapts to phone notches and browser bars using `viewport-fit=cover` and safe-area insets.
 
## Accessibility
 
- The gift is a real `<button>` with a label, so it works with a keyboard and screen readers, and it has a visible focus outline.
- Photos have descriptive `alt` text, and decorative graphics are hidden from assistive technology.
- The music player has labelled play/pause and volume controls.
- Users who have "reduce motion" turned on in their system settings get fewer animations on the gift page.
 
## Troubleshooting
 
| Problem | Likely cause and fix |
|---|---|
| **404 on GitHub Pages** | `index.html` is not in the root, or Pages is set to the `/docs` folder. Use **Settings → Pages → main / (root)**. |
| **Images are missing** | File names or capital letters in the code don't match the uploaded files, or the names contain spaces or brackets. Use simple names like `fountain.jpg`. |
| **No music** | The audio path is wrong, or the browser blocked autoplay. Press the play button in the top-right corner. |
| **Slideshow shows grey blocks** | The paths in the `SLIDES` list don't match your image files. |
| **Page loads slowly on phones** | Images or the song are too large. Compress photos (under about 1 MB each) and keep the MP3 small. |
| **Changes don't appear after uploading** | Wait a minute for Pages to rebuild, then refresh with Ctrl+F5 (or clear the browser cache on mobile). |
 
## Credits and notes
 
- **Concept and content:** Mbali Dladla
- **Recipient:** Pheello Modise 
- **Design inspiration:** a Canva birthday collage, rebuilt as a working website
- **Fonts:** Italiana, Pinyon Script, Reenie Beanie and Fredoka from [Google Fonts](https://fonts.google.com/), used under the SIL Open Font License
- **Music:** the background song is the property of its artist and label. It is used here only for a private birthday gift. If you make the site public or share it widely, replace it with music you have the rights to use.
- **Photos:** personal photos, used with permission. Please don't copy or reuse them.
 
---
 
*Enjoy your birthday — Mbali Dladla | 2026/12/07* 🎉
 
