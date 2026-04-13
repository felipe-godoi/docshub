# Data Model: Redesign Visual da Interface

## Entity: VisualTokenSet

**Purpose**: Defines the shared semantic foundation for the interface look and feel across pages and components.

### Fields

| Field | Type | Required | Rules | Notes |
|-------|------|----------|-------|-------|
| `colorRoles` | Collection | Yes | Must define primary, secondary, accent, muted, success, warning, danger, border, and surface roles | Prevents page-specific color drift |
| `typographyScale` | Collection | Yes | Must define display, heading, body, label, and caption levels | Supports consistent hierarchy |
| `spacingScale` | Collection | Yes | Must define repeatable gaps and paddings | Keeps density and rhythm coherent |
| `radiusScale` | Collection | Yes | Must define shared corner treatments | Aligns component silhouette |
| `shadowRules` | Collection | No | Used only where depth is intentional | Avoids decorative noise |
| `focusTreatment` | Definition | Yes | Must remain visible on keyboard navigation | Accessibility-critical |

### Relationships

| Relationship | Cardinality | Notes |
|-------------|-------------|-------|
| `VisualTokenSet -> UIPrimitive` | 1:N | Primitives consume semantic tokens |
| `VisualTokenSet -> ScreenTemplate` | 1:N | Templates inherit page spacing and hierarchy rules |

### Validation Rules

- Every interactive primitive must consume semantic color and focus roles instead of hard-coded page-only treatments.
- Typography levels must map to content priority, not to individual screen preferences.
- Focus treatment must remain perceivable against all supported surface roles.

## Entity: UIPrimitive

**Purpose**: Represents a reusable interaction or display building block with consistent structure and visual states.

### Fields

| Field | Type | Required | Rules | Notes |
|-------|------|----------|-------|-------|
| `name` | String | Yes | Unique within the UI library | Examples: button, input, card, table, alert, nav item |
| `variants` | Collection | Yes | Must define supported emphasis levels and contextual roles | Prevents ad hoc styling forks |
| `states` | Collection | Yes | Must include the states relevant to the primitive | Hover/focus/active/disabled/loading/empty as applicable |
| `contentRules` | Collection | Yes | Must describe expected label, icon, helper, and metadata placement | Preserves readability |
| `accessibilityRules` | Collection | Yes | Must define keyboard, labeling, and state announcement expectations | Guards usability |

### Relationships

| Relationship | Cardinality | Notes |
|-------------|-------------|-------|
| `UIPrimitive -> FeedbackState` | N:1 | Primitives can express one or more feedback states |
| `UIPrimitive -> ScreenTemplate` | N:M | Primitives are composed inside page templates |

### Validation Rules

- Button primitives must distinguish primary, secondary, and destructive intent.
- Input primitives must define resting, focus, error, disabled, and helper-message treatments.
- Table/list primitives must define loading, empty, populated, and error presentation.

## Entity: ScreenTemplate

**Purpose**: Describes a recurring page composition pattern used to align hierarchy and navigation across the application.

### Fields

| Field | Type | Required | Rules | Notes |
|-------|------|----------|-------|-------|
| `name` | String | Yes | Unique per template type | Examples: shell, management page, detail page, editor page |
| `headerPattern` | Definition | Yes | Must define title, supporting copy, and primary action placement | Improves orientation |
| `contentRegions` | Collection | Yes | Must define main content, side content, and sectional grouping rules | Prevents layout drift |
| `responsiveBehavior` | Collection | Yes | Must describe region stacking and action preservation on smaller widths | Required by spec |
| `navigationBehavior` | Collection | Yes | Must keep current route access and highlight active context | Preserves flows |

### Relationships

| Relationship | Cardinality | Notes |
|-------------|-------------|-------|
| `ScreenTemplate -> UIPrimitive` | 1:N | Templates assemble multiple primitives |
| `ScreenTemplate -> FeedbackState` | 1:N | Templates define page-level loading, empty, and error handling |

### Validation Rules

- Every primary page must expose a clear title, current context, and dominant next action.
- Responsive behavior must preserve access to primary actions and contextual information.
- Existing route semantics and task flows must remain unchanged after the visual update.

## Entity: FeedbackState

**Purpose**: Captures the user-visible conditions that explain what the interface is doing or what the user should do next.

### Fields

| Field | Type | Required | Rules | Notes |
|-------|------|----------|-------|-------|
| `name` | Enum | Yes | `loading`, `success`, `error`, `empty`, `disabled`, `active`, `hover`, `focus` | Shared state vocabulary |
| `messageStyle` | Definition | No | Required when the state includes explanatory text | Keeps messaging consistent |
| `visualTreatment` | Definition | Yes | Must remain distinguishable from surrounding content | Supports comprehension |
| `interactionRule` | Definition | Yes | Must specify whether the user can proceed, retry, or only observe | Avoids ambiguous states |

### Relationships

| Relationship | Cardinality | Notes |
|-------------|-------------|-------|
| `FeedbackState -> UIPrimitive` | 1:N | Used inside reusable controls |
| `FeedbackState -> ScreenTemplate` | 1:N | Used for page-level feedback surfaces |

### Validation Rules

- Loading states must not look like errors or empty results.
- Empty states must explain the absence of data and the next relevant action when one exists.
- Success and error states must be visually distinct without relying only on color.
