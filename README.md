# Personal Portfolio

A static portfolio built with HTML, CSS, and vanilla JavaScript. The current milestone
includes a Home page and a design-system preview. About, Projects, and project detail
pages have not been created yet.

## Preview

From the repository root, start a local static server:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000/> for the Home page or
<http://localhost:8000/design-system.html> for the design-system specimen. No dependencies
or build step are required.

## Foundation files

- `index.html` is the Home page. Personal details and the portrait are clearly marked
  placeholders to replace with the owner's own material.
- `design-system.html` is a temporary visual specimen for evaluating the shared styles.
- `assets/css/site.css` contains the color, typography, spacing, layout, component, and
  responsive foundations.
- `assets/js/site.js` contains the small accessible menu-preview interaction.

The preview text is illustrative only; personal details and project content should be
added from the owner's own material.
