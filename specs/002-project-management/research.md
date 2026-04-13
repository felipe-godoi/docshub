# Research: Gestão de Projetos

## Decision 1: Reuse the existing `Project` schema and module instead of creating a new domain shape

- **Decision**: Extend the existing backend `projects` controller/service/repository and the existing frontend `projects` page and service client.
- **Rationale**: The repository already contains a `Project` Prisma model plus working list/create flows. Implementing edit/delete as extensions of the current slice keeps the feature coherent and minimizes migration risk.
- **Alternatives considered**:
  - Introduce a separate admin-only project management module: rejected because it duplicates an existing domain boundary.
  - Replace the current project flow entirely: rejected because the current list/create functionality is already wired into project-scoped navigation.

## Decision 2: Treat deletion as archival from the active list, backed by existing `ProjectStatus`

- **Decision**: Model user-facing deletion as an archive-style delete that removes the project from the active list while preserving the record and downstream references.
- **Rationale**: The Prisma schema already defines `ProjectStatus` with `ACTIVE` and `ARCHIVED`. This allows the UI to satisfy the requirement that deleted projects disappear from the list without breaking documents, memberships, or AI-context packages that may reference the project.
- **Alternatives considered**:
  - Hard-delete the row from `Project`: rejected because it risks referential integrity issues with `Document`, `ProjectMembership`, and `AiContextPackage`.
  - Add a new deleted state: rejected because `ARCHIVED` already covers the required lifecycle outcome.

## Decision 3: Keep the editable project shape limited to `slug`, `name`, and `description`

- **Decision**: Project create and update flows will operate on `slug`, `name`, and `description`, with `status` controlled by lifecycle actions instead of free-form editing.
- **Rationale**: These are the current persisted business fields. Restricting the initial CRUD scope keeps the implementation aligned with the specification and avoids over-design.
- **Alternatives considered**:
  - Expose `createdBy`, timestamps, or memberships in the form: rejected because they are not part of the requested user goal.
  - Allow direct status editing in the form: rejected because deletion/archival is a clearer lifecycle action.

## Decision 4: Add explicit REST contracts for update and delete on the existing `/projects` resource

- **Decision**: Keep `GET /projects` and `POST /projects`, and add `PATCH /projects/{projectId}` and `DELETE /projects/{projectId}`.
- **Rationale**: This matches the existing API style and gives the frontend clear, minimal endpoints for list/create/update/delete without introducing additional transport patterns.
- **Alternatives considered**:
  - Use `PUT` for full replacement: rejected because partial updates fit the existing limited edit scope better.
  - Use a custom archive action endpoint: rejected because `DELETE` can represent user-facing removal while the backend handles archival semantics internally.

## Decision 5: Filter archived projects out of the default list response

- **Decision**: `listProjects` should return only active projects by default for the projects page.
- **Rationale**: The specification expects deleted projects to disappear from the list immediately after successful removal.
- **Alternatives considered**:
  - Return all projects and let the frontend filter: rejected because it leaks archived records into the default UX and duplicates business logic.
  - Show archived projects inline with badges: rejected because the current feature scope does not require restoration or archive management.
