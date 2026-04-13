# Quickstart: Redesign Visual da Interface

## Goal

Implement a full visual refresh for the existing frontend by introducing a consistent DocsHub UI foundation, shared page patterns, and explicit component states without changing current business behavior.

## Frontend

1. Consolidate the visual foundation in `frontend/src/styles/index.css`:
   - define semantic tokens for color roles, typography rhythm, spacing, surfaces, and focus treatment
   - replace the single `.panel` helper with a broader set of shared utilities or primitive-level classes
2. Introduce reusable UI primitives under the existing frontend structure, starting with the surfaces most reused by current pages:
   - buttons and action groups
   - inputs and textareas
   - cards/panels
   - navigation items
   - list/table containers
   - feedback and empty states
3. Rebuild the global shell in `frontend/src/components/app-shell.ts` to establish:
   - consistent page width and spacing
   - stronger product identity
   - clearer primary navigation and active-route affordances
4. Apply the shared patterns to the existing pages in `frontend/src/pages/`:
   - `projects-page.ts`
   - `project-documents-page.ts`
   - `review-queue-page.ts`
   - `document-reader-page.ts`
   - `document-editor-page.ts`
   - `ai-context-page.ts`
5. Update shared supporting components in `frontend/src/components/` so page-local visuals stop diverging:
   - `project-sidebar.ts`
   - `document-editor-form.ts`
   - `review-decision-form.ts`
   - `version-history-panel.ts`
   - `ai-context-export-panel.ts`
6. Preserve all existing interaction flows, route behavior, and API usage while replacing ad hoc visual treatments with the shared primitives.

## Verification

1. Extend `frontend/tests/unit/accessibility.spec.ts` to cover redesigned focus, labeling, and descriptive markup expectations.
2. Extend `frontend/tests/unit/empty-states.spec.ts` to cover standardized empty-state messaging and calls to action where applicable.
3. Add or update focused frontend tests for shared primitives and the app shell as needed.
4. Run `pnpm --filter frontend test`.
5. Run `pnpm --filter frontend lint`.
6. Run `pnpm test && pnpm run lint` before merge if the workspace is stable enough for full validation.

## Expected Outcome

- The application presents a more intentional and modern identity across all primary screens.
- Users encounter consistent hierarchy, spacing, feedback, and interaction states across reusable components.
- Existing tasks and route flows remain intact while accessibility and responsive behavior are preserved.

## Implementation Notes

- The shared visual system is implemented through `frontend/src/styles/index.css` and the local primitives under `frontend/src/components/ui/`.
- The global shell and primary route pages were updated without changing backend APIs or the hash-based navigation model.
- Verification completed with `pnpm --filter frontend test`, `pnpm --filter frontend lint`, `pnpm test`, and `pnpm run lint`.
