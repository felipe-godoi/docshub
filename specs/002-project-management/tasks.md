# Tasks: Gestão de Projetos

**Input**: Design documents from `/specs/002-project-management/`
**Prerequisites**: [plan.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/002-project-management/plan.md), [spec.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/002-project-management/spec.md), [research.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/002-project-management/research.md), [data-model.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/002-project-management/data-model.md), [contracts/projects.yaml](/home/felipe/Documents/estudos/vibecode/docshub/specs/002-project-management/contracts/projects.yaml), [quickstart.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/002-project-management/quickstart.md)

**Tests**: `spec.md` não exige TDD nem tarefas de teste explícitas. Esta lista prioriza implementação e validação final pelos comandos já definidos no repositório.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `backend/src/`, `backend/test/`, `frontend/src/`, `frontend/tests/`
- Paths below follow the actual monorepo structure from `plan.md`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Prepare shared project-management contracts and input shapes used across all stories

- [x] T001 [P] Align shared project request/response types in `frontend/src/services/projects-api.ts`
- [x] T002 [P] Define shared create/update input types and normalization helpers in `backend/src/modules/projects/projects.service.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core project lifecycle behavior that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T003 Implement active-project lookup and active-only listing helpers in `backend/src/modules/projects/projects.repository.ts`
- [x] T004 Implement shared project not-found, duplicate-slug, and archived-project handling in `backend/src/modules/projects/projects.service.ts`
- [x] T005 Implement reusable create/update payload validation and `projectId` param parsing in `backend/src/modules/projects/projects.controller.ts`
- [x] T006 Document delete lifecycle semantics as archive/status transition behavior in `backend/src/modules/projects/projects.repository.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Criar projeto (Priority: P1) 🎯 MVP

**Goal**: Permitir cadastrar um novo projeto e vê-lo imediatamente disponível na área de projetos

**Independent Test**: Preencher o formulário de criação, salvar um novo projeto válido e confirmar que ele aparece na tela sem recarregamento manual; tentar enviar dados inválidos e verificar o erro exibido.

### Implementation for User Story 1

- [x] T007 [US1] Implement create-project persistence with normalized slug and conflict-safe save in `backend/src/modules/projects/projects.repository.ts`
- [x] T008 [US1] Wire the create-project service and controller flow in `backend/src/modules/projects/projects.service.ts` and `backend/src/modules/projects/projects.controller.ts`
- [x] T009 [US1] Implement create-project submission flow in `frontend/src/services/projects-api.ts`
- [x] T010 [US1] Replace the static empty-state page with a working project creation form in `frontend/src/pages/projects-page.ts`
- [x] T011 [US1] Append the newly created project to the visible UI state and show create-form validation errors in `frontend/src/pages/projects-page.ts`

**Checkpoint**: User Story 1 should support creating a project from the UI and confirming the result immediately

---

## Phase 4: User Story 2 - Visualizar projetos existentes (Priority: P2)

**Goal**: Exibir a lista de projetos ativos com informações suficientes para identificação e navegação

**Independent Test**: Abrir a página de projetos com e sem dados existentes e verificar que a listagem mostra projetos ativos corretamente ou um empty state claro quando não há projetos.

### Implementation for User Story 2

- [x] T012 [US2] Return only active projects ordered for presentation in `backend/src/modules/projects/projects.repository.ts`
- [x] T013 [US2] Load active projects on page initialization in `frontend/src/services/projects-api.ts` and `frontend/src/pages/projects-page.ts`
- [x] T014 [US2] Render project summary cards, empty state, and refreshable list state in `frontend/src/pages/projects-page.ts`
- [x] T015 [US2] Reflect the active project list consistently in `frontend/src/components/project-sidebar.ts`

**Checkpoint**: User Story 2 should show a usable project listing for both populated and empty scenarios

---

## Phase 5: User Story 3 - Editar e remover projeto existente (Priority: P3)

**Goal**: Permitir atualizar dados de um projeto existente e removê-lo da lista ativa por arquivamento lógico

**Independent Test**: Selecionar um projeto já listado, editar seus dados e salvar; depois confirmar a remoção de outro projeto e verificar que ele desaparece da lista ativa sem recarregamento manual.

### Implementation for User Story 3

- [x] T016 [US3] Add `PATCH /projects/:projectId` and `DELETE /projects/:projectId` handlers in `backend/src/modules/projects/projects.controller.ts`
- [x] T017 [US3] Implement update-project and archive-project service methods in `backend/src/modules/projects/projects.service.ts`
- [x] T018 [US3] Implement update and archive persistence on active projects in `backend/src/modules/projects/projects.repository.ts`
- [x] T019 [US3] Extend the client API with update-project and delete-project helpers in `frontend/src/services/projects-api.ts`
- [x] T020 [US3] Add editable project form state, prefilled values, and save action in `frontend/src/pages/projects-page.ts`
- [x] T021 [US3] Add delete confirmation flow and immediate removal of archived projects from UI state in `frontend/src/pages/projects-page.ts`
- [x] T022 [US3] Show not-found and duplicate-slug feedback for update/delete flows in `frontend/src/pages/projects-page.ts`

**Checkpoint**: User Story 3 should complete the project lifecycle with edit and archive-style delete behavior

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final validation and consistency checks across stories

- [x] T023 Run repository validation commands defined in `package.json`, `backend/package.json`, and `frontend/package.json`
- [x] T024 Validate the delivered flow against `specs/002-project-management/quickstart.md` and adjust any final UX or API mismatches in `frontend/src/pages/projects-page.ts` and `backend/src/modules/projects/projects.controller.ts`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1**: No dependencies; can start immediately
- **Phase 2**: Depends on Phase 1; blocks all user stories
- **Phase 3 (US1)**: Depends on Phase 2; this is the MVP
- **Phase 4 (US2)**: Depends on Phase 3 for the shared page flow already introduced in `frontend/src/pages/projects-page.ts`
- **Phase 5 (US3)**: Depends on Phase 4 so edit/delete build on the already working list UI
- **Phase 6**: Depends on all desired user stories being complete

### User Story Dependencies

- **US1**: Starts after foundational lifecycle and validation work is done
- **US2**: Builds on the same projects page and active-list backend behavior introduced by US1
- **US3**: Builds on the same list and form surfaces from US1 and US2 plus the archive lifecycle from the research/design artifacts

### Within Each User Story

- Backend persistence before backend controller exposure
- Backend API before frontend integration
- Form and list rendering before final UX/error-state polishing
- Story complete before moving to the next priority

### Parallel Opportunities

- `T001` and `T002` can run in parallel
- After `T006`, backend-focused work and frontend-focused work inside US1 can overlap where files do not conflict
- `T019` can run in parallel with `T018` once the backend contract for US3 is stable
- Final validation `T023` can run in parallel with manual quickstart verification in `T024`

---

## Parallel Example: User Story 1

```bash
Task: "T007 [US1] Implement create-project persistence in backend/src/modules/projects/projects.repository.ts"
Task: "T009 [US1] Implement create-project submission flow in frontend/src/services/projects-api.ts"
```

## Parallel Example: User Story 3

```bash
Task: "T018 [US3] Implement update and archive persistence in backend/src/modules/projects/projects.repository.ts"
Task: "T019 [US3] Extend the client API in frontend/src/services/projects-api.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Validate project creation from the projects page
5. Demo or ship the initial create flow

### Incremental Delivery

1. Complete Setup + Foundational
2. Deliver US1 for project creation
3. Deliver US2 for robust project listing and empty state
4. Deliver US3 for editing and archive-style deletion
5. Finish with repository validation and quickstart verification

### Suggested MVP Scope

Deliver **User Story 1** first. It unlocks the primary business value and creates the base interaction pattern the later list/edit/delete work will reuse.

---

## Notes

- All tasks follow the required checklist format with checkbox, task ID, optional labels, and exact file paths
- Delete behavior is intentionally modeled as soft-delete/status transition in line with the constitution and research artifacts
- `frontend/.vite/` is generated workspace state and is not part of the implementation plan
