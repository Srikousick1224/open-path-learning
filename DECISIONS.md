# Product and architecture decisions

## 1. Ship one authored path first

**Decision:** The initial catalog is one complete, four-week HTML and CSS path with explicit outcomes, three practice steps, free attributed material, and a mini-project per week.

**Reason:** One coherent path is easier to review and improve than a broad catalog of thin plans. The path is data-driven so additional routes can be introduced without changing the rendering model.

## 2. Keep content in typed data

**Decision:** Learning content lives in **src/data/paths.ts**, keyed by locale. Application labels live in **src/i18n/translations.ts**.

**Reason:** New paths and translations should not require duplicating the interface. Stable IDs keep learner progress intact as content is edited.

## 3. Store learner state on-device

**Decision:** A versioned localStorage document stores checklist completion, saved resource IDs, weekly notes, and project links. The chosen locale is saved separately.

**Reason:** People can begin immediately and retain ownership of their work. The browser is the only storage location in this version; clearing browser data also clears this copy.

## 4. Export an open format

**Decision:** Export produces a Markdown file containing completion state, notes, project links, and saved resource links.

**Reason:** Markdown is readable, portable, and does not need an account or a special viewer.

## 5. Cache the app shell, not third-party lessons

**Decision:** A small service worker pre-caches the built shell and same-origin assets. Course pages remain external links and need an internet connection.

**Reason:** The learning checklist and locally stored progress should remain available in low-connectivity situations while upstream publishers retain ownership of their content.

## 6. Use React, TypeScript, Vite, and CSS

**Decision:** Use a small Vite single-page app, strict TypeScript, system fonts, and modular plain CSS rather than a large component or animation library.

**Reason:** The feature set is intentionally focused; a light build chain and one stylesheet are easy to run and extend.

## 7. Translate the path as well as the controls

**Decision:** English is the default and Spanish is the proof-of-concept locale. Week descriptions, steps, projects, resources, and interface controls are localized.

**Reason:** A language switch that translates only the buttons would leave the learning experience inaccessible.

## 8. No account or analytics in the MVP

**Decision:** There is no authentication, server API, analytics SDK, or network call for learner data.

**Reason:** The first release is a static learning companion; local ownership is a core product promise.

