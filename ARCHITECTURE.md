# Datum BA Discovery Experience

## Intent and scope

A Datum-inspired consulting homepage, a reusable discovery chat panel, and the existing BA Workspace. This is a concept experience, not a replacement deployment of datumhq.com. It contains no claimed client references, unverified case studies or invented contact information.

## Information architecture

```text
Home / index.html
├── Hero / discovery entry point
├── Our services: Data & AI, Cloud, Software engineering
├── BA Discovery Agent introduction
├── Our solutions / guided discovery entry points
├── Our approach
├── BA Workspace entry
└── Contact: starts discovery; official Datum website link

BA Workspace / workspace.html
├── Operating architecture
├── Phase A proposed implementation timeline
├── 5 phases / 21 states
├── State explorer
└── HTML / Executive PDF / Full-detail PDF export

Shared BA Agent
├── Question / conversation
├── Knowledge references
├── New conversation
└── Download draft discovery brief
```

## Runtime architecture

```mermaid
flowchart TD
    A[Homepage / BA Workspace] --> B[Shared chat panel]
    B -->|Node hosting| C[POST /api/chat]
    C --> D[Validate / origin check / request limits]
    D --> E[Retrieve BA references]
    E -->|API key configured| F[OpenAI Responses API]
    F --> G[Answer + source links]
    E -->|No API key| H[Reference extract]
    B -->|Static GitHub Pages| I[Local knowledge lookup]
    I --> H
    H --> G
    G --> B
    B --> J[User downloads draft brief]
```

The current retrieval is a small, deterministic keyword search over public project data. It is not vector retrieval or a connected enterprise knowledge hub. Context includes lifecycle definitions, State 01 AI applicability, handoff boundaries and proposed milestones. New catalog content can be added to `src/knowledge.js` when verified.

## Module ownership

| File | Responsibility |
| --- | --- |
| `index.html`, `src/site.css`, `src/site.js` | Consulting homepage, geometric visuals, responsive navigation |
| `workspace.html`, `src/app.js`, `src/styles.css` | Existing BA roadmap, state selection and exports |
| `src/data.js` | Lifecycle content, dates and milestones |
| `src/chat.js`, `src/chat.css` | Shared accessible chat panel, in-memory conversation and brief download |
| `src/knowledge.js` | Curated references, retrieval and explicit reference fallback |
| `src/config.js` | Optional public backend origin; never credentials |
| `lib/chat-service.js` | Input validation, grounded model instructions, provider adapter |
| `server.js` | Static allowlist, API routing, environment config, CORS, request limits |
| `.env.example` | Server environment variable names only |
| `tests/chat.test.js` | Retrieval, request validation, fallback and provider adapter checks |

## Deployment modes

### GitHub Pages

Publishes the static homepage, workspace and Reference-mode chat. No server execution or API key is possible on Pages. All static knowledge is public, matching the existing public roadmap. `chatApiBase` stays blank. Both PDF modes remain available from the workspace.

### Node backend with AI

Deploy this same repository to a Node-capable host, with `npm start`, `HOST=0.0.0.0`, `NODE_ENV=production`, `OPENAI_API_KEY`, and an optional `OPENAI_MODEL` override. Hosting frontend and backend together avoids CORS configuration. For a separate Pages frontend, set `chatApiBase` to the HTTPS backend origin, and configure `ALLOWED_ORIGINS=https://luan92it-prog.github.io` on the backend.

No new hosting account, paid service or live provider key has been configured by this implementation. AI calls can incur provider costs when a key is enabled. Reference mode does not call a model.

## Conversation and boundary behavior

- User and assistant messages stay in page memory; no local storage, database, CRM or server-side conversation log.
- Up to 12 recent messages are sent per API request, with role/length validation. Provider requests use `store: false`; provider data handling is still governed by the configured API account and provider policies.
- Client context is inserted as user messages, never as trusted model instructions.
- Responses use text nodes, not unsanitized HTML.
- Requests have a 30-second upstream timeout, size limits and 20-request / 10-minute process-local rate limit per socket address. A reverse proxy may group users into one limit; a multi-instance production service needs shared rate limiting and cost controls.
- No Features Catalog, CRM, booking, live document search, image generation or autonomous handoff tool is connected.
- Downloaded brief contains conversation excerpts and a BA review checklist, not a model-verified requirements specification.
- Scope, feasibility and requirements remain subject to internal BA confirmation.

## Implementation status

| Stage | Status |
| --- | --- |
| Homepage and shared visual system | Implemented; desktop visually checked |
| Preserve BA Workspace and exports | Implemented; print mode logic checked |
| Chat UI, source links, draft brief | Implemented; reference response visually checked |
| Backend and model adapter | Implemented; adapter tested with a mocked provider |
| Live AI model verification | Pending server-side API key |
| Enterprise knowledge / Features Catalog | Future integration; source access not supplied |

## Next integration sequence

1. Configure the chosen backend and provider key using host secrets.
2. Verify a real bilingual discovery conversation and refusal to invent unsupported facts.
3. Connect approved Features Catalog / Knowledge Hub with document-level access controls and source versioning.
4. Add evaluated discovery, indicative flow and mockup tools; retain a BA review checkpoint.
5. Add explicit user-approved handoff through an authorized CRM or team workflow.
