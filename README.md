# 매일 Maeil

Maeil teaches the Korean alphabet in 13 short lessons. It includes all 40 modern initial consonants and vowels, 124 vocabulary entries and 41 syllable building targets. It works in a desktop browser and as an installable mobile web app.

## Run locally

Use Node.js 22.12+ or 24 and npm.

```sh
npm ci
npm run dev
```

Open [Maeil on localhost](http://127.0.0.1:4731/maeil-hangul/). The base path is configured for the existing GitHub Pages repository.

- `npm test` runs all tests and repeats date and streak tests in New York and Seoul time zones.
- `npm run lint` checks the source.
- `npm run build` generates the website in `dist`, including a 404 fallback for GitHub Pages and a versioned offline cache.
- `npm run preview` serves the production build for testing. Stop the dev server first.
- `npm run standalone` generates a single file in `dist/Maeil.html`. It embeds fonts, art and all audio, and uses hash navigation. Open it directly in a desktop browser. A phone should use the hosted app.

## Appearance and sound

Maeil opens in dark mode by default. Choose Dark or Light under Settings → Appearance. The local preference uses `maeil-theme` independently of learning progress. Sound effects control taps, answer tones and celebrations separately from Korean pronunciation. The answer chime rises at three and five correct answers in a row and resets on a miss. Streak extensions and milestones have distinct fanfares. Run `python scripts/generate-sfx.py` to regenerate the original WAVs.

## Progress

One finished lesson or 20 XP extends the streak once per local date. A freeze covers one missed day if the entire gap can be covered. Earn one every seven streak days and hold up to two. Milestones occur at 3, 7, 14, 30, 60 and 100 days.

Earn 10 XP per first-try lesson answer and 15 XP for the first completion of a lesson. Practice and review give 5 XP per first-try answer. Complete all three daily quests for an automatic 25 XP bonus once per local day. Replaying a lesson counts toward the lesson quest. A missed item stays in review even if the same lesson asks the reverse question. Successful reviews schedule it for 1, 3 and then 7 days later.

Progress uses the existing `maeil-progress-v1` browser storage key. Existing lesson IDs and streak records carry over on the same site and browser profile. The new daily answer counter starts at zero for older saves. Progress does not sync between browsers, devices, local files and the website. Private browsing and clearing site data can remove progress.

## GitHub Pages

The repository's existing workflow publishes pushes to `main` to [the hosted site](https://wumbo101.github.io/maeil-hangul/). Review changes on a branch first. For the supplied patch, start with a clean checkout of revision `e5de6d1aa880238c672f668ce7fed9754144aa09`, then use `git apply --check path/to/Maeil.patch` followed by `git apply path/to/Maeil.patch`. The source ZIP already has the changes applied.

On a phone, load the HTTPS site and use Add to Home Screen or Install. Allow the first connected session to finish caching before going offline. The web app bundles Korean speech, sound effects, the typefaces and the artwork. The device's Korean voice is a fallback.

See [the curriculum and audio review](REVIEW.md) for the language references and limitations. [Artwork notes](ARTWORK.md) document the source of the banner.
