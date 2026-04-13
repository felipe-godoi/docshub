# Research: Redesign Visual da Interface

## Decision 1: Preserve the existing Vite + vanilla TypeScript rendering architecture

- **Decision**: Implement the redesign within the current string-rendered frontend structure instead of migrating the application to React or another UI framework.
- **Rationale**: The specification explicitly asks to avoid unnecessary architecture changes and to preserve existing flows. The current frontend already renders complete page markup through `frontend/src/pages` and shared components through `frontend/src/components`, so the redesign can be delivered by consolidating styles, markup patterns, and reusable helpers in place.
- **Alternatives considered**:
  - Migrate the frontend to React to consume shadcn/ui directly: rejected because it would expand scope, introduce architectural churn, and create regression risk unrelated to the redesign goal.
  - Introduce an additional templating runtime just for the design system: rejected because it adds complexity without improving user value.

## Decision 2: Use shadcn/ui as the design reference model, translated into repository-local primitives

- **Decision**: Treat shadcn/ui as the baseline for component anatomy, state coverage, and variant discipline, but implement equivalent primitives locally in the existing frontend rather than importing React components.
- **Rationale**: This satisfies the product intent behind the requirement: a mature, systematic component foundation with explicit states and consistent behavior. Because the repository is not React-based, the practical path is to adopt the design-system principles, naming patterns, and composition model while expressing them as local Tailwind-backed primitives and tokens.
- **Alternatives considered**:
  - Ignore the shadcn/ui direction entirely: rejected because it would miss an explicit product requirement.
  - Attempt to consume shadcn/ui partially through isolated framework islands: rejected because it complicates the rendering model and produces inconsistent composition rules.

## Decision 3: Centralize visual decisions into semantic tokens and shared primitive variants

- **Decision**: Move repeated styling choices into a shared semantic layer for typography, spacing, surfaces, borders, color roles, and interactive states, then rebuild buttons, inputs, cards, navigation, tables, and alerts on top of that layer.
- **Rationale**: Current markup shows repeated ad hoc Tailwind classes and page-specific color treatments. A semantic layer is the minimum viable foundation for consistent visual identity, easier maintenance, and future extension without reintroducing arbitrary variations.
- **Alternatives considered**:
  - Restyle each page independently: rejected because it would preserve drift between screens.
  - Keep only a few utility classes such as `.panel`: rejected because it is too shallow to cover the requested consistency and explicit component states.

## Decision 4: Standardize page-level patterns before polishing individual feature screens

- **Decision**: Establish consistent page templates for app shell, section headers, content grouping, form areas, lists/tables, side panels, empty states, and feedback banners before screen-by-screen visual refinements.
- **Rationale**: The main inconsistency today is structural as much as stylistic. Standard page patterns will improve hierarchy and predictability faster than isolated component tweaks and provide a reusable baseline for all screens.
- **Alternatives considered**:
  - Focus first on color and typography changes only: rejected because it would not solve structural inconsistency.
  - Redesign one flagship page in isolation: rejected because the specification calls for a complete and consistent visual base across the application.

## Decision 5: Expand automated verification around accessibility and visual state coverage

- **Decision**: Extend frontend tests to assert accessible labels, empty-state messaging, and the presence of consistent markup/state hooks for the redesigned primitives and page templates.
- **Rationale**: The constitution requires verification for behavior-changing work, and a visual redesign can still regress accessibility or user comprehension. The repository already has Vitest unit and smoke tests that can be expanded without introducing a visual regression service in this phase.
- **Alternatives considered**:
  - Rely on manual review only: rejected because it weakens regression protection.
  - Add snapshot-heavy tests for every page: rejected because they would be brittle in a large restyling effort and provide weak signal unless anchored to meaningful states.
