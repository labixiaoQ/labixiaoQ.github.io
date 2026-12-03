# Renmin Cheng — Academic Homepage

Next.js source for the latest personal homepage, migrated from the local
`personal_ website` export. The sidebar layout, portrait, LAMDA logo, template styles, and attribution are
preserved. Selected publication rows display original manuscript figures and citations for
the three agent papers; the RCS paper remains in the full publication list.
Architecture figures enlarge in a dialog on the current page.

## Develop and preview

```sh
npm ci
npm run dev
```

The page URLs are `/`, `/publication/`, `/software/`, and `/blog/`.
Legacy `.html` links remain available and normalize to these clean URLs, preserving
query parameters and section anchors. The export creates directory indexes for
GitHub Pages and copies aliases for old shared links.
To preview the exact GitHub Pages output:

```sh
npm test
npm start
```

Open http://localhost:3000. `npm start` serves `out/` using Python 3.
`npm test` builds the site and checks exported pages, local assets, and anchors.
Run `npm run lint` for source checks.

## Edit content

- `app/page.tsx`: biography, education, research interests, and news.
- `app/components/research.tsx`: shared publications and software projects.
- `app/components/site-shell.tsx`: profile, navigation, and contact information.
- `app/blog/page.tsx`: blog (currently no posts).
- `app/layout.tsx`: site metadata and social preview.
- `app/globals.css`: local layout and accessibility refinements.
- `public/`: images and original template resources; attribution and license
  are retained in `public/template/`.

Education, experience, and publication statuses follow the user-supplied final CV
(updated 2026-11-18). Undergraduate education is intentionally omitted.
WISE is published at TMLR (2026), and the RCS paper is published in Radar Science
and Technology (2024); HOI4-Bench and SEGUE retain their supplied submitted statuses.
Private contact details and detailed project performance claims are omitted. Publication rows use original architecture/method figures from the manuscripts;
provenance is recorded in `public/images/papers/README.md`. No blog posts, publication metrics, or extra credentials are invented.
The original template JavaScript is archived but not loaded; the responsive
navigation and profile links work without it.

## Publish

The included GitHub Actions workflow exports `out/` and deploys to GitHub Pages
on pushes to `main`. Configure **Settings → Pages → GitHub Actions** in
`labixiaoQ.github.io`. This project uses static export and needs no Next.js server.
