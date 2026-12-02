# Eagle Rocketry 2026 website

This folder contains Eagle Rocketry's scroll-driven homepage and Projects page. The experience adapts the structure and motion of the Flight 12 reference website with Eagle Rocketry content, branding, technical diagrams, team photographs, and navigation.

## Preview

From the repository root, run:

```powershell
py -3 -m http.server 8766 --directory flight12-clone
```

Then open `http://127.0.0.1:8766/`.

The site uses root-relative asset paths, so serve `flight12-clone` as the web root rather than opening `index.html` directly.

## Notes

- The homepage includes the club overview, four technical teams, systems-engineering timeline, current project, community links, and Discord contact route.
- The Projects page presents the liquid feed, flight operations, and solid motor diagrams with inspectable full-resolution views.
