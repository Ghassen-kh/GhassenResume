# Ghassen Khalouaoui · Resume site

Personal resume site, live at **https://ghassen-kh.github.io/GhassenResume/**.

Built with Angular 22 (standalone components, signals, zoneless change detection) and plain SCSS: no UI library, no icon font.

## Editing the content

Everything shown on the page lives in [`src/app/data/profile.ts`](src/app/data/profile.ts):
experience, selected work, skills, languages, certificates and links. Components only render that data.

Images (portrait, certificate scans, club logos) are in `public/assets/`.

## Develop

```bash
npm install
npm start          # http://localhost:4200
```

## Deploy to GitHub Pages

```bash
npm run deploy:gh  # builds with base href /GhassenResume/ and pushes dist to the gh-pages branch
```
