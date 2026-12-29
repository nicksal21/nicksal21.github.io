# Updating this site

Nicholas Salazar's portfolio: a static Next.js 15 site (App Router, `output: 'export'`).
Every push to `main` builds and publishes to https://nicksal21.github.io through
`.github/workflows/nextjs.yml`. If the build fails, the live site stays as it was.

## Where things live

| To change | Edit |
|---|---|
| Projects and filter categories | `src/data/projects.json` |
| Headline, bio, availability, email and profile links | `src/data/site.json` |
| Homepage layout and section headings | `src/app/page.js`, `src/app/components/ProjectList.js` |
| Header and footer | `src/app/components/SiteHeader.js`, `src/app/layout.js` |
| Project page layout | `src/app/projects/[slug]/page.js` |
| Colors and layout | `src/app/globals.css` |
| Photo | `public/profile-photo.png` |
| Project images | `public/projects/<slug>/` |

## Add a project

Add an entry to `projects` in `src/data/projects.json`. That creates both the homepage
listing and the page at `/projects/<slug>/`. The homepage shows projects in file
order, and the first one leads the page at full width.

```json
{
  "id": 6,
  "slug": "my-project",
  "title": "My Project",
  "description": "One sentence for the homepage.",
  "category": "ml",
  "date": "January 2027",
  "libraries": ["Python"],
  "features": ["What it does"],
  "tags": ["Python"],
  "technologies": ["Python"],
  "summary": "A paragraph for the project page.",
  "challenge": "The problem.",
  "solution": "What was built.",
  "results": ["What came out of it"],
  "liveUrl": "#",
  "githubUrl": "https://github.com/nicksal21/my-project",
  "cover": {
    "src": "/projects/my-project/cover.webp",
    "alt": "What the image shows",
    "caption": "What it is and where it came from.",
    "width": 1400,
    "height": 875
  }
}
```

- `id` and `slug` must be unique. Changing a `slug` breaks links to the old page.
- `category` must match an `id` in `categories`.
- Use `"#"` for a link that doesn't exist; it is then hidden.
- `cover` is optional but matters most: show the project's real output or data, not a stock
  picture or an icon. Use 1400 x 875 and keep anything important away from the edges, which
  get cropped. `"bleed": true` is for art with a transparent background, like the radar scan.
- Optional live demo: `embedType` (`tableau`, `powerbi`, `flask` or `render`), `embedUrl`, `embedConfig`.
  It loads when the visitor presses a button. `demoNote` tells them what they need to use it.
- If visitors need their own API key, set `requirement` (one bold sentence on the homepage) and
  `keyNotice` (`title`, `text`, `linkText`, `linkUrl`) for the box on the project page.
  `exampleUrl` adds a button to an example that needs no key.
- Optional `screenshots`: a list of `{ "src", "alt", "caption" }`, with files in `public/`.

`src/data/project_manager.py` is a desktop editor for the same file
(`python src/data/project_manager.py`). It keeps fields it doesn't show.

## Check before publishing

```bash
npm ci
npm run lint
npm run build     # writes the site to out/
npm run dev       # preview at http://localhost:3000
```

## Design

- Colors are tokens at the top of `globals.css`, each with a light and a dark value. Use the
  tokens, never raw hex.
- Teal and green are too light for text on a light background. Use `--teal-text` for teal text.
- Green appears once: the availability badge.
- One typeface, Archivo: wide for headings, normal width for everything else.

## Rules

- Don't invent projects, results, numbers or credentials. Ask Nicholas.
- Work on a branch and open a pull request. Merging to `main` publishes.
- Stay on Next.js 15 unless the task is the upgrade itself.
