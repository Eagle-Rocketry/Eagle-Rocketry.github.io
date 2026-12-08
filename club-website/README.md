# Eagle Rocketry 2026 website

This folder contains Eagle Rocketry's scroll-driven homepage and Projects page. The experience adapts the structure and motion of the Flight 12 reference website with Eagle Rocketry content, branding, technical diagrams, team photographs, and navigation.

## Preview

From the repository root, run:

```powershell
py -3 -m http.server 8766 --directory .\club-website
```

If the terminal is already inside `club-website`, run:

```powershell
py -3 -m http.server 8766 --directory .
```

Then open `http://127.0.0.1:8766/`.

The site uses root-relative asset paths, so serve `club-website` as the web root rather than opening `index.html` directly. Windows users can also double-click `START-WEBSITE-PREVIEW.cmd` in the repository root.

## Notes

- The homepage includes the club overview, four technical teams, systems-engineering timeline, current project, community links, and Discord contact route.
- The Projects page presents the liquid feed, flight operations, and solid motor diagrams with inspectable full-resolution views.
