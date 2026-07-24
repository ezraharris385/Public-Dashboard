# AI Projects Hub

A clean, public showcase of my AI and machine learning projects — organized by
type, with a description for each. It's **view-only**: anyone can browse and
read about the projects without running anything. Built as a single static
website (no server, no build step, no dependencies) so it's fast, free to host,
and easy to share on a résumé.

**Live site:** `https://ezraharris385.github.io/Public-Dashboard/`
_(available once GitHub Pages is turned on — see below)._

---

## ✏️ How to customize (the only two files you'll touch)

Everything is data-driven. You don't need to know how to code the page — just
edit two plain files:

### 1. `assets/js/config.js` — your name & links
Set your name, headline, intro sentence, and any contact links (email, GitHub,
LinkedIn). Comments in the file explain each field.

### 2. `assets/js/projects.js` — your projects
This holds two lists:

- **`CATEGORIES`** — the project *types* (e.g. "Generative AI", "Computer
  Vision"). Add, rename, remove, or reorder these.
- **`PROJECTS`** — one block per project. Copy an existing block and edit it.
  Each project supports:

  | Field     | Required | What it is |
  |-----------|----------|------------|
  | `title`   | ✅       | Project name |
  | `type`    | ✅       | Which category `id` it belongs to |
  | `summary` | ✅       | One or two sentences shown on the card |
  | `details` | optional | Longer description (shown under "Read more") |
  | `tech`    | optional | List of tools, e.g. `["Python", "PyTorch"]` |
  | `year`    | optional | e.g. `"2025"` |
  | `status`  | optional | e.g. `"Live"`, `"Prototype"`, `"In progress"` |
  | `links`   | optional | Buttons like demo/code/write-up; leave `[]` for none |

The projects currently in the file are **realistic examples** — replace them
with your own.

### Preview your changes locally
Just open `index.html` in any browser (double-click it). Everything runs in the
browser — no install needed. To be extra safe you can serve it:

```bash
# from the project folder
python3 -m http.server 8000
# then visit http://localhost:8000
```

---

## 🌐 Publish it for free with GitHub Pages

A workflow (`.github/workflows/deploy.yml`) auto-publishes the site every time
you push to your default branch. To turn it on **once**:

1. On GitHub, open your repo and go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Done. Every push republishes the site automatically — no merge or pull
   request needed.

Your public URL will be:
`https://ezraharris385.github.io/Public-Dashboard/`

Put that link on your résumé and share it with anyone.

> Want a custom domain (e.g. `projects.yourname.com`)? Add it under
> **Settings → Pages → Custom domain**.

---

## Features

- 📂 Projects grouped by type, in the order you choose
- 🔍 Instant search across titles, descriptions, and tech
- 🏷️ Filter buttons per category
- 🌗 Light / dark mode toggle (remembers the visitor's choice)
- 📱 Fully responsive — looks good on phones and laptops
- ⚡ No dependencies, no build step, loads instantly
- ♿ Keyboard-accessible and screen-reader friendly

## Project structure

```
.
├── index.html                  # the page shell
├── assets/
│   ├── css/styles.css          # styling & theming
│   └── js/
│       ├── config.js           # ← edit: your name & links
│       ├── projects.js         # ← edit: your projects & categories
│       └── app.js              # rendering logic (no need to edit)
├── .github/workflows/deploy.yml# auto-deploy to GitHub Pages
└── .nojekyll                   # tells Pages to serve files as-is
```
