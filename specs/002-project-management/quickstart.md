# Quickstart: Gestão de Projetos

## Goal

Implement full CRUD management for projects using the existing backend `projects` module and the existing frontend projects page.

## Backend

1. Extend `backend/src/modules/projects/projects.controller.ts` with `PATCH /projects/:projectId` and `DELETE /projects/:projectId`.
2. Add update and archive methods in `backend/src/modules/projects/projects.service.ts`.
3. Add persistence methods in `backend/src/modules/projects/projects.repository.ts`:
   - update active project fields
   - archive a project by setting `status` to `ARCHIVED`
   - filter archived projects out of `listProjects`
4. Keep request validation in the controller using Zod and ensure slug normalization before persistence.
5. Return conflict or not-found errors with the project module's HTTP contract.

## Frontend

1. Extend `frontend/src/services/projects-api.ts` with update and delete helpers.
2. Replace the current static `frontend/src/pages/projects-page.ts` empty-state markup with a projects management view that:
   - lists active projects
   - creates a project
   - starts editing an existing project
   - confirms removal of an existing project
3. Refresh local UI state after successful create, update, and delete actions without requiring manual page reload.
4. Show clear error messages for validation, duplicate slug, and missing project cases.

## Verification

1. Run `pnpm --filter backend test`
2. Run `pnpm --filter frontend test`
3. Run `pnpm test`
4. Run `pnpm run lint`

## Expected Outcome

- Users can create, list, edit, and delete projects from the projects page.
- Deleted projects no longer appear in the default list.
- Existing project-scoped navigation remains intact for active projects.
