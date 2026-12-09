<div align="center">

# ✦ OPEN PATH

### Small steps. Real skills. Your progress stays yours.

**A free, four-week path from your first HTML page to a published web project.**

[Start learning](#the-four-week-path) · [Run it locally](#run-it-locally) · [Your data](#your-data-stays-yours)

[Open the live site](https://srikousick1224.github.io/open-path-learning/)

</div>

---

## Your next step is already here

The web has an overwhelming number of tutorials. Open Path gives beginners a simple route through the foundations: learn a little, practice a little, and build something you can share.

- **Four weekly milestones** with short actions and clear outcomes
- **Free, attributed resources** from MDN Web Docs, freeCodeCamp, and GitHub Docs
- **Four small projects** with checkable acceptance criteria
- **English + Spanish** course content and interface
- **Automatic local saving** for progress, saved links, notes, and project URLs
- **Markdown export** that you can keep, edit, or share
- **Offline app shell** after a successful online load
- **No account, analytics, or remote storage**

## The four-week path

| Week | Focus | You will build |
| --- | --- | --- |
| 01 | Semantic HTML | A profile page with meaningful structure |
| 02 | CSS foundations | A readable, styled article or recipe |
| 03 | Flexbox, Grid, responsive design | A local guide that adapts to a phone |
| 04 | Accessibility and launch | A portfolio landing page with a public link |

Every resource includes its publisher and an estimated time. Each project has a short brief and acceptance checklist, so you know when to move on.

## Run it locally

You need Node.js 20.19+ or 22.12+ and npm.

    npm install
    npm run dev

Open the local URL printed by Vite. To check the production build:

    npm run typecheck
    npm run build
    npm run preview

The `main` branch deploys automatically to GitHub Pages through GitHub Actions.

## Your data stays yours

Open Path saves your checklists, notes, saved resource IDs, project links, and language preference in your browser's localStorage. The app does not send that information to a server. Use **Export progress** to download a portable Markdown snapshot.

The offline app shell is cached after the app loads successfully online. Previously opened course pages belong to their publishers and may still need an internet connection. Clearing this browser's site data removes the local copy, so export a backup if you want one.

## Add another path or language

- Put course content in **src/data/paths.ts**.
- Add interface copy in **src/i18n/translations.ts**.
- Keep checklist IDs stable when editing content so saved progress remains attached to the right step.

## Project notes

- [Product brief](PRODUCT_BRIEF.md)
- [Architecture decisions](DECISIONS.md)

Built with React, TypeScript, Vite, and plain CSS. Designed mobile-first for a calm, low-bandwidth learning session.

