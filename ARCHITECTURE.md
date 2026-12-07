# Datum Consulting architecture

## Routes and content

- `index.html` groups services, solutions, industries, success stories, company, and contact around the interactive studio and inline Banking Assistant.
- `detail.html?id=<id>` displays the source-backed article with optional figures, FAQ, images, and a table of contents. The `lang=vi` query applies to both routes, and local links preserve the selected language.
- `src/navigation.js` provides the responsive dropdown menu shared by both templates. The landing page is rendered by `src/site.js`; article layout and section anchors come from `src/detail.js`.
- DatumHQ offers public pages in English and Vietnamese. `scripts/import-datum-content.py` refreshes nine offerings and six cases in both languages. Company-related content and official asset URLs have separate records with original source links.

## Runtime

```mermaid
flowchart LR
    A[Corporate landing] --> B[WebGL office]
    B --> C[Local motion simulation]
    A --> D[Inline Banking Assistant]
    D -->|Node hosting| E[POST /api/chat]
    E --> F[Validate messages and context]
    F --> G[Approved customer-general routing]
    D -->|GitHub Pages| G
    G --> H[Answer / choices / source / context]
    H --> D
```

Office motion is entirely local and decorative. It never calls AI, reads customer messages, sends requests or changes chat state. The scene and the assistant share only the landing page layout.

## Motion

The miniature office uses WebGL with generated mesh primitives and neutral material colors. The architecture was reused from the existing 127.0.0.1:8766 office. Character rigs were rebuilt with navy/charcoal jackets, white shirts, ties, lapels, trouser legs, articulated arms and leather shoes.

Each consultant has a state machine:

```text
desk → standing → walking out → activity → walking back → sitting → desk
```

Schedules are staggered with varied desk rest periods. At most three characters leave their desk concurrently. Routes avoid known furniture bounds and re-plan around colleagues when blocked. Walking uses smoothed speed and heading, distance-based gait, arm/leg movement and short activity gestures. Offscreen/hidden scenes stop advancing. Reduced-motion starts the scene paused; a user can pause/resume explicitly. The drawing buffer is limited to 2.5M pixels.

## Knowledge boundary

Only the six supplied CUSTOMER_GENERAL / PUBLISHED Lending summaries from the existing local Knowledge Hub package were imported. The public bundle retains titles, versions and public Knowledge Hub root links. It omits internal admin/revision URLs, hashes and evidence IDs. English excerpts are translations of the supplied Vietnamese summaries, with no added lending rules.

The current assistant is reference-only, even if a historical OPENAI_API_KEY environment variable exists. There is no autonomous banking advice or model call. Unsupported topics identify the content gap. Conversation state stays in page memory and in request payloads, without a server database or analytics log. New conversation clears this local state after confirmation.

## Modules

| Module | Responsibility |
| --- | --- |
| `site.js` / `site.css` / `studio.css` | Corporate landing and interactive studio layout |
| `navigation.js` / `site-locale.js` | Responsive dropdowns, keyboard navigation, and language-aware URLs |
| `detail.js` / `detail.css` | Source-backed, bilingual detail pages |
| `office.js` | Meshes, suit rigs, camera and picking |
| `office-motion.js` | Pure deterministic simulation, scheduling, routing and avoidance |
| `chat.js` | Inline conversation, choices, language, source labels and error recovery |
| `knowledge.js` | Guided reference routing and context normalization |
| `banking-content.js` | Public customer-general source excerpts |
| `chat-service.js` | Request validation and server reference adapter |
| `server.js` | Static files, chat API, origins, payload/request limits and local reload |

## Verification

- Guided banking navigation, English/Vietnamese excerpts and unsupported-topic boundaries.
- Invalid message roles, payload limits and context normalization.
- No internal revision/evidence metadata in the public knowledge package.
- A simulated 10-minute office run: all eight consultants leave desks, at most three active, return-to-desk transitions and no furniture-center collisions.
- Pause freezes motion; resume clamps elapsed time to prevent teleportation.
- Live browser review for the layout, camera, menu and guided conversation.

## Deployment

GitHub Pages works without a backend or key because the public approved knowledge package is bundled with the client. Node hosting also validates and routes requests on the server. The server does not expose the archive, environment files or implementation modules under `lib/`. A static deployment serves `index.html`, `detail.html`, `src/`, and `assets/datum/`.
