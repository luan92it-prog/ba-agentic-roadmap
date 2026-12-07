# Datum Banking Experience

A Datum-branded landing page matching the approved office-and-assistant mockup. The consulting studio is a real WebGL scene, not a generated background image. Eight suited consultants autonomously work, walk, take breaks and return to their desks.

## Run

Node.js 20+ recommended; no dependencies to install.

```sh
npm run dev
```

Open http://localhost:3000. Save HTML/CSS/JS to reload. Restart after backend changes. Run `npm test` for banking knowledge and office-motion tests.

## Experience

- Corporate navigation: click/keyboard dropdowns, responsive mobile menu.
- Banking / Data & AI / Cloud / Software Engineering capability tabs.
- Left: interactive Datum office with eight suited characters, staggered activity schedules, obstacle-aware routes, colleague avoidance, zoom, rotate, reset, pause/resume and accessible team roster.
- Right: inline Banking Assistant, guided topic choices, source labels, English/Vietnamese chat and new conversation.
- No BA roadmap, lifecycle advice or internal project workspace is part of the landing page.

## Banking content

The existing local Banking Assistant supplied six PUBLISHED / CUSTOMER_GENERAL Lending excerpts from Knowledge Hub v3. Only the customer summaries and public source root were imported. Internal revision URLs, hashes and evidence IDs were omitted.

The assistant uses approved reference content, not model-generated banking advice. Supported flow: Retail Banking → Lending → overview / general flow / product families. Topics without an approved summary explicitly report the limitation. No live Knowledge Hub integration or model API key is required. The office staff are decorative simulations; they do not perform backend tasks or represent a staffed live chat.

## Files

- `index.html`, `src/site.css`, `src/site.js`: approved layout, navigation, tabs and responsive styling.
- `src/office.js`: actual office geometry, suited character rigs, camera, picking and rendering.
- `src/office-motion.js`: independently testable movement simulation and obstacle routing.
- `src/chat.js`: inline conversation interface and request/error handling.
- `src/knowledge.js`, `src/banking-content.js`: banking routing and approved summaries.
- `lib/chat-service.js`: server-side message validation and reference response.
- `server.js`: static allowlist, chat API, origin controls and request limits.
- `archive/`: preserved earlier drafts; not used or served by the Node application.

## Share

GitHub Pages runs the same interface and customer-reference logic in the browser. A Node host uses the same-origin API. For a separately hosted backend, configure `chatApiBase` in `src/config.js` and its exact frontend origin in `ALLOWED_ORIGINS`.

The page is a design concept, not a deployment to datumhq.com. Success stories and full company/contact content link to the official Datum website rather than inventing projects or claims.
