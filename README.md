# Diego Hernández — Resume Site

A dynamically-generated résumé site. All content (bio, work history, projects, education, contacts) lives as data in `js/resumeBuilder.js` and is rendered into the page at load time — update the data, not the HTML.

**Live site:** https://diegohdez90.github.io/frontend-nanodegree-resume/

## How it works

`index.html` ships with empty section containers (`#header`, `#workExperience`, `#projects`, `#education`, `#letsConnect`). On load:

1. `js/helper.js` defines a set of HTML string templates (e.g. `HTMLworkStart`, `HTMLskills`) with `%data%` placeholders.
2. `js/resumeBuilder.js` defines the actual content as JS objects (`bio`, `work`, `projects`, `education`), then fills the templates with that data using jQuery and appends the result into the matching container.
3. A small inline script at the bottom of `index.html` hides any section that ended up empty (e.g. no `.project-entry` elements → the Projects section is hidden).

## Project structure

```
.
├── index.html          # Page shell — empty section containers, template hides empty sections
├── css/
│   └── style.css        # Design system: navy/amber palette, Space Grotesk + JetBrains Mono + Inter
├── js/
│   ├── jQuery.js         # jQuery (vendored, not modified)
│   ├── helper.js         # HTML template strings + template-related helpers (Internationalize button, click tracking)
│   └── resumeBuilder.js  # All résumé content (bio, work, projects, education) + render logic
└── img/
    └── profile.svg        # Monogram avatar used for bio.bioPic
```

## Updating content

All edits happen in `js/resumeBuilder.js`:

| Section | Variable | Notes |
|---|---|---|
| Name, role, contacts, headline | `bio` | `bio.skills` drives the skill chips; `bio.bioPic` points to `img/profile.svg` |
| Work history | `work.jobs` | Array of `{ employeer, title, dates, location, description }`. `description` accepts HTML (`<p>`, `<code>`, `<a>`) |
| Projects | `projects.projects` | Array of `{ title, dates, description }` |
| Education & courses | `education.schools` / `education.onlineCourses` | Formal degrees and online coursework, rendered separately |

Any section left empty (e.g. `work.jobs = []`) is automatically hidden by `index.html`'s cleanup script — no need to touch the markup.

## Design system

Defined as CSS custom properties at the top of `css/style.css`:

- **Colors:** deep navy (`--navy-900`) hero/footer, amber (`--amber-500`) as the single accent — carried over from the site's original branding
- **Type:** `Space Grotesk` for headings, `Inter` for body copy, `JetBrains Mono` for dates, tags, and inline `<code>` — a small nod to the audience this résumé is written for
- Section headers are prefixed with a mono `//` comment mark (e.g. `// Work Experience`)

## Local preview

No build step — open `index.html` directly in a browser, or serve the folder with any static file server:

```bash
python3 -m http.server 8000
```

## History

Previously included an interactive Google Map (via the Google Maps JavaScript API) plotting bio/education/work locations. That integration, its API key, and all related code have been removed.
