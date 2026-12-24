# Building the guide

From this directory, run the following with Node 24 and npm.

```sh
npm ci
npm run build
npm test
```

Edit `template.html` for the shared layout, `publication.json` for paper information and page titles, and the JavaScript and CSS at the repository root for content and interactions. Keep the public guideline paths stable. The build renders the site's own guide, examples, and results using jsdom. It writes the HTML pages, citation file, sitemap, and robots.txt into the repository. Commit the generated files with source changes. No build step runs on the production server.

The tests load the generated files with scripts disabled and check internal links, metadata, citation fields, and the presence of results on every guideline.

## Guideline overviews

The Overview tab is the default view. Use `#examples`, `#datasets` or `#models` to link to other views. Each static page also contains one example and its results tables for readers without JavaScript.

`overview.cjs` reuses the wide and portrait SVG plots from `cards.cjs` and adds two comparisons per guideline. E1, E2 and E5 use the dataset averages in `data.js`. E3, E4 and E6 use the paper tables identified in the source. Keep the corresponding rows in `methods.js` in sync with the displayed comparisons.

## Sharing cards

Run `npm run cards` after editing a guideline or its evidence. This refreshes the homepage’s two 2160 × 3840 images (rendered by `grid.cjs` from the homepage table and the 11 primary examples), the 33 primary PNGs (wide 1200 × 630, square 1080 × 1080, and 9:16 at 1080 × 1920), their alternative text and the Open Graph and Twitter metadata. Commit the generated `card-index.json`, PNGs, and pages. The ordinary build requires no browser. The card renderer uses local Chrome on macOS, or set `CHROME_PATH` to a Chrome or Chromium executable elsewhere. Set `CARD_EXPORT_DIR` to an absolute directory to export all three sets, preview sheets and alternative text.

G3 includes 17 additional examples in all three formats. `needs.cjs` pairs short prompt labels with the two error rates from each E1 and E2 dataset. The main shopping example and each alternate page have their own preview metadata. Only the main guideline is included in the sitemap. Commit the extra images and nested pages along with the main cards. The standalone guide embeds the alternate images for offline use.

The chart inputs in `cards.cjs` come from the paper's E1, E3, E4, E5 and E6 contrasts and the guide's judgment tasks. G1 shows the mean true positive rate across the 13 E1 datasets, giving each dataset equal weight. G5 uses relative changes. The increase from 20.4% to 24.5% is approximately 20% relative to the neutral ranking error. The G9 partial dots represent fractions of an effective independent prediction. The additional Petrona italic font for the card titles uses the same SIL Open Font License as the website fonts (see `assets/petrona-LICENSE.txt`).
