# Implementation Plan: Redesign Visual da Interface

**Branch**: `003-visual-redesign` | **Date**: 2026-04-12 | **Spec**: [spec.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/003-visual-redesign/spec.md)
**Input**: Feature specification from `/specs/003-visual-redesign/spec.md`

**Note**: This plan modernizes the current frontend presentation layer without changing business behavior, preserving the existing Vite + TypeScript rendering model and introducing a reusable UI foundation tailored to the repository.

## Summary

Redesign the existing web interface by consolidating a shared visual system, page layout patterns, and reusable UI primitives for navigation, actions, forms, cards, tables, and feedback states, using shadcn/ui as the design reference baseline adapted to the current non-React frontend architecture.

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js 22 LTS  
**Primary Dependencies**: Vite 6, TailwindCSS 4, Vitest, repository-local UI primitives modeled after shadcn/ui patterns  
**Storage**: N/A for this feature; existing PostgreSQL-backed business data remains unchanged  
**Testing**: Vitest unit and smoke coverage for frontend markup/states, workspace lint via `tsc --noEmit`  
**Target Platform**: Browser-based web application across desktop and mobile-responsive widths  
**Project Type**: Monorepo web application with frontend-driven interface redesign (`backend/` + `frontend/`)  
**Performance Goals**: Preserve current page load behavior and keep redesigned screens within normal dashboard interaction expectations with no additional user steps in existing flows  
**Constraints**: Do not alter business rules or API contracts; avoid framework migration; preserve hash-based navigation and current frontend rendering approach; ensure keyboard navigation and visible focus treatment; keep archive/delete semantics unchanged  
**Scale/Scope**: Shared app shell plus the primary user-facing pages and reusable components in the current frontend workspace, covering dozens of interaction points across the documentation product

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Domain-First Delivery**: Pass. The redesign is scoped around independently testable user journeys for clearer navigation, consistent components, and preserved accessibility without adding unrelated feature work.
- **II. Contracted Interfaces**: Pass with required artifact. This plan adds an explicit UI contract in `contracts/ui-redesign.yaml` so page patterns, component states, and visual lifecycle behavior remain documented before implementation.
- **III. Verify Before Merge**: Pass. The plan includes frontend unit and smoke verification plus workspace linting, with accessibility and empty-state coverage extended where visual behavior changes.
- **IV. Safe Data Lifecycle**: Pass. The redesign does not change data lifecycle semantics; user-facing delete/archive behavior remains the same and will continue to be communicated consistently in the interface.
- **V. Simplicity With Traceability**: Pass. The approach extends the existing frontend structure with shared styling tokens and local primitives rather than introducing a new framework or cross-cutting abstraction layer.

Post-design re-check: still passes. Phase 1 keeps interface documentation, verification scope, and archive semantics aligned with the constitution while avoiding architecture expansion beyond the current frontend boundaries.

## Project Structure

### Documentation (this feature)

```text
specs/003-visual-redesign/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── ui-redesign.yaml
└── tasks.md
```

### Source Code (repository root)

```text
frontend/
├── src/
│   ├── app/
│   │   └── router.ts
│   ├── components/
│   │   ├── app-shell.ts
│   │   ├── project-sidebar.ts
│   │   ├── ai-context-export-panel.ts
│   │   ├── document-editor-form.ts
│   │   ├── review-decision-form.ts
│   │   └── version-history-panel.ts
│   ├── pages/
│   │   ├── ai-context-page.ts
│   │   ├── document-editor-page.ts
│   │   ├── document-reader-page.ts
│   │   ├── project-documents-page.ts
│   │   ├── projects-page.ts
│   │   └── review-queue-page.ts
│   └── styles/
│       └── index.css
└── tests/
    ├── smoke/
    └── unit/

backend/
├── src/
└── prisma/
```

**Structure Decision**: Keep the existing web split and confine implementation to the frontend workspace. Introduce shared UI primitives and design tokens inside the current `frontend/src` structure instead of adding a new frontend framework or changing backend modules.

## Phase 0 Research Summary

Phase 0 resolved the core technical decisions for reconciling the requested shadcn/ui direction with the repository’s current vanilla TypeScript frontend. Detailed decisions are recorded in [research.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/003-visual-redesign/research.md).

## Phase 1 Design Summary

Phase 1 defines a UI-focused data model for visual tokens, primitives, screen templates, and feedback states; adds a structured interface contract for page and component consistency; and documents the rollout and verification path in [quickstart.md](/home/felipe/Documents/estudos/vibecode/docshub/specs/003-visual-redesign/quickstart.md).

## Complexity Tracking

No constitution violations or complexity exceptions require justification at this stage.
