# Meenu & Rohin · Wedding Invitation

A mobile-first digital wedding invitation: an animated intro, a scrolling card with schedule, venues and photos, and background music. It is a static site built with plain HTML, CSS and JavaScript, with **no build step and no dependencies**, and it is hosted on GitHub Pages.

**Live site:** https://rohin-git.github.io/Meenu_Rohin/

---

## Highlights

- **Animated intro:** a still opening image, then a short gold ice-flower video. The first tap starts the video and the music together. The names fade in, and a final tap opens the card.
- **Full-screen cover** with artwork prepared for each screen shape (tall phone, standard phone, desktop and tablet), so the borders are never cropped.
- **Garland and slow bloom:** poinsettias along the bottom of the cover open from bud to flower, each at a different angle.
- **Countdown, schedule and venues:** a horizontally scrolling "Where" section (engagement, wedding, reception) with map links.
- **Looping photo gallery** with heart-shaped arrows. Swipe, or tap the arrows.
- **Background music** with a mute button. It plays at the device's own volume.
- **Three versions from one page,** chosen by the link (see below).
- **Accessible and considerate:** reduced-motion support, labelled buttons, keyboard support, and no sound until the guest taps.

## Card versions

One page serves three audiences. The version is selected by a URL parameter.

| Version | Link | What is shown |
|---|---|---|
| Full | `/` | Engagement and wedding |
| Wedding only | `/?only=wedding` | Engagement details hidden |
| Engagement only | `/?only=engagement` | Wedding details, schedule and countdown hidden; cover and intro show the engagement text |

Optional parameters (combine with `&`, for example `/?only=wedding&intro=0`):

| Parameter | Effect |
|---|---|
| `intro=0` | Skip the intro |
| `replay=1` | Show the intro again (it normally plays once per visit) |
| `phase=before` / `day` / `after` | Preview the card as it will look before, on, or after the wedding (see *Wedding-day phases*) |
| `v=N` | Cache-busting number for messaging apps, for example `?v=21`. It does not change the page |

Elements are tagged in `index.html` with `data-for="engagement"` or `data-for="wedding"`. Elements without a tag are shown in every version.

## Wedding-day phases

The card changes by itself around the wedding, using India time (+05:30):

| Phase | When | What guests see |
|---|---|---|
| Before | until midnight on the wedding day | Save the date, engagement and wedding lines, countdown |
| Day | from midnight on the wedding day until 6 hours after the ceremony starts | "Today is the day" message |
| After | after that | "We're married!" thank-you message, and the *Share your memories* section |

The dates, the 6-hour window and the shared-album link are set at the top of `phase.js`. The *Share your memories* section stays hidden until `ALBUM_URL` is filled in. The engagement-only version is not affected. The messages themselves are in `index.html` (elements marked `data-phase-show`).

## Project structure

```
index.html          Content: names, dates, verse, venues, schedule, photos
style.css           All styling; colours and fonts are defined at the top (:root)
script.js           Countdown to the ceremony (India time)
phase.js            Before / on / after the wedding: switches the card automatically
intro.js            Intro screen: still image, video, names, tap to open
music.js            Background music and the mute button
bloom.js            Garland and the flower bloom on the cover
gallery.js          Looping photo gallery with heart arrows
venues.js           Scrolling "Where" cards with arrows and dots
versions.js         Selects the full / wedding-only / engagement-only version
favicon.ico, icon-32.png, apple-touch-icon.png   Browser-tab and home-screen icons
images/             Artwork, photos, link-preview picture
video/              Intro video (intro.mp4, with intro.webm as a fallback)
audio/              Background music (music.mp3)
```

## Editing the content

| To change | Edit |
|---|---|
| Names | `index.html` (cover, footer), `intro.js` (intro screen), preview tags in `<head>` |
| Wedding date and time | `index.html` (cover date, wedding line, "Where" card, "The day"), **`script.js`** (countdown target), **`phase.js`** (wedding-day phases), `intro.js` (default intro text) |
| Engagement date and time | `index.html` (engagement line and card), `versions.js` (cover and intro text for the engagement-only version) |
| Bible verse | `index.html`, the `<blockquote class="verse">` block |
| Venues and map links | `index.html`, the `<article class="venue">` cards |
| Schedule | `index.html`, the "The day" list |
| Photos | Add or replace `<img>` tags in `<section class="block photos">`. The gallery builds itself from them; two or more photos make it scroll |
| Music | Replace `audio/music.mp3` (keep the name) |
| Colours and fonts | `style.css`, the `:root` block |
| Flower positions and timing | `bloom.js` (list at the top) |

> **Keep dates consistent.** The same date appears in several files. After changing one, search the project for the old text (for example `19 April`) to catch the rest.

## Image, video and audio specifications

| File | Format and size | Used for |
|---|---|---|
| `images/hero.jpg` | JPG, 1087 × 1447 (3:4), ~360 KB | Cover on desktop and tablets |
| `images/hero-phone.jpg` | JPG, 1080 × 1920 (9:16), ~450 KB | Cover on standard phones |
| `images/hero-phone-tall.jpg` | JPG, 1080 × 2340 (about 9:19.5), ~450 KB | Cover on very tall phones |
| `images/couple.jpeg`, `images/couple-1.jpeg` | JPG, about 1000–1400 px wide, under 300 KB | Photo gallery |
| `images/florals-base.webp` | WebP, transparent | Cover garland |
| `images/poinsettia-bud.webp`, `-half.webp`, `-open.webp` | WebP, 480 × 480, transparent | Bloom stages |
| `images/divider-arch.jpg`, `images/footer-florals.jpg` | JPG | Section ornament and footer banner |
| `images/intro-poster.jpg` | JPG, 720 × 1280 | Opening still of the intro |
| `images/og-preview.jpg` | JPG, 1200 × 630 | Link-preview picture (WhatsApp and others) |
| `video/intro.mp4`, `video/intro.webm` | H.264 and VP9, 720 × 1280, ~5 s, under 1 MB each | Intro animation |
| `audio/music.mp3` | MP3, about 96–128 kbps | Background music, looped |

File names are **case-sensitive** on GitHub Pages. Use lowercase and no spaces.

## Versioning (cache busting)

Browsers, and phones especially, keep CSS and JavaScript for a long time. Every file reference in `index.html` carries a version number, for example `style.css?v=17`. **When you change a file, raise its number** (`?v=18`) so visitors download the new copy. The same applies to `?v=` references inside `style.css` and the scripts (for example `hero.jpg?v=3`, `music.mp3?v=2`).

## Running and deploying

**Preview locally:** open `index.html` in a browser. A local web server is not required.

**Deploy:** the site is served by GitHub Pages from the `main` branch, root folder (Settings → Pages). A push to `main` goes live in about a minute.

**Updating from Windows (PowerShell):**

```powershell
git clone https://github.com/rohin-git/Meenu_Rohin.git     # first time only
cd Meenu_Rohin
git status                                                   # review what changed
git add -A
git commit -m "Describe the change"
git push
```

**Branches:** `main` is the live site. Use `dev` for experiments, then open a pull request (base `main`, compare `dev`) to publish. To bring `dev` up to date with `main`, merge `main` into `dev`.

## Behaviour notes

- **Sound needs a tap.** Browsers block audio that starts on its own. The first tap on the intro screen starts the music and the video together; the speaker icon then mutes or unmutes. Music follows the device volume. On iPhones, the silent switch also mutes web audio.
- **Reduced motion.** Guests with this setting skip the intro; the flowers appear already open, and pulsing animations stop.
- **Not listed in search engines.** `index.html` carries a `noindex` tag, so the page is meant for people who have the link.
- **Intro plays once per visit.** Use `?replay=1` to see it again.
- **Missing media is handled.** If the video or audio fails to load, the intro or the music button hides itself and the card still works.

## Link previews

Messaging apps read the preview from the static `<meta property="og:…">` tags in `index.html`, and they do not run JavaScript. The preview is therefore the same for all three versions, so it is deliberately neutral (names and "Join us in celebrating", with no date). When the preview picture changes, give the file a **new name** and update `og:image`, because apps cache previews by address.

## Performance

A phone's first view loads roughly 2.5 MB: cover artwork, the garland, two photos and the intro video. The music (about 3 MB) starts downloading only after the page has finished loading. Keep new photos under about 300 KB and re-compress media before uploading.

## Credits

- **Typefaces:** Cormorant Garamond and Jost, via Google Fonts (SIL Open Font License).
- **Artwork:** AI-assisted illustrations, adapted for the web.
- **Intro animation:** rendered from a custom particle renderer, recoloured and compressed for the web.
- **Music:** add the track title, artist and licence here.

## Licence

A personal project. All rights reserved unless stated otherwise.
