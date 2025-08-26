
# GitGlance — Open Source GitHub Project Explorer

A client-only React (Vite, JavaScript) app to explore GitHub repositories with **filters, sorting, analytics, bookmarking, notes, CSV export, shareable URLs, dark mode, keyboard shortcuts, and loading skeletons**.

**Stack**: React + Vite (JS), Tailwind CSS, React Router, React Query, Chart.js, idb-keyval, marked + DOMPurify.

> ⚠️ Security note: This app uses a **client-exposed GitHub Personal Access Token (PAT)** to increase rate limits. This is suitable **only for personal/development use**. Do **not** deploy with a shared/production token.

## Features
- Search across **name, description, README (via general search)** with **filters**: Language, Stars, Updated Since (Last Week/Month/Year), Topics, License.
- **Sorting** by stars, forks, updated.
- **Pagination** for large result sets.
- **Repo details** page with README preview, stars/forks/issues, **last release**, **top contributors**, analytics charts:
  - Stars vs Forks (bar)
  - Issues opened vs closed (last 30 days, line)
  - Top 5 contributors (bar)
- **Bookmarks + Notes** (IndexedDB), **CSV export** of bookmarks.
- **Shareable URLs** preserve filters and search state.
- **Dark mode** (system default + toggle).
- **Keyboard shortcut** `/` to focus search.
- **Toasts** for feedback; **skeletons** while loading.

## Prerequisites (Windows)
- [Node.js 18+](https://nodejs.org/) and npm (bundled).
- VS Code recommended.

## Setup (Windows + VS Code)
1. **Download and unzip** the project.
2. Open the folder in **VS Code**.
3. Create `.env` in the root and add:
   ```env
   VITE_GITHUB_TOKEN=YOUR_TOKEN_HERE
   ```
   - Create a **fine-grained or classic PAT** with public repo read permissions.
4. Install dependencies:
   ```bash
   npm install
   ```
5. Run dev server:
   ```bash
   npm run dev
   ```
6. Open the URL shown (default `http://localhost:5173`).

### Build & Preview
```bash
npm run build
npm run preview
```

## How it works
- **Trending by default**: We construct a GitHub Search query that uses `stars` and a recent `pushed` window (from the Updated filter) and sort by `stars`.
- **PAT usage**: Vite injects `VITE_GITHUB_TOKEN` at build-time; requests include `Authorization: token ...` header.
- **README rendering**: `/repos/:owner/:repo/readme` → Base64 → sanitized HTML (DOMPurify) → displayed.
- **Issues analytics**: For each day of the last 30 days, two Search queries fetch `total_count` for opened/closed issues. Cached by React Query.

## Accessibility
- Uses semantic HTML, labels, and keyboard focus affordances; targets WCAG 2.1 AA where reasonable.

## Testing (Playwright)
- Install browsers once: `npx playwright install`
- Run tests: `npm test`
- Tests will **skip** network calls if no `VITE_GITHUB_TOKEN` is present.

## Lint/Format
- `npm run lint` / `npm run format`

## Routes
- `/explore` — main dashboard (default)
- `/bookmarks` — saved repos + notes
- `/repo/:owner/:name` — details view

## Limits
- GitHub Search caps at 1,000 results; pagination limited.
- PAT is visible in the browser DevTools; not for production.

---

© 2025 GitGlance
