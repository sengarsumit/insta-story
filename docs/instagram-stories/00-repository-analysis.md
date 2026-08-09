# Instagram Stories Repository Analysis

## Existing stack

- Repository state at inspection time: empty workspace with only `.git/`
- Existing framework: none detected
- Existing language setup: none detected
- Existing package manager: none configured in the repo; `npm` is available on the machine

## Relevant directories

- `.git/`: initialized repository metadata
- `docs/instagram-stories/`: feature documentation entry point for this task
- `src/`: new application source directory for the Stories experience
- `public/`: new static asset directory for local story images, avatars, and story data

## Existing conventions

- No application code, routing, styling system, lint setup, or test setup existed before implementation
- Because the repository is blank and the task explicitly says this is a self-sustained project, the feature will be implemented as a new in-repo app rather than bolted onto a missing shell

## Entry point for this feature

- Planned application entry: `src/main.tsx`
- Planned top-level feature composition: `src/App.tsx`
- Planned external story data source: `public/data/stories.json`

## Styling approach

- No existing styling system was present
- Chosen approach for this implementation: plain CSS in `src/styles.css`
- Reasoning: smallest dependency footprint, easy to keep mobile-first, and appropriate for a blank repository

## Testing approach

- No existing tests or runner were present
- Planned lightweight setup: Vitest + Testing Library for component-level behavior
- Focus: story viewer navigation and auto-advance behavior

## Build/run commands

- Before implementation: none existed
- Planned commands after scaffold:
  - `npm install`
  - `npm run dev`
  - `npm run build`
  - `npm run typecheck`
  - `npm run test`

## Assumptions

- The repository is intentionally blank and may be used for a standalone deliverable
- A small React + Vite + TypeScript app is an acceptable project shape because there is no existing framework to reuse
- Desktop-specific layout work is intentionally limited; the app will present a constrained mobile frame on wider screens
- Story assets can be local static files created inside `public/`
