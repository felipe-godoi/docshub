# Implementation Plan: Gestão de Projetos

**Branch**: `002-project-management` | **Date**: 2026-04-12 | **Spec**: [spec.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/002-project-management/spec.md)
**Input**: Feature specification from `/specs/002-project-management/spec.md`

**Note**: This plan covers the missing project lifecycle operations on top of the existing `projects` domain already present in backend, frontend, and Prisma schema.

## Summary

Implement full project CRUD by extending the existing `projects` module and projects UI to support editing and deletion of projects already listed, while preserving current project-scoped flows and reusing the existing Prisma `Project` model.

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js 22 LTS  
**Primary Dependencies**: NestJS 11, Fastify, Prisma Client, Zod, Vite 6, TailwindCSS 4  
**Storage**: PostgreSQL 16 via Prisma ORM  
**Testing**: Jest for backend, Vitest for frontend, workspace lint via `tsc --noEmit`  
**Target Platform**: Web application with browser frontend and server-side HTTP API  
**Project Type**: Monorepo web application (`backend/` + `frontend/`)  
**Performance Goals**: Project list renders within normal dashboard interaction expectations and project creation/edit/delete completes in a single user flow without manual refresh  
**Constraints**: Reuse existing `Project` schema and module boundaries; preserve existing project references used by documents and AI context; surface validation and conflict errors clearly  
**Scale/Scope**: Internal documentation platform with dozens to hundreds of projects and low-frequency administrative CRUD operations

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

The current `.specify/memory/constitution.md` is still an unfilled template and does not define enforceable project principles or gates. No constitution-based blocker is active for this plan.

Post-design re-check: still passes for the same reason; no explicit constitution rules were introduced or violated by the proposed design.

## Project Structure

### Documentation (this feature)

```text
specs/002-project-management/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── projects.yaml
└── tasks.md
```

### Source Code (repository root)

```text
backend/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── database/
│   └── modules/
│       ├── documents/
│       └── projects/
│           ├── projects.controller.ts
│           ├── projects.service.ts
│           ├── projects.repository.ts
│           └── project-memberships.repository.ts
└── test/
    ├── e2e/
    └── integration/

frontend/
├── src/
│   ├── app/
│   ├── components/
│   ├── pages/
│   │   └── projects-page.ts
│   └── services/
│       └── projects-api.ts
└── tests/
    ├── smoke/
    └── unit/
```

**Structure Decision**: Use the existing web application split. Backend work stays inside `backend/src/modules/projects` with Prisma persistence. Frontend work stays in the current projects page and API service layer. No new top-level packages are required.

## Phase 0 Research Summary

Phase 0 resolved all technical decisions without remaining clarification markers. The detailed decisions are recorded in [research.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/002-project-management/research.md).

## Phase 1 Design Summary

Phase 1 defines the existing `Project` entity as the primary data model, introduces update and delete contracts on `/projects/:projectId`, and documents the implementation flow in [quickstart.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/002-project-management/quickstart.md).

## Complexity Tracking

No constitution violations or complexity exceptions require justification at this stage.
