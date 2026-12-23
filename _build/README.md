# Building the guide

From this directory, run the following with Node 24 and npm.

```sh
npm ci
npm run build
npm test
```

Edit `template.html` for the shared layout, `publication.json` for paper information and page titles, and the JavaScript and CSS at the repository root for content and interactions. Keep the public guideline paths stable. The build renders the site's own guide, examples, and results using jsdom. It writes the HTML pages, citation file, sitemap, and robots.txt into the repository. Commit the generated files with source changes. No build step runs on the production server.

The tests load the generated files with scripts disabled and check internal links, metadata, citation fields, and the presence of results on every guideline.
