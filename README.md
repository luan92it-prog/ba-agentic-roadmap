# Datum Consulting

A bilingual redesign of Datum Consulting with a corporate landing page, an interactive WebGL office, and an inline Banking Assistant. Individual services, industries, cases, and company pages have shareable links.

## Local development

Use Node.js 20 or later. The project has no runtime dependencies to install.

```sh
npm run dev
npm test
```

Open [localhost:3000](http://127.0.0.1:3000). HTML and JavaScript changes reload the page. Restart Node after server changes.

- Homepage layout and styling live in `index.html`, `src/site.js`, `src/site.css`, and `src/studio.css`.
- `detail.html?id=cloud` opens a service page. Append `&lang=vi` for Vietnamese. The language switch keeps the current page open in the selected language.
- Public company copy and asset provenance live in `src/datum-brand.js`, `src/datum-company-articles.js`, and `src/datum-company-vi.js`.
- The bilingual service, solution, industry, and case material comes from the public DatumHQ pages. Refresh it with `python3 scripts/import-datum-content.py` and review the diff before publishing.
- Copied and optimized official imagery is stored under `assets/datum/`. Article records retain their original page links.

## Banking Assistant

The Banking Assistant uses six approved, customer-facing Lending references from Knowledge Hub v3. The browser and Node API use the same routing through choices and source labels. Reference mode runs without any model API key. The eight suited characters in the WebGL studio move locally and independently from the chat.

## Share

The redesign runs on [GitHub Pages](https://luan92it-prog.github.io/ba-agentic-roadmap/). For a separate Node API host, configure `chatApiBase` in `src/config.js` and the corresponding exact frontend origin in `ALLOWED_ORIGINS`. See [architecture](ARCHITECTURE.md) for the local data flow.
