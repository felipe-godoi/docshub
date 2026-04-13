# Tasks: Redesign Visual da Interface

**Input**: Design documents from `/specs/003-visual-redesign/`
**Prerequisites**: [plan.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/003-visual-redesign/plan.md), [spec.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/003-visual-redesign/spec.md), [research.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/003-visual-redesign/research.md), [data-model.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/003-visual-redesign/data-model.md), [contracts/ui-redesign.yaml](/home/felipe/Documents/estudos/vibecode/docshub/specs/003-visual-redesign/contracts/ui-redesign.yaml), [quickstart.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/003-visual-redesign/quickstart.md)

**Tests**: Validation tasks are included because the plan requires accessibility, empty-state, smoke, and lint verification for the redesigned UI.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g. US1, US2, US3)
- Every task includes an exact file path

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish the task scaffolding and shared UI workspace for the redesign

- [X] T001 Create the redesign task inventory and target file map in `/home/felipe/Documents/estudos/vibecode/docshub/specs/003-visual-redesign/tasks.md`
- [X] T002 Create the shared UI component directory structure in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/ui/`
- [X] T003 [P] Create a UI primitives barrel export in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/ui/index.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build the shared visual foundation that all user stories depend on

**⚠️ CRITICAL**: No user story work should start before this phase is complete

- [X] T004 Define semantic design tokens, shared surface styles, and focus treatment in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/styles/index.css`
- [X] T005 [P] Implement shared button and action-group primitives in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/ui/button.ts`
- [X] T006 [P] Implement shared input, textarea, and field-message primitives in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/ui/field.ts`
- [X] T007 [P] Implement shared card, section-header, and feedback-banner primitives in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/ui/surface.ts`
- [X] T008 [P] Implement shared navigation-item and shell-layout primitives in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/ui/navigation.ts`
- [X] T009 [P] Implement shared empty, loading, and data-list state primitives in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/ui/state.ts`
- [X] T010 Wire the shared primitives exports and naming conventions in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/ui/index.ts`
- [X] T011 Document the UI contract-to-primitive mapping in `/home/felipe/Documents/estudos/vibecode/docshub/specs/003-visual-redesign/contracts/ui-redesign.yaml`

**Checkpoint**: Foundation ready, user story implementation can begin

---

## Phase 3: User Story 1 - Navegar uma interface mais clara e consistente (Priority: P1) 🎯 MVP

**Goal**: Deliver a clearer shell and page hierarchy across the main routes without changing route behavior or business flows.

**Independent Test**: Navigate the primary routes and confirm that headers, content regions, navigation emphasis, and section hierarchy are consistent while existing route targets still work.

### Implementation for User Story 1

- [X] T012 [P] [US1] Rebuild the global shell header, navigation, and content framing in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/app-shell.ts`
- [X] T013 [US1] Preserve and restyle route-active navigation behavior in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/app/router.ts`
- [X] T014 [P] [US1] Apply the management-page layout pattern to `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/projects-page.ts`
- [X] T015 [P] [US1] Apply the management-page layout pattern to `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/project-documents-page.ts`
- [X] T016 [P] [US1] Apply the management-page layout pattern to `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/review-queue-page.ts`
- [X] T017 [P] [US1] Apply the detail/editor page hierarchy patterns to `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/document-reader-page.ts`
- [X] T018 [P] [US1] Apply the detail/editor page hierarchy patterns to `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/document-editor-page.ts`
- [X] T019 [P] [US1] Apply the detail/editor page hierarchy patterns to `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/ai-context-page.ts`
- [X] T020 [US1] Align cross-page spacing, headings, and section wrappers across the page renderers in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/`
- [X] T021 [US1] Update shell and route smoke expectations for the redesigned hierarchy in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/tests/smoke/project-collaboration.smoke.test.ts`

**Checkpoint**: User Story 1 is independently functional when the main routes share a consistent shell and page hierarchy

---

## Phase 4: User Story 2 - Interagir com componentes padronizados e previsíveis (Priority: P2)

**Goal**: Standardize component appearance and state behavior for actions, fields, cards, lists, and feedback across the existing workflows.

**Independent Test**: Execute existing create/edit/review/export interactions and confirm that equivalent controls share the same visual variants and state behavior across pages.

### Implementation for User Story 2

- [X] T022 [P] [US2] Refactor project form controls and action groups to shared primitives in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/projects-page.ts`
- [X] T023 [P] [US2] Refactor the document editor form to shared field and button primitives in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/document-editor-form.ts`
- [X] T024 [P] [US2] Refactor the review decision form to shared field and button primitives in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/review-decision-form.ts`
- [X] T025 [P] [US2] Refactor the project sidebar and side-panel cards to shared surface primitives in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/project-sidebar.ts`
- [X] T026 [P] [US2] Refactor the version history panel and reader-side support panel to shared list and surface primitives in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/version-history-panel.ts`
- [X] T027 [P] [US2] Refactor the AI context export panel to shared card, action, and feedback primitives in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/ai-context-export-panel.ts`
- [X] T028 [US2] Standardize loading, empty, success, and error treatments in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/projects-page.ts`
- [X] T029 [US2] Standardize table/list density, badges, and row action hierarchy in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/project-documents-page.ts`
- [X] T030 [US2] Standardize list/table hierarchy and feedback states in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/review-queue-page.ts`
- [X] T031 [US2] Add or update primitive rendering coverage for standardized component states in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/tests/unit/accessibility.spec.ts`
- [X] T032 [US2] Add or update empty/loading/feedback coverage for standardized state messaging in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/tests/unit/empty-states.spec.ts`

**Checkpoint**: User Story 2 is independently functional when shared component variants and state treatments are consistent across existing workflows

---

## Phase 5: User Story 3 - Usar a aplicação com conforto em diferentes dispositivos e com acessibilidade preservada (Priority: P3)

**Goal**: Preserve usability across responsive widths and keyboard-driven interaction after the redesign.

**Independent Test**: Use the redesigned pages at narrow and wide widths and via keyboard-only navigation, confirming readable layouts, visible focus, and accessible controls.

### Implementation for User Story 3

- [X] T033 [P] [US3] Add responsive shell, navigation, and page-region behavior in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/app-shell.ts`
- [X] T034 [P] [US3] Add responsive management-page behavior for forms and lists in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/projects-page.ts`
- [X] T035 [P] [US3] Add responsive supporting-panel behavior in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/document-editor-page.ts`
- [X] T036 [P] [US3] Add responsive reader/detail behavior in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/document-reader-page.ts`
- [X] T037 [P] [US3] Add responsive export/detail behavior in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/ai-context-page.ts`
- [X] T038 [US3] Audit and correct keyboard focus order and visible focus states across shared primitives in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/ui/`
- [X] T039 [US3] Strengthen accessibility assertions for labels, headings, and controls in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/tests/unit/accessibility.spec.ts`
- [X] T040 [US3] Update smoke coverage for responsive-safe primary flows in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/tests/smoke/review-publication.smoke.test.ts`
- [X] T041 [US3] Update smoke coverage for responsive-safe AI context navigation in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/tests/smoke/ai-context-management.smoke.test.ts`

**Checkpoint**: User Story 3 is independently functional when the redesigned interface remains responsive, keyboard navigable, and visually accessible

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final consistency sweep, verification, and documentation updates across all stories

- [X] T042 [P] Consolidate any remaining one-off visual treatments into shared primitives in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/`
- [X] T043 Update feature implementation notes and validation guidance in `/home/felipe/Documents/estudos/vibecode/docshub/specs/003-visual-redesign/quickstart.md`
- [X] T044 Run frontend verification and capture any necessary fixes from `pnpm --filter frontend test` and `pnpm --filter frontend lint`
- [X] T045 Run repository verification and capture any necessary fixes from `pnpm test && pnpm run lint`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies, can start immediately
- **Phase 2 (Foundational)**: Depends on Phase 1 and blocks all user stories
- **Phase 3 (US1)**: Depends on Phase 2
- **Phase 4 (US2)**: Depends on Phase 2 and can proceed after US1 if the team wants lower integration risk
- **Phase 5 (US3)**: Depends on Phases 2 and the shared primitives introduced for US1 and US2
- **Phase 6 (Polish)**: Depends on the completion of all desired user stories

### User Story Dependencies

- **US1 (P1)**: Starts after Foundational completion and is the MVP slice
- **US2 (P2)**: Starts after Foundational completion, but benefits from the page hierarchy established in US1
- **US3 (P3)**: Starts after shared primitives and redesigned layouts exist, because it validates and hardens them for accessibility and responsive use

### Within Each User Story

- Shared layout or primitive updates before page-specific cleanup
- Page implementations before test expectation updates
- Verification updates before final phase validation commands

### Parallel Opportunities

- **Foundational**: T005-T009 can run in parallel because they target separate primitive files
- **US1**: T014-T019 can run in parallel after T012 and T013 define the shell and navigation baseline
- **US2**: T022-T027 can run in parallel because they target separate page/component files
- **US3**: T033-T037 can run in parallel once the common shell behavior is established

---

## Parallel Example: User Story 1

```bash
Task: "Apply the management-page layout pattern to /home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/projects-page.ts"
Task: "Apply the management-page layout pattern to /home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/project-documents-page.ts"
Task: "Apply the management-page layout pattern to /home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/review-queue-page.ts"
Task: "Apply the detail/editor page hierarchy patterns to /home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/document-reader-page.ts"
Task: "Apply the detail/editor page hierarchy patterns to /home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/document-editor-page.ts"
Task: "Apply the detail/editor page hierarchy patterns to /home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/ai-context-page.ts"
```

---

## Parallel Example: User Story 2

```bash
Task: "Refactor the document editor form to shared field and button primitives in /home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/document-editor-form.ts"
Task: "Refactor the review decision form to shared field and button primitives in /home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/review-decision-form.ts"
Task: "Refactor the project sidebar and side-panel cards to shared surface primitives in /home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/project-sidebar.ts"
Task: "Refactor the AI context export panel to shared card, action, and feedback primitives in /home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/ai-context-export-panel.ts"
```

---

## Parallel Example: User Story 3

```bash
Task: "Add responsive management-page behavior for forms and lists in /home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/projects-page.ts"
Task: "Add responsive supporting-panel behavior in /home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/document-editor-page.ts"
Task: "Add responsive reader/detail behavior in /home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/document-reader-page.ts"
Task: "Add responsive export/detail behavior in /home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/ai-context-page.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Validate shell consistency, route hierarchy, and unchanged flow behavior before proceeding

### Incremental Delivery

1. Finish Setup + Foundational to establish the shared visual system
2. Deliver US1 for global hierarchy and navigation consistency
3. Deliver US2 for component/state consistency
4. Deliver US3 for accessibility and responsive hardening
5. Finish with Phase 6 verification and cleanup

### Parallel Team Strategy

1. One developer defines the shared token layer while others prepare primitive files during Phase 2
2. After US1 shell decisions land, page-level refactors can split by route
3. After primitive variants stabilize, supporting component refactors and responsive hardening can proceed in parallel

## Notes

- [P] tasks target separate files and should not be started before their dependency phase is complete
- User story labels map directly to the stories in `spec.md`
- The redesign must preserve current business flows, API usage, and archive/delete semantics
- Shared primitives should absorb repeated styling instead of introducing more page-specific class drift
- Validation tasks are required by the plan and constitution before implementation is considered complete
