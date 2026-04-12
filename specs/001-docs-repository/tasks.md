# Tasks: Repositório Oficial de Documentações

**Input**: Design documents from `/specs/001-docs-repository/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: The specification includes mandatory user scenarios and independent test criteria, so this task list includes story-level integration and end-to-end tests.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (`[US1]`, `[US2]`, `[US3]`)
- Every task includes an exact file path

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the monorepo structure, package management, and local development tooling.

- [X] T001 Create the pnpm workspace files in `/home/felipe/Documents/estudos/vibecode/docshub/package.json` and `/home/felipe/Documents/estudos/vibecode/docshub/pnpm-workspace.yaml`
- [X] T002 Scaffold the Vite vanilla TypeScript frontend in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/package.json`, `/home/felipe/Documents/estudos/vibecode/docshub/frontend/index.html`, and `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/main.ts`
- [X] T003 Scaffold the NestJS + Fastify backend in `/home/felipe/Documents/estudos/vibecode/docshub/backend/package.json`, `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/main.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/app.module.ts`
- [X] T004 [P] Configure TailwindCSS and frontend build tooling in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/tailwind.config.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/frontend/postcss.config.js`, and `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/styles/index.css`
- [X] T005 [P] Configure TypeScript, Jest, and Vitest settings in `/home/felipe/Documents/estudos/vibecode/docshub/backend/tsconfig.json`, `/home/felipe/Documents/estudos/vibecode/docshub/backend/jest.config.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/frontend/tsconfig.json`, and `/home/felipe/Documents/estudos/vibecode/docshub/frontend/vitest.config.ts`
- [X] T006 [P] Create the Docker development stack in `/home/felipe/Documents/estudos/vibecode/docshub/infra/docker/docker-compose.yml`, `/home/felipe/Documents/estudos/vibecode/docshub/backend/Dockerfile`, and `/home/felipe/Documents/estudos/vibecode/docshub/frontend/Dockerfile`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build the shared application foundation that blocks all user stories.

**⚠️ CRITICAL**: No user story work should begin until this phase is complete.

- [X] T007 Define the Prisma datasource, enums, and base models in `/home/felipe/Documents/estudos/vibecode/docshub/backend/prisma/schema.prisma`
- [X] T008 Generate the initial Prisma migration in `/home/felipe/Documents/estudos/vibecode/docshub/backend/prisma/migrations/`
- [X] T009 [P] Implement Prisma access and environment configuration in `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/config/env.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/database/prisma.service.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/database/prisma.module.ts`
- [X] T010 [P] Implement shared backend error handling and request logging in `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/common/filters/http-exception.filter.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/common/interceptors/logging.interceptor.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/common/http/api-error.ts`
- [X] T011 [P] Implement authentication and role guards in `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/auth/auth.module.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/auth/auth.service.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/auth/auth.controller.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/auth/session.guard.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/auth/roles.guard.ts`
- [X] T012 [P] Create backend test helpers and application bootstrap for e2e tests in `/home/felipe/Documents/estudos/vibecode/docshub/backend/test/helpers/test-app.ts` and `/home/felipe/Documents/estudos/vibecode/docshub/backend/test/helpers/test-prisma.ts`
- [X] T013 [P] Create the frontend application shell, API client, and route-state bootstrap in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/app/bootstrap.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/services/api-client.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/app/router.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/app-shell.ts`
- [X] T014 Reconcile and extend the API contract for project navigation, version history, search, archive actions, and AI readiness in `/home/felipe/Documents/estudos/vibecode/docshub/specs/001-docs-repository/contracts/docs-repository.openapi.yaml`
- [X] T015 Create the backend module skeletons for projects, documents, change requests, reviews, and AI context in `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/projects/projects.module.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/documents/documents.module.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/change-requests/change-requests.module.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/reviews/reviews.module.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/ai-context/ai-context.module.ts`

**Checkpoint**: Foundation ready. User story implementation can now proceed in priority order.

---

## Phase 3: User Story 1 - Publish reviewed official documentation (Priority: P1) 🎯 MVP

**Goal**: Allow a chief editor to review proposed changes, approve or reject them, and expose only the approved official version to readers.

**Independent Test**: Create a change request for an existing document, approve or reject it as chief editor, and verify that only approved content becomes the official version while rejected changes remain non-published.

### Tests for User Story 1

- [X] T016 [P] [US1] Add e2e coverage for review approval and rejection flows in `/home/felipe/Documents/estudos/vibecode/docshub/backend/test/e2e/review-publication.e2e-spec.ts`
- [X] T017 [P] [US1] Add frontend smoke coverage for the editorial review journey in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/tests/smoke/review-publication.smoke.test.ts`

### Implementation for User Story 1

- [X] T018 [P] [US1] Implement document version and review persistence rules in `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/documents/documents.repository.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/change-requests/change-requests.repository.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/reviews/reviews.repository.ts`
- [X] T019 [P] [US1] Implement chief editor review and publication services in `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/reviews/reviews.service.ts` and `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/documents/publication.service.ts`
- [X] T020 [US1] Implement the change request detail and review endpoints in `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/change-requests/change-requests.controller.ts` and `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/reviews/reviews.controller.ts`
- [X] T021 [US1] Implement the official document read and version history endpoints in `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/documents/documents.controller.ts` and `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/documents/documents.service.ts`
- [X] T022 [P] [US1] Build the review queue and decision UI in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/review-queue-page.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/review-decision-form.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/modules/reviews/review-store.ts`
- [X] T023 [P] [US1] Build the official document reader and version history UI in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/document-reader-page.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/version-history-panel.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/modules/documents/document-reader-store.ts`
- [X] T024 [US1] Wire the frontend editorial workflow to the review and document APIs in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/services/reviews-api.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/services/documents-api.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/app/router.ts`

---

## Phase 4: User Story 2 - Collaborate on project-scoped documentation (Priority: P2)

**Goal**: Let collaborators create and organize project-scoped documentation and submit independent changes without crossing project boundaries.

**Independent Test**: Create multiple projects, add collaborators, create documents inside one project, submit changes from different collaborators, and verify that the correct project scope is preserved throughout.

### Tests for User Story 2

- [X] T025 [P] [US2] Add e2e coverage for project-scoped document creation and submission in `/home/felipe/Documents/estudos/vibecode/docshub/backend/test/e2e/project-collaboration.e2e-spec.ts`
- [X] T026 [P] [US2] Add frontend smoke coverage for project navigation and document authoring in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/tests/smoke/project-collaboration.smoke.test.ts`

### Implementation for User Story 2

- [X] T027 [P] [US2] Implement project and membership persistence in `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/projects/projects.repository.ts` and `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/projects/project-memberships.repository.ts`
- [X] T028 [P] [US2] Implement document creation, project-scoped listing, search, archive, and submission services in `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/projects/projects.service.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/documents/documents.service.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/change-requests/change-requests.service.ts`
- [X] T029 [US2] Implement project, membership, and document authoring endpoints in `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/projects/projects.controller.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/documents/documents.controller.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/change-requests/change-requests.controller.ts`
- [X] T030 [P] [US2] Build the project dashboard and project-scoped document list UI in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/projects-page.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/project-documents-page.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/project-sidebar.ts`
- [X] T031 [P] [US2] Build the document editor and change request submission UI in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/document-editor-page.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/document-editor-form.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/modules/editor/editor-store.ts`
- [X] T032 [US2] Wire project-scoped navigation, search, and authoring APIs in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/services/projects-api.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/services/search-api.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/services/change-requests-api.ts`

---

## Phase 5: User Story 3 - Use official documentation as trusted AI context (Priority: P3)

**Goal**: Allow official project documentation to be flagged as AI-ready and exported with trustworthy metadata for future AI consumption.

**Independent Test**: Mark approved official documents as AI-ready, export a project context payload, and verify that drafts or rejected content are excluded while metadata remains complete.

### Tests for User Story 3

- [X] T033 [P] [US3] Add e2e coverage for AI-ready tagging and context export in `/home/felipe/Documents/estudos/vibecode/docshub/backend/test/e2e/ai-context-export.e2e-spec.ts`
- [X] T034 [P] [US3] Add frontend smoke coverage for AI context management in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/tests/smoke/ai-context-management.smoke.test.ts`

### Implementation for User Story 3

- [X] T035 [P] [US3] Implement AI context package persistence and export query logic in `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/ai-context/ai-context.repository.ts` and `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/ai-context/ai-context-export.mapper.ts`
- [X] T036 [P] [US3] Implement AI readiness rules and export services in `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/ai-context/ai-context.service.ts` and `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/documents/document-ai-readiness.service.ts`
- [X] T037 [US3] Implement AI readiness and export endpoints in `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/ai-context/ai-context.controller.ts` and `/home/felipe/Documents/estudos/vibecode/docshub/backend/src/modules/documents/documents.controller.ts`
- [X] T038 [P] [US3] Build the AI context management page and export panel in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/ai-context-page.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/components/ai-context-export-panel.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/modules/ai-context/ai-context-store.ts`
- [X] T039 [US3] Wire AI readiness toggles and export APIs in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/services/ai-context-api.ts`, `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/services/documents-api.ts`, and `/home/felipe/Documents/estudos/vibecode/docshub/frontend/src/pages/document-reader-page.ts`

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Hardening, documentation, and cross-story validation.

- [X] T040 [P] Add backend authorization, input validation, and security edge-case coverage in `/home/felipe/Documents/estudos/vibecode/docshub/backend/test/integration/authz-rules.integration-spec.ts` and `/home/felipe/Documents/estudos/vibecode/docshub/backend/test/integration/validation-rules.integration-spec.ts`
- [X] T041 [P] Add frontend accessibility and empty-state coverage in `/home/felipe/Documents/estudos/vibecode/docshub/frontend/tests/unit/accessibility.spec.ts` and `/home/felipe/Documents/estudos/vibecode/docshub/frontend/tests/unit/empty-states.spec.ts`
- [X] T042 Update developer onboarding and runbook documentation in `/home/felipe/Documents/estudos/vibecode/docshub/README.md` and `/home/felipe/Documents/estudos/vibecode/docshub/specs/001-docs-repository/quickstart.md`
- [X] T043 Run the full quickstart validation and capture any drift fixes in `/home/felipe/Documents/estudos/vibecode/docshub/specs/001-docs-repository/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1: Setup** has no dependencies and can start immediately.
- **Phase 2: Foundational** depends on Phase 1 and blocks all user stories.
- **Phase 3: US1** depends on Phase 2 and is the MVP slice.
- **Phase 4: US2** depends on Phase 2; it can proceed after the foundation but is safer after the contract reconciliation in T014 is complete.
- **Phase 5: US3** depends on Phase 2 and on the official publication flow from US1 because AI export must exclude non-approved content.
- **Phase 6: Polish** depends on all implemented user stories.

### User Story Dependencies

- **US1**: Starts after Foundational and delivers the first independently testable MVP for reviewed publication.
- **US2**: Starts after Foundational, but its full value depends on the shared project/document contract updates from T014.
- **US3**: Starts after Foundational and requires the official-version semantics delivered in US1.

### Within Each User Story

- Story tests should be implemented before or alongside the corresponding implementation and must fail before the story is considered complete.
- Repository and persistence tasks come before service tasks.
- Service tasks come before controller/API wiring.
- Backend endpoints should be in place before final frontend wiring tasks.

### Parallel Opportunities

- T004, T005, and T006 can run in parallel during Setup.
- T009, T010, T011, T012, and T013 can run in parallel during Foundational once T007 begins settling the shared model.
- In US1, T018 and T019 can run in parallel, as can T022 and T023.
- In US2, T027 and T030 can run in parallel after the foundational API shell exists.
- In US3, T035 and T038 can run in parallel after the AI contract surface is stable.

---

## Parallel Example: User Story 1

```bash
Task: "Add e2e coverage for review approval and rejection flows in backend/test/e2e/review-publication.e2e-spec.ts"
Task: "Add frontend smoke coverage for the editorial review journey in frontend/tests/smoke/review-publication.smoke.test.ts"

Task: "Implement chief editor review and publication services in backend/src/modules/reviews/reviews.service.ts and backend/src/modules/documents/publication.service.ts"
Task: "Build the review queue and decision UI in frontend/src/pages/review-queue-page.ts and frontend/src/components/review-decision-form.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: User Story 1.
4. Validate the independent US1 editorial publication flow end-to-end.
5. Stop for review before expanding scope.

### Incremental Delivery

1. Deliver Setup + Foundational to stabilize the workspace, Prisma schema, auth, and shared app shell.
2. Deliver US1 for reviewed publication and official version reading.
3. Deliver US2 for project-scoped collaboration, search, and document authoring.
4. Deliver US3 for AI-ready tagging and context export.
5. Finish with cross-cutting hardening and quickstart validation.

### Parallel Team Strategy

1. One engineer can own workspace, Docker, and Prisma setup while another prepares frontend shell and API client during Phase 1 and early Phase 2.
2. After Foundational completes, backend and frontend tasks within a story can be split across engineers.
3. US2 and some US3 preparation can proceed in parallel once US1 defines the official publication semantics.

---

## Notes

- All task descriptions use exact repository paths and assume generated code stays in English.
- Prisma is the single source of truth for schema and migrations in `backend/prisma/`.
- The contract reconciliation task is intentional; it closes gaps between the spec, data model, and current OpenAPI draft before deeper implementation starts.
