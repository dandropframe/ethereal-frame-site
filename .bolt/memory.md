# Project memory

## Product intent & audience

- Project appears to be a portfolio/gallery showcasing projects (including one named "Mount Floret") with thumbnail imagery per project.

## Brand personality & voice

- No distinct voice or tone signals observed yet.

## Visual design & UX direction

- Projects are represented by thumbnail images; gallery and per-project thumbnails are treated as separate concerns (thumbnail swaps shouldn't affect the rest of the gallery).

## Decisions, constraints & rationale

- Framework: Vite + React.
- Asset updates (e.g., swapping a project thumbnail) are done surgically — only the target image reference changes; other gallery content is untouched.
- Build verification follows asset/content changes.

## Open questions & assumptions

- Assumed: project data (titles, thumbnails) lives in a local data structure or component config; exact location not yet confirmed.
- Unknown: full scope of the app beyond the project gallery; whether thumbnails come from local assets or external URLs.