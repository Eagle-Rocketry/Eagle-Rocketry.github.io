# Eagle Rocketry website

This repository contains the public website for Eagle Rocketry, the student rocketry organization at Cal State LA.

## 2026 redesign

The redesigned website is a static, scroll-driven experience in [`flight12-clone/`](flight12-clone/). It combines the Eagle Rocketry homepage, systems-engineering timeline, technical team sections, and Projects page with interactive diagrams and page transitions. There is no package installation or build step.

### Preview locally

From the repository root, run a static file server against the site folder. For example:

```powershell
py -3 -m http.server 8766 --directory flight12-clone
```

Then open `http://127.0.0.1:8766/`.

Use the local server because the site relies on root-relative asset paths.

## Repository structure

- `.github/workflows/jekyll.yml` publishes the static site to GitHub Pages after changes reach `main`.
- `flight12-clone/index.html` contains the homepage structure and public content.
- `flight12-clone/projects/index.html` presents the liquid feed, flight operations, and solid motor diagrams.
- `flight12-clone/assets/` contains the site styles, animation logic, and page-transition code.
- `flight12-clone/images/` contains homepage media, technical diagrams, and team photographs.
- `flight12-clone/models/`, `textures/`, and `videos/` contain the visual assets used by the scroll experience.
- `assets/` contains engineering source files and diagrams contributed by team members.

## Content maintenance

- The Spring 2026 bill of materials remains on the team SharePoint and is not stored in public Git history.
- The workbook is intentionally identified as in progress because coefficient fitting and the component list are incomplete.
- The Projects page displays the team-contributed liquid feed and flight operations diagrams directly.
- The control-panel ladder logic is labeled as a work in progress.
- The BPS.Space TVC reference points to the official product page rather than republishing third-party downloads.
- Historical project summaries link to the corresponding Cal State LA capstone archive pages.

Review technical files, personal metadata, image rights, and team approval before adding new downloadable assets to the public repository.

## Design direction

The ranked inspiration links, approved visual principles, and next 3D milestone are recorded in [`docs/design-references.md`](docs/design-references.md). Review this document before making substantial visual changes.

## Deployment

The Pages workflow uploads `flight12-clone/` directly. Changes pushed to a feature branch do not update the live site. Merge an approved pull request into `main` to deploy.

## Contributing

1. Create or update a focused branch.
2. Preview the site on desktop and mobile widths.
3. Verify external links, reduced-motion behavior, page transitions, and diagram controls.
4. Use clear commit subjects and explanatory commit bodies.
5. Open a pull request into `main` and address review feedback before merging.
