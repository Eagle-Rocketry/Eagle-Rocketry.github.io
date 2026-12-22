# Eagle Rocketry website

This repository contains the public website for Eagle Rocketry, the student rocketry organization at Cal State LA.

## 2026 redesign

The redesigned website is a static, scroll-driven experience in [`club-website/`](club-website/). It combines the Eagle Rocketry homepage, systems-engineering timeline, technical team sections, and Projects page with interactive diagrams and page transitions. There is no package installation or build step.

### Preview locally

On Windows, double-click `START-WEBSITE-PREVIEW.cmd` in the repository root. It starts the local server and opens the website automatically. Close the server window when finished.

To start it manually from the repository root, run:

```powershell
py -3 -m http.server 8766 --directory .\club-website
```

If the PowerShell prompt already ends in `\club-website>`, run:

```powershell
py -3 -m http.server 8766 --directory .
```

Then open `http://127.0.0.1:8766/`.

Use the local server because the site relies on root-relative asset paths.

## Repository structure

- `.github/workflows/deploy-website.yml` publishes the static site to GitHub Pages after changes reach `main`.
- `club-website/index.html` contains the homepage structure and public content.
- `club-website/projects/index.html` presents the liquid feed, flight operations, and solid motor diagrams.
- `club-website/assets/` contains the site styles, animation logic, and page-transition code.
- `club-website/images/` contains homepage media, technical diagrams, and team photographs.
- `club-website/models/`, `textures/`, and `videos/` contain the visual assets used by the scroll experience.
- `ARCHIVE/original-wiki-website/` preserves the original website and its internal file structure unchanged.
- `website-project-notes/` contains design direction and maintenance notes.
- `local-working-files/` exists only locally and is ignored by Git. It contains review material, backups, exports, and experimental website versions that should not be published.

## Where to make website changes

- Edit `club-website/index.html` for homepage content.
- Edit `club-website/projects/index.html` for Projects page content.
- Use the `club-website/assets/eagle-*` files for Eagle Rocketry styles and behavior. The hashed files in that folder are third-party build output and should be changed only when necessary.
- Add only approved website media to `club-website/images/`, `models/`, `textures/`, or `videos/`.
- Treat `ARCHIVE/` as read-only historical material; it is not deployed by the current Pages workflow.

## Content maintenance

- The Spring 2026 bill of materials remains on the team SharePoint and is not stored in public Git history.
- The workbook is intentionally identified as in progress because coefficient fitting and the component list are incomplete.
- The Projects page displays the team-contributed liquid feed and flight operations diagrams directly.
- The control-panel ladder logic is labeled as a work in progress.
- The BPS.Space TVC reference points to the official product page rather than republishing third-party downloads.
- Historical project summaries link to the corresponding Cal State LA capstone archive pages.

Review technical files, personal metadata, image rights, and team approval before adding new downloadable assets to the public repository.

## Design direction

The ranked inspiration links, approved visual principles, and next 3D milestone are recorded in [`website-project-notes/design-references.md`](website-project-notes/design-references.md). Review this document before making substantial visual changes.

## Deployment

The Pages workflow uploads `club-website/` directly. Changes pushed to a feature branch do not update the live site. Merge an approved pull request into `main` to deploy.

## Contributing

1. Create or update a focused branch.
2. Preview the site on desktop and mobile widths.
3. Verify external links, reduced-motion behavior, page transitions, and diagram controls.
4. Use clear commit subjects and explanatory commit bodies.
5. Open a pull request into `main` and address review feedback before merging.
