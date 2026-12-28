# Updating this site

Nicholas Salazar's portfolio: a static Next.js 15 site (App Router, `output: 'export'`).
Every push to `main` builds and publishes to https://nicksal21.github.io through
`.github/workflows/nextjs.yml`. If the build fails, the live site stays as it was.

## Where things live

| To change | Edit |
|---|---|
| Projects and filter categories | `src/data/projects.json` |
| Email, GitHub and LinkedIn links, RAG demo address | `src/data/site.json` |
| Bio, headings, availability, footer | `src/app/page.js` |
| Project page layout | `src/app/projects/[slug]/page.js` |
| Colors and layout | `src/app/globals.css` |
| Photo | `public/profile-photo.png` |
| Project images | `public/projects/<slug>/` |

## Add a project

Add an entry to `projects` in `src/data/projects.json`. That creates both the homepage
listing and the page at `/projects/<slug>/`. The homepage shows projects in file order.

```json
{
  "id": 6,
  "slug": "my-project",
  "title": "My Project",
  "description": "One sentence for the homepage.",
  "category": "ml",
  "icon": "BrainCircuit",
  "iconColor": "#5A7A5C",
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
  "githubUrl": "https://github.com/nicksal21/my-project"
}
```

- `id` and `slug` must be unique. Changing a `slug` breaks links to the old page.
- `category` must match an `id` in `categories`.
- Use `"#"` for a link that doesn't exist; it is then hidden.
- `icon` must be a name listed in `iconMap` in `src/app/page.js`.
- Optional live demo: `embedType` (`tableau`, `powerbi`, `flask` or `render`), `embedUrl`, `embedConfig`.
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

## Rules

- Don't invent projects, results, numbers or credentials. Ask Nicholas.
- Work on a branch and open a pull request. Merging to `main` publishes.
- Stay on Next.js 15 unless the task is the upgrade itself.
