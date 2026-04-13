<!--
Sync Impact Report
- Version change: template -> 1.0.0
- Modified principles:
  - Principle 1 placeholder -> I. Domain-First Delivery
  - Principle 2 placeholder -> II. Contracted Interfaces
  - Principle 3 placeholder -> III. Verify Before Merge
  - Principle 4 placeholder -> IV. Safe Data Lifecycle
  - Principle 5 placeholder -> V. Simplicity With Traceability
- Added sections:
  - Operational Constraints
  - Delivery Workflow
- Removed sections:
  - None
- Templates requiring updates:
  - ✅ updated .specify/templates/plan-template.md
  - ✅ updated .specify/templates/spec-template.md
  - ✅ updated .specify/templates/tasks-template.md
  - ⚠ pending .specify/templates/commands/ (directory not present in this repository)
  - ✅ updated README.md
  - ⚠ pending AGENTS.md (auto-generated from plans; no direct constitution reference to amend)
- Follow-up TODOs:
  - None
-->
# DocsHub Constitution

## Core Principles

### I. Domain-First Delivery
Every feature MUST start from a clear business capability expressed in `spec.md`
with independently testable user stories. Plans and tasks MUST preserve that
story ordering so the highest-value workflow can ship without depending on
lower-priority work.

### II. Contracted Interfaces
Any user-facing or system-facing interface change MUST be documented before
implementation in the appropriate design artifact, such as API contracts,
quickstart flows, or data-model notes. Backend, frontend, and persistence
changes MUST agree on the same business vocabulary for entities and lifecycle
states.

### III. Verify Before Merge
Changes that alter behavior MUST include validation appropriate to the surface
being changed. At minimum, contributors MUST run the repository quality gates
defined for the affected workspaces and record any justified gaps when a full
validation pass is not possible.

### IV. Safe Data Lifecycle
Object deletion MUST default to soft-delete or status transition semantics.
Permanent deletion is allowed only when the feature explicitly requires
irreversible removal. Specs, plans, contracts, and tasks MUST call out the
chosen lifecycle behavior for any delete action so reviewers can verify that
data retention and downstream references remain safe.

### V. Simplicity With Traceability
Implementations MUST extend existing domain modules and data structures before
introducing new abstractions. New complexity, migrations, or cross-module
coupling MUST be justified in the plan and remain traceable to a concrete user
or business need.

## Operational Constraints

- The canonical stack for this repository is TypeScript on Node.js with a web
  split between `backend/` and `frontend/`.
- PostgreSQL data managed through Prisma is the system of record for persistent
  business entities.
- Lifecycle states and audit-friendly status changes SHOULD be preferred over
  destructive data operations unless the specification explicitly requests
  definitive removal.

## Delivery Workflow

- `/speckit.specify` MUST define user value, edge cases, assumptions, and
  deletion behavior whenever a feature includes remove/archive actions.
- `/speckit.plan` MUST validate constitution compliance, especially interface
  contracts, verification scope, and lifecycle semantics for delete operations.
- `/speckit.tasks` MUST translate lifecycle decisions into explicit
  implementation tasks so soft-delete/status transitions are not left implicit.

## Governance

This constitution supersedes informal local preferences for feature planning and
delivery. Amendments require updating this file, syncing affected templates and
guidance documents, and documenting the semantic version bump rationale in the
Sync Impact Report. Compliance reviews for specs, plans, tasks, and code review
MUST verify adherence to the principles above, with special attention to delete
operations, contract changes, and validation coverage.

**Version**: 1.0.0 | **Ratified**: 2026-04-12 | **Last Amended**: 2026-04-12
