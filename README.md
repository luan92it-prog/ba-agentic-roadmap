# Datum BA Discovery Experience

Datum-inspired consulting homepage with shared BA discovery chat and a 5-phase / 21-state BA Workspace.

## Run locally

Node.js 20+ recommended. No dependencies to install.

```sh
npm run dev
```

- Home: http://localhost:3000
- BA Workspace: http://localhost:3000/workspace.html
- Save HTML/CSS/JS to reload. Restart the server after changes to backend files or `.env`.
- Tests: `npm test`.

## Chat modes

**Reference mode** works immediately, including GitHub Pages. It searches the included BA references and displays source extracts. It is not generative AI.

**AI mode** requires a server-side `OPENAI_API_KEY`. Copy `.env.example` to `.env`, set the key locally and restart the server. Never commit real credentials. Optional `OPENAI_MODEL` selects the model. The default adapter uses the [OpenAI Responses API](https://developers.openai.com/api/reference/resources/responses/methods/create).

Chats stay in page memory. Refresh or New conversation clears them. Download discovery brief creates a text draft containing conversation excerpts and a BA review checklist. No handoff is sent to an external team.

## Edit

- Home: `index.html`, `src/site.css`, `src/site.js`.
- Workspace: `workspace.html`, `src/styles.css`, `src/app.js`.
- Lifecycle / milestones: `src/data.js`.
- Knowledge / retrieval: `src/knowledge.js`.
- Chat UI: `src/chat.js`, `src/chat.css`.
- AI adapter: `lib/chat-service.js`.
- Runtime: `server.js`.

## Timeline and exports

Phase A: **10/12/2026–31/03/2027**. Four proposed milestones and deliverables, pending BA Lead confirmation. Implementation defaults to Planned; AI applicability is tracked separately.

In BA Workspace:
- **Export HTML** downloads a standalone interactive roadmap; chat is omitted from the offline artifact.
- **Executive overview PDF** includes architecture, timeline and lifecycle overview.
- **Full detail PDF** adds all 21 state details, each starting on a new page.
- Select Save as PDF in the print dialog. Phase open/closed states are restored afterward.

## Deployment

GitHub Pages runs the homepage, workspace and reference lookup. It cannot run the Node API.

For live AI, deploy the repository to a Node host with `npm start`, `HOST=0.0.0.0`, `NODE_ENV=production`, and the API key in host secrets. The same server serves frontend and backend. For separate static hosting, set `chatApiBase` in `src/config.js` and the exact frontend origin in backend `ALLOWED_ORIGINS`.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for structure, data flow, limitations and integration stages.
