# SVG Box Designer roadmap

## Current BOX and Drawing work

**Accepted.** Narrow Stage E.1 isolates failures during regeneration of compatible closed Line panels. Affected operations keep their History identities and diagnostics, while unrelated sources and compatible output remain visible. Mixed TB/W/S composition, the shared construction draft lifecycle, and automatic evaluation on OK are accepted through #658. All six #658 user browser checks passed on 2026-12-01. Broader Stage E and History UI work remain open. [Dependency contract](docs/MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md#approved-update-target--sketch-to-box-dependency-continuity-and-panel-manager-diagnostics-2026-11-25) · [Checkpoint history](PROJECT_HISTORY.md#box-lifecycle-and-drawing-dependency-checkpoint--november-2026)

**Accepted in merged #659.** All six user browser checks passed on 2026-12-01 at `b1f17358316b0a6f0ca0c8868eaaa6a77186ddfc`. One session owns all authored pairs. TB/W/S groups share settings, lock accepted membership, and support whole-operation deletion and group-specific History hover. Future group tools follow the same ownership contract. [Construction transaction contract](docs/BOX_CONSTRUCTION_TRANSACTIONS.md)

**Accepted in merged #660.** Sketch History hover highlights the whole Sketch in Drawing and BOX. BOX Select also highlights the working source on the canvas. All four user browser checks passed on 2026-12-01 at `365ab7f1b5ae33a62fb590b3bf7165a86e7b0690`. [PR #660](https://github.com/glimman79/svg-box-designer/pull/660)

**Merged #661, user acceptance outstanding.** GitHub `main` was verified at `5be1ec58ab19551558be69cb4a08f578cafa0a40` on 2026-12-02. The user reported that a seven-rectangle SVG was rejected at the header. BOX zoom-out acceptance has yet to be reported. [PR #661](https://github.com/glimman79/svg-box-designer/pull/661)

### Next in order

1. **SVG import compatibility and repair, pending user browser acceptance.** Accept ordinary SVG headers and close unambiguous endpoint gaps up to 0.1 mm after conversion. Keep incomplete straight figures editable, with a temporary import warning and member highlight. [Import contract](docs/MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md#unified-svg-to-sketch-import)
2. Automatic diagnostic warning presentation after Finish Sketch.
3. Incomplete-contour Panel Manager warnings.
4. Documentation synchronization.
5. Separate focused Markdown audit and shortening.
6. Stage D native Save/Open.

Native Circle/Arc import, curved BOX transfer and the broader architecture stages remain future work.

## Stage C.2 PR 5 — BOX interaction and permanent chronological History

**PR #649 merged; manual acceptance is partial.** The approved scope adds direct source selection, simultaneous read-only display of other approved constructions, a user-controlled BOX camera and one creation-ordered History for Sketch, PM, TB, W, S and manufacturing settings. Native project files, multi-source export, curved manufacturing profiles and Stage E regeneration remain planned. [Source boundaries](docs/MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md#drawing-panel-sources)

## Stage C.2 PR 4 — Drawing-to-BOX vertical integration

**PR #648 merged and accepted for its six original scenarios.** The first transfer covers closed Line panels, source-scoped Panel Manager, and BOX construction and export for the working source. This supersedes the transfer deferral in the PR 3 checkpoint below. Native curved panel boundaries, joint export across sources, dependency repair and full Stage E regeneration remain future work. [Supported scope](docs/MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md#drawing-panel-sources)

## Stage C.2 PR 3 — Permanent Sketch entries and editor navigation

**Implemented and automatically tested. Pending user browser acceptance.** Merged #646 established the editor lifecycle. PR 3 delivers the Sketch portion of UI-4, including one entry per current operation, double-click reopening, individual neutral colors, grey references, left-rail commands and the right-side Finish inspector.

**Planned / not implemented.** Native Save/Open, the permanent BOX operation catalog, dependency evaluation and repair, and Drawing-to-BOX transfer remain open. The dated UI-3 and PR 1–2 checkpoints below describe the earlier shell. [Current UI contract](docs/GLOBAL_WORKSPACE_UI_SPECIFICATION.md#current-sketch-controls-stage-c2-pr-3)

## Stage C.2 PR 2 — Explicit Sketch authoring

**Implemented and tested, pending user browser acceptance.** The neutral grid, New Sketch, Finish Sketch and reopening use the operations merged in #645. One Sketch receives CAD input while prior geometry remains visible. Finish is required before a deliberate switch to BOX. Global Undo/Redo and the shared navigation history from #643 and user-verified #644 remain in service.

PR 3 delivers the Sketch History entry proposed at this checkpoint. Broader UI-4, native persistence, cross-Sketch constraints and Drawing-to-BOX transfer remain open. [Sketch contract](docs/SKETCH_OPERATION_FOUNDATION.md#editing-context)

## Stage C.2 PR 1 — Sketch model implemented

One permanent operation per Sketch now participates in shared project capture and restore. PR 2 adds editing contexts and multiple visible Sketches. The permanent History UI, native persistence and dependency regeneration remain scheduled separately. [Sketch operation contract](docs/SKETCH_OPERATION_FOUNDATION.md)

## Stage C PR 8 — Reversible workspace navigation

PR 7 merged in #643. The November 20 decision makes each successful Drawing/BOX switch a step on the existing 30-transition timeline. Undo and Redo of a switch preserve geometry. PR #644 merged and the user verified reversible workspace navigation. [Navigation and validation](docs/GLOBAL_HISTORY_CUTOVER.md)

## Stage C PR 6 — BOX construction (review pending)

The review branch integrates independent connection, group, assignment, role and property edits. Stage C remains open. Project-wide restoration and the global execution timeline remain scheduled for PR 7. [Mutation inventory and acceptance checks](docs/BOX_CONSTRUCTION_TRANSACTIONS.md).

## Stage C PR 5 — BOX transaction boundary (merged in #641)

#641 covers BOX source replacement, Panel Manager and manufacturing. Stage C
remains open. Independent construction authoring belongs to PR 6. Global restoration
and Undo/Redo routing belong to PR 7. [Scope and evidence](docs/BOX_TRANSACTION_ADAPTER.md).

## Stage C PR 4 — Drawing transaction adapter (review pending)

The Drawing adapter now prepares one complete transition per accepted command or drag
release. The remaining Stage C work includes BOX transactions, project restoration and
the global Undo/Redo cutover. Local controls are active during review.
[Scope and remaining integration](docs/DRAWING_TRANSACTION_ADAPTER.md).

## Stage C PR 3 — Pure history-core checkpoint (2026-11-18)

Task-branch foundation; review/acceptance pending. Complete captured frames support
synchronous accepted/rejected/no-op transactions, nested rollback and exact Undo/Redo
with 30 combined transitions. [Design and remaining PR 4–7 work](docs/GLOBAL_HISTORY_CORE.md).
Global Undo/Redo is not active; local 100/10-entry histories remain unchanged. Runtime
adapters/cutover, async/lifecycle orchestration, C.2 and UI-4 remain deferred. Stage C
is not completed; all existing A–G/UI statuses below are unchanged.

## Stage C PR 2 — Ownership checkpoint (2026-11-17)

Task-branch ownership migration; review and user acceptance pending. One owner wraps the
complete existing Drawing/BOX state while retaining local 100/10-entry histories.
[Design and validation](docs/SHARED_PROJECT_OWNER.md). Stage C is not completed; global
Undo/Redo, C.2, UI-4 and A–G labels/statuses below remain unchanged.


## Multi-Sketch / Unfold / selective BOX export direction (2026-11-17)

C.2 PR 1 provides permanent Sketch operations. PR 2 implements and tests New Sketch, Finish Sketch and multiple independent Sketches with one editable context. User browser acceptance is pending. Multi-plane 3D extrusion, distinct Unfold and downstream export remain approved targets. [Scoped specification](docs/MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md)

The two supported paths are **2D Drawing → BOX / Construction** and
**3D Modeling → Unfold → 2D Drawing → BOX / Construction**. Puzzle remains optional.
BOX recognizes relevant visible geometry; export separately selects one or multiple
eligible Sketch groups. Metadata continuity includes thickness/material and stable
panel/source identity through manufacturing/export where applicable.

**PROPOSED DESIGN:** extend B contracts coherently for Sketch ownership/identity,
geometry transfer, panel metadata, history, persistence and dependency propagation before
C/C.2 adapter and D format decisions. E can deliver Drawing-first integration independently
of 3D. F's older combined extrusion/flattening assumption needs future review for a
separately scoped Unfold delivery slice with E integration; no letter is assigned and no
A–G label, meaning or status is changed. Existing stage rows below retain the earlier
planning assumptions; this scoped refinement governs the new requirements. UI-4 must use
Sketch-level entries rather than automatically promoting primitives into top-level entries.

**OPEN QUESTIONS:** explicit-context migration preserving geometry/references/Constraints/
Dimensions/Undo; transfer eligibility/overlaps/visibility and updates; plane/face attachment;
Unfold eligibility, schema and 2D-to-3D edit policy; Sketch/group/panel/workflow/output
identity mappings; export grouping/validation/packaging; and the revised delivery plan.
No implementation, dates, accepted CAD status changes or automatic migration are implied.

## UI-3 — Shared History presentation checkpoint (2026-11-13)

**IMPLEMENTED / Chromium-checked; PR #635 merged, user acceptance pending.** Reuse the
existing BOX bottom row as one stable application-level History region in Drawing and BOX.
BOX workflow navigation remains functional; Drawing has no permanent-operation entries.
Native horizontal scrolling and a typed future reference boundary are prepared without
an operation store. [UI-3 validation](docs/UI3_UNIFIED_CONSTRUCTION_HISTORY_VALIDATION.md). UI-4 and C/C.2/D/E remain deferred; A–G statuses are unchanged.

## UI-2.1 follow-up — Layout & Size Correction (2026-11-11)

Follow-up to merged PR #633, implemented from clean `main`
`b4dc0ec2e5465609c07f165e85141e4b97f51f2d`; separate review/merge and user acceptance remain pending.

- Drawing-owned Dimension and Constraints now appear directly after Undo/Redo in the shared
  header, before right-aligned module navigation. A typed DOM portal target preserves the
  authoritative handlers, active states and mounted workspace. BOX has no slot or reserved gap.
- The separate Drawing upper-toolbar element and its grid row are removed. Select, Line,
  Circle, Arc and Profile remain in their original left-rail order.
- Central size tokens are remapped: Small uses 20px controls / 44px rail, Normal uses the
  previous Small (24px / 48px), Large the previous Normal (28px / 52px). Normal remains default;
  named saved preferences are retained without migration. Exact six-token values appear in
  [follow-up validation](docs/UI21_COMPACT_WORKSPACE_SETTINGS_VALIDATION.md#ui-21-follow-up--layout--size-correction-2026-11-11).
- Mouse-first desktop CAD density is intentional. Keyboard focus and shortcuts remain.
  A precision stylus may be recommended for future touchscreen use; no touch/pen support is implemented.
- UI-1/UI-2/Settings behavior, CAD/model units, mounted state, manufacturing and module-local
  Undo/Redo semantics remain unchanged. UI-3/UI-4 and A–G statuses are unchanged.

Validation: 81/81 regression commands and all 18 Chromium layouts pass; UI-1/UI-2 browser
checks pass, Arc 23/23 and Coincidence 10/10. Eight new screenshots are under
`screenshots/ui21-layout-size-correction/`; command results and limits are linked above.

The original UI-2.1 checkpoint below is retained as history; this follow-up supersedes its
Drawing upper-toolbar placement and sizing values.

## UI-2.1 – Compact Workspace & Settings (2026-11-11)

Implemented and Chromium-checked on the merged UI-2 baseline (`1ff28c75b987941409f050059bcbdaf0bef65678`, PR #632). User review/acceptance and separate merge approval remain pending.

- Shared header order: brand, Import/Open/Save/Export/Clear, Settings, Undo/Redo, modules. Small/Normal use one row at 1920, 1366 and 1024; Large wraps safely at 1024.
- Central CSS tokens provide Small, Normal (default), and Large control sizes across header/navigation, Drawing/BOX rails, viewport controls and compact actions. Normal BOX rail is 52px.
- Settings → Icon size is a nested hover/click/keyboard menu with checked selection, Escape/outside dismissal, focus handling and viewport collision placement. Guarded localStorage key `sbd.ui.iconSize` persists chrome preference independently of project documents/history; storage denial falls back to Normal.
- Dimension and Constraints occupy the Drawing upper toolbar; Select, Line, Circle, Arc and Profile remain on the left. Existing handlers and active states are retained.
- Panel Manager replaces visible PM names; a compact ▤ workflow chip has the full accessible name and tooltip. Accept default thickness precedes the list below Apply/OK. Finish workflow buttons now read OK, retaining their handlers/validation.
- CAD, manufacturing, project state, mounted owners and module-local Undo/Redo semantics are unchanged. UI-1/UI-2 history is preserved. UI-3/UI-4, A–G statuses and accepted CAD evidence are unchanged.

See [UI-2.1 validation](docs/UI21_COMPACT_WORKSPACE_SETTINGS_VALIDATION.md) for exact commands, screenshots, limits and results.


This document is the forward-looking product plan. It records intended extensions and
open design work; it is not an inventory of current behavior or a history of completed
work. See [PROJECT_MASTER.md](PROJECT_MASTER.md) for the current product and architecture,
[PROJECT_HISTORY.md](PROJECT_HISTORY.md) for its evolution, and
[CHANGELOG.md](CHANGELOG.md) for completed changes.

The approved connected-product requirements are detailed in
[Product Architecture Vision](docs/PRODUCT_ARCHITECTURE_VISION.md). They remain
unimplemented; [section 4](#4-connected-product-development) proposes a development path
without renumbering or reopening accepted Circle/Arc Stages 0–6.

## Status vocabulary

| Status | Meaning |
| --- | --- |
| **IMPLEMENTED** | Verified foundation available on the current main branch. |
| **PARTIALLY IMPLEMENTED** | A useful verified foundation exists, with further product capability still planned. |
| **PLANNED** | Intended product work whose scope is sufficiently clear to record. |
| **LATER** | Intentionally deferred to a later roadmap pass. |
| **DESIGN REQUIRED** | Goal is known, but important interaction, data, geometry, or solver decisions remain open. |

For Arc work, the more precise labels **LOCKED PRODUCT REQUIREMENT**, **IMPLEMENTED
AND VERIFIED**, **IMPLEMENTED BUT NOT YET VERIFIED**, **KNOWN GAP**, **LOCKED ARCHITECTURE DECISION**, **IMPLEMENTATION PENDING**,
and **PLANNED FUTURE FEATURE** are used below. A locked
requirement states required behavior, not implementation or acceptance status.

# 1. 2D Drawing

## A. Existing foundation

The roadmap builds on these verified capabilities without treating completed work as a
future task:

| Foundation | Status | Current baseline |
| --- | --- | --- |
| Chained straight-segment authoring | **IMPLEMENTED / BROWSER-VERIFIED AND ACCEPTED** | The `Profile` tool creates connected straight Line segments, continues from each committed endpoint, and shares that endpoint `SketchPoint` with the next segment. Profile is an authoring workflow, not a separate persistent entity. |
| Standalone straight-segment authoring | **IMPLEMENTED / BROWSER-VERIFIED AND ACCEPTED** | The `Line` tool creates exactly one straight Line from P1 to P2 and then completes. Normal activation returns to Select; persistent activation remains in Line but resets fully so the next click starts a fresh independent P1. |
| Topology | **IMPLEMENTED** | Stable `SketchPoint` records own point identity and coordinates; connected Lines share point identity. |
| Inference and snapping | **IMPLEMENTED** | Endpoint, Midpoint, finite-Line, alignment, angular, Parallel, Perpendicular, and Point Reference candidates feed the shared Profile and Line straight-segment foundation. |
| Geometric constraints and solver | **IMPLEMENTED** | Midpoint, Coincidence, Parallelism, Perpendicular, Horizontal, Vertical, and Radius / Diameter are implemented operations. Radius / Diameter creates the existing circular-size Dimension model; Concentricity and Tangency remain inactive placeholders and are not implemented. |
| Dimensions | **IMPLEMENTED / BROWSER-VERIFIED AND ACCEPTED** | Driving and reference distance, length, and Line-to-Line angle forms, ordinary dimensions to supported Circle/Arc semantic points, and geometry-selected circular size dimensions (Circle diameter Ø; Arc radius R) have shared solver and annotation paths. |
| Authority model | **IMPLEMENTED** | Position, direction, and topology authority are distinct; compatible directional and positional truths can coexist. |
| Presentation | **IMPLEMENTED** | Transient inference and persistent constraint layers exist. Midpoint and Parallel share Line-marker layout between live and persistent presentation; Perpendicular shares presentation geometry derivation. Other relations still need convergence. |

Midpoint is the reference implementation for the intended presentation direction. Its
browser-verified flow is:

```text
accepted inference
  -> shared presentation derivation
  -> transient inference overlay

persistent semantic constraint
  -> shared presentation derivation/layout
  -> persistent constraint overlay
```

Where the same geometric relation is shown transiently and persistently, both states
should reuse the same fundamental marker layout when appropriate. This roadmap does not
redesign the current Midpoint behavior.

## B. Dimensions

Dimensions and Constraints are separate Drawing tools and systems. A Dimension measures,
displays, and, when driving, controls a value through the dimension solver path. It is
not the same user-facing operation as a Constraint merely because the Constraints panel
contains a choice with the same label. The current primary Dimensions authoring flow is
tool-first:

```text
activate Dimensions
  -> select the required geometry on the canvas
  -> choose / apply the relevant dimensional operation
```

| Dimension | Status | Presentation |
| --- | --- | --- |
| Distance | **IMPLEMENTED** | Point-to-point, point-to-Line, and Line-to-Line distance forms use live placement preview, dimension lines and arrows, applicable extension/witness geometry, and displayed measured values. |
| Length | **IMPLEMENTED** | Selecting a Line supports an aligned Line-length dimension with live placement preview, dimension graphics, and a displayed measured value. |
| Angle | **IMPLEMENTED** | Line-to-Line angle uses live placement preview, an angle arc with arrows, applicable support extensions, and a displayed measured value. |
| Circular size | **IMPLEMENTED / BROWSER-VERIFIED AND ACCEPTED** | Selecting a full Circle creates a diameter (Ø) Dimension; selecting an Arc creates a radius (R) Dimension. Geometry type decides the form in Stage 1, with no R/Ø chooser. These are persistent Dimensions with shared solving, value editing, and placement interaction—not Radius/Diameter Constraints. |
| Curve semantic points | **IMPLEMENTED / BROWSER-VERIFIED AND ACCEPTED** | Ordinary Dimensions can use a Circle’s persistent center, an Arc’s persistent P1/P2 endpoints, and an Arc’s persistent semantic center; origin remains the fixed datum where supported. |

Distance, Length, and Angle in this table describe currently implemented **Dimension**
functionality. Their integration into the Constraints selection, applicability, and
authoring workflow is not yet developed. That future integration must reuse their common
geometric and semantic basis rather than recreate three independent Constraint-only
implementations.

### Shared dimensional capability across the two tools

Distance, Length, and Angle are one set of reusable geometric/semantic capabilities
consumed from two distinct tool contexts. They must **not** be independently implemented
once for Dimensions and again for Constraints. Their common representation and
evaluation functionality should be reusable by both tools where appropriate, while each
tool retains its own authoring workflow and presentation requirements.

This sharing does not merge the tools or their presentation systems. Dimensions may
continue to present these relationships primarily as dimensional annotations through
the Dimension presentation system. Constraints may expose the same underlying
relationships among the applicable choices for selected geometry and use the Constraint
presentation architecture. Shared geometric/semantic capability does not require
identical UI or presentation. Concrete types, APIs, solver equations, and ownership
boundaries remain later architecture and implementation decisions.

Where appropriate, future work should also reuse geometry-selection and applicability
infrastructure between Dimensions and Constraints instead of building unrelated ways to
understand the same selected Drawing geometry. Constraints still has the broader
applicability problem because one selection can support many different relationships.

### Planned preselection workflow

Canvas preselection before opening Dimensions is **PLANNED / NOT YET IMPLEMENTED** as a
supported authoring workflow:

```text
select geometry directly on the canvas
  -> activate / open Dimensions
  -> Dimensions evaluates the existing selection
  -> use an applicable dimensional operation
```

The current primary workflow remains tool-first; this planned path is an additional
authoring convenience, not a replacement for the separate Dimensions tool.

## C. Constraints

Constraints is a separate, selection-driven Drawing tool with a broader catalog of
relationships than Dimensions. Both supported selection orders are browser-verified for
points and Lines. Geometry may be selected before the panel opens:

```text
select geometry on the canvas
  -> activate / open Constraints
  -> Constraints immediately evaluates the existing selection
  -> expose all valid choices and keep non-applicable choices disabled
```

Geometry may also be selected or changed while the panel remains active:

```text
activate / open Constraints
  -> select the required geometry on the canvas
  -> determine applicable constraints
  -> expose all valid choices and keep non-applicable choices disabled
  -> user chooses the desired Constraint or Constraints
  -> apply the chosen relationships to the selected geometry
```

Depending on the Constraint, selection can involve a Line, two Lines, a point, two
points, or a point and a Line. The production applicability policy remains the authority
for exact selection contracts; this roadmap does not define an applicability matrix.
One selection can make multiple choices valid, and the panel must not assume that there
is only one correct operation. For example, two Lines may, depending on their geometry
and the operation's semantics, offer choices such as Length, Angle, Parallelism, and
Perpendicular. The same multiple-possibility principle applies to other supported
selection combinations:

```text
selected geometry
  -> evaluate applicability
  -> expose all valid choices
  -> user chooses the desired relationship or relationships
```

A disabled panel choice does **not** by itself mean that the Constraint is
unimplemented: an implemented choice is also disabled when it is not applicable to the
current selection, is already present, or conflicts with an existing
Horizontal/Vertical choice. Separately, the panel deliberately shows choices whose
Constraint behavior has not yet been developed.

These workflows describe the browser-verified selection behavior for points and Lines;
they do not establish additional selection combinations beyond current applicability.

### Constraint semantics and presentation status

Constraint semantic implementation and presentation-architecture completion are
independent statuses. An implemented Constraint can have geometric semantics, solver
behavior, and a persistent representation while its transient inference, persistent
glyph, relation/support visualization, or migration to shared presentation derivation
still has work remaining.

| Constraint | Constraint status | Presentation / roadmap status |
| --- | --- | --- |
| Horizontal | **IMPLEMENTED** (`HORIZONTAL`) | Persistent H glyph exists; transient presentation still needs to converge on the shared inference model. |
| Vertical | **IMPLEMENTED** (`VERTICAL`) | Persistent V glyph exists; transient presentation still needs to converge on the shared inference model. |
| Parallelism | **IMPLEMENTED** (`PARALLEL`) | Transient and persistent markers derive through shared Line-marker layout; relation/support presentation can be extended where useful. |
| Perpendicular | **IMPLEMENTED** (`PERPENDICULAR`) | Transient and persistent right-angle presentation share geometry derivation, including support extensions when needed. |
| Coincidence | **IMPLEMENTED** (`COINCIDENT`) | Persistent square marker and selected-relation reference presentation exist; transient presentation still needs to converge on the shared model. |
| Midpoint | **IMPLEMENTED** (`MIDPOINT`) | Browser-verified reference path: transient and persistent `—□—` presentation uses the shared Line-marker layout. |
| Concentricity | **PLANNED / NOT IMPLEMENTED** | Inactive panel placeholder only. Implement later as a global Constraint using semantic geometry centers; it is not solver-supported or currently usable. |
| Tangency | **PLANNED / NOT IMPLEMENTED** | Inactive panel placeholder only. Implement later through the global Constraints architecture over true semantic geometry; it is not solver-supported or currently usable. |
| Distance | **DESIGN REQUIRED** | Present in the panel, but Constraints integration, applicability, authoring, and presentation are not yet developed. Reuse the implemented Dimension capability's common geometric/semantic basis rather than creating an independent Distance implementation. |
| Length | **DESIGN REQUIRED** | Present in the panel, but Constraints integration, applicability, authoring, and presentation are not yet developed. Reuse the implemented Dimension capability's common geometric/semantic basis rather than creating an independent Length implementation. |
| Angle | **DESIGN REQUIRED** | Present in the panel, but Constraints integration, applicability, authoring, and presentation are not yet developed. Reuse the implemented Dimension capability's common geometric/semantic basis rather than creating an independent Angle implementation. |
| Radius / Diameter | **IMPLEMENTED** | One unary operation creates Circle diameter Ø and Arc radius R `CIRCULAR_SIZE` Dimensions. It accepts compatible preselection or live selection, batches uncovered curves, ignores unrelated geometry, and disables/no-ops when every compatible curve is already covered; it creates no separate geometric-constraint entity. |
| Symmetry | **DESIGN REQUIRED** | Present in the panel, but Constraint behavior and presentation are not yet developed. |
| Fix | **DESIGN REQUIRED** | Present in the panel, but Constraint behavior and presentation are not yet developed. |

Coincidence is one Constraint choice/family in the UI. Selection determines whether its
applicable relationship is point-to-point or point-to-Line; those relationships are not
separate top-level tools.

The long-term direction is one shared presentation architecture rather than unrelated
JSX/SVG implementations for every Constraint or relation:

```text
accepted inference
  -> shared presentation derivation
  -> transient inference overlay

persistent semantic constraint
  -> shared presentation derivation / layout
  -> persistent constraint overlay
```

`DrawingInferencePresentation` is an existing, partial shared transient-presentation
model. Names such as `DrawingConstraintPresentation`, `DrawingConstraintGlyph`, and
presentation-only `supportGeometry` describe possible future concepts, not current
production types or locked API names. Midpoint remains the browser-verified reference
implementation for this direction; this roadmap does not redesign its behavior.

Any support geometry introduced solely to explain a relation must remain presentation
only. It must not become a Drawing entity, solver authority, exported geometry, or
History state.

The not-yet-developed Constraints should eventually follow the common sequence:

```text
geometric semantics
  -> solver / topology where applicable
  -> presentation derivation
  -> transient and persistent presentation
```

Their equations, degrees of freedom, failure behavior, exact selection contracts,
semantic identifiers, and glyph details remain **DESIGN REQUIRED**.

## D. Common authoring controls and selection

### Snap / Constraint / Inference filter

**Status: PLANNED / NOT YET IMPLEMENTED.** Add a configurable Drawing-level
filter/settings panel that can be opened while authoring in 2D Drawing. It will let the
user enable or disable individual relevant types of snapping, automatic inference, and
automatic constraint/inference behavior. The final panel structure and complete set of
switches remain later interaction-design decisions; this roadmap does not prescribe a
checkbox catalog.

The current implementation has shared snap/inference candidate and arbitration
infrastructure, but no user-configurable filter for enabling or disabling relation
types. That infrastructure is a foundation for this plan, not completion of it.

This is one common Drawing capability, not a separate filter implemented inside
Profile, Line, Circle, Rectangle, or any other tool. Its intended authoring flow is:

```text
available Drawing geometry
  -> candidate snap / inference relations
  -> filter to types enabled in Drawing settings
  -> compatibility / authority evaluation
  -> accepted authoring result
  -> presentation
```

The filter must control whether a relation type participates before an accepted
authoring result is produced. It must not merely hide a marker after that relation has
already influenced geometry. Exact pipeline placement and APIs remain implementation
design work.

Filtering does not redefine inference semantics. Compatibility remains more important
than priority: multiple geometrically compatible relations may coexist, and priority
resolves only genuinely incompatible alternatives. Position authority remains separate
from semantic relations. Ctrl also remains the existing temporary bypass for automatic
snap/inference behavior, while the planned filter represents persistent user-configured
Drawing behavior. An accepted placement must not be reinterpreted during commit, and
transient inference presentation remains separate from persistent Constraint
presentation, with Midpoint as the browser-verified presentation reference case.

#### Snap to Grid

**Status: PLANNED / NOT YET IMPLEMENTED.** Snap to Grid will be one configurable snap
capability in the Drawing filter/settings system. When enabled, grid positions may be
offered as candidates while authoring Drawing geometry; when disabled, grid positions
must not participate as Snap to Grid candidates merely because the grid is visible.
Grid visibility and Snap to Grid activation are separate concepts.

The current grid is presentation and viewport infrastructure; it does not establish
Snap to Grid behavior. Grid spacing, adaptive behavior, origin, zoom behavior,
rendering, tolerance, priority relative to other snaps, and implementation APIs remain
for later design.

### Directional drag-box selection

**Status: IMPLEMENTED / BROWSER-VERIFIED AND ACCEPTED FOR LINES, CIRCLES, AND ARCS.** Directional drag-box
multi-selection supplements direct click selection in the common 2D Drawing selection
system. In Select, a primary-button drag from empty canvas becomes a box after the
existing 4 CSS-pixel client-space drag threshold. Geometry hits remain authoritative
for ordinary selection and Direct Manipulation. Horizontal direction continuously
determines the mode, including immediate Window/Crossing switching if the pointer moves
back across the origin; the visually distinct transient rectangle follows the raw
pointer in Drawing model coordinates and commits selection only on release.

| Mode | Status | Direction and qualification |
| --- | --- | --- |
| Window / containment selection | **IMPLEMENTED FOR LINES** | A left-to-right drag qualifies a finite Line only when both endpoints are strictly inside the rectangle. Partial containment, crossing, and boundary contact do not qualify. |
| Crossing / intersection selection | **IMPLEMENTED FOR LINES** | A right-to-left drag qualifies Lines that are contained, partly contained, crossing, or touching the rectangle; edge and corner contact count. |
| Window / containment selection | **IMPLEMENTED FOR CIRCLES** | A left-to-right drag qualifies a Circle only when its entire curve is strictly inside the rectangle. |
| Crossing / intersection selection | **IMPLEMENTED FOR CIRCLES** | A right-to-left drag qualifies a Circle when its curve lies in, intersects, or touches the rectangle; a rectangle wholly inside the empty interior without touching the circumference does not qualify. |
| Window / containment selection | **IMPLEMENTED FOR ARCS** | A left-to-right drag qualifies an Arc only when its complete finite curve is strictly inside the rectangle. |
| Crossing / intersection selection | **IMPLEMENTED FOR ARCS** | A right-to-left drag qualifies an Arc when its finite curve lies in, intersects, or touches the rectangle; the full support Circle is not selection geometry. |

An unmodified completed box replaces the common geometry selection, including clearing
it when no eligible entity qualifies. Ctrl toggles each qualifying Line, Circle, or Arc
against the existing ordered common selection, preserves selected points, and makes an
empty result a no-op.
The current box does not independently select SketchPoints/endpoints. It does not run
snap/inference or author automatic constraints; Ctrl here means selection toggle rather
than snap bypass. Selection and its rectangle remain transient UI state and create no
Drawing document or History entry.

The intended common selection direction is:

```text
direct click selection OR directional drag-box multi-selection
  -> common Drawing selection
  -> where supported, a Drawing tool evaluates the existing selection
```

Constraints consumes the resulting common `selectedGeometry` through its existing
applicability and cardinality rules; no automatic subset selection was added.
Dimensions remains tool-first, and its canvas-preselection workflow remains planned.

Further selection capability remains future work: independent point/endpoint box
selection, Shift behavior, batch delete, group Direct Manipulation, additional entity
types beyond Lines, Circles, and Arcs and their qualification semantics, and policies for
nested, support, locked, or hidden geometry are not implemented or remain undefined.
Multiple selected entities do not imply group movement, and current Delete behavior
must not be read as batch delete.

## E. Planned drawing tools

| Tool or family | Status | Roadmap scope | Design boundary |
| --- | --- | --- | --- |
| Profile | **PARTIALLY IMPLEMENTED; STRAIGHT-SEGMENT FOUNDATION BROWSER-VERIFIED AND ACCEPTED** | Continue from the existing chained straight-Line-segment foundation exposed as `Profile`. It creates connected Line entities, continues authoring from the preceding endpoint, and forms a continuous chain through the common Drawing architecture for inference, constraints, authority, topology, presentation, and commit behavior. Extend that foundation with radius/arc segments, transitions between straight and radius/arc segments, and tangent transitions where applicable; a radius/arc should be able to start tangent to the preceding Profile segment. | The existing chained functionality is valuable Profile implementation to extend, not discard. Exact radius/arc interaction, construction method, tangent workflow, solver details, and UI remain future design work; continued development must use the common inference/constraint architecture. |
| Line | **IMPLEMENTED / BROWSER-VERIFIED AND ACCEPTED** | The standalone Line tool defines P1, defines P2, creates exactly one straight Line, and completes without automatically continuing from P2. Persistent activation repeats independent constructions, resetting fully to a fresh P1 after each completed Line. | Line and Profile share the common straight-segment inference, constraint, topology, presentation, and mutation foundations. Both persist ordinary `DrawingLineEntity` / `type: 'line'` geometry; authoring origin is not persisted. |
| Spline | **DESIGN REQUIRED** | Create smooth curves through created/control points and support tangent continuity between relevant points or segments. | Mathematics, point model, degree, solver integration, and UI remain open. |
| Ellipse | **PLANNED** | Add an Ellipse drawing tool. | Variants and interaction are not specified. |
| Axis | **DESIGN REQUIRED** | Add a construction/reference axis for geometric operations and constraints. | Interaction and persistence semantics remain open. |
| Corner | **DESIGN REQUIRED** | Create radius/fillet geometry at corners. | Selection workflow and solver behavior remain open. |
| Mirror | **DESIGN REQUIRED** | Mirror selected geometry around a selected/reference axis. | Copy, constraint, and associativity behavior remain open. |
| Quick Trim | **DESIGN REQUIRED** | Quickly trim geometry at relevant intersections or boundaries. | Exact interaction remains open. |
| Rectangle | **DESIGN REQUIRED** | Add a Rectangle family with **four variants**. | The four variants have not been specified and will be defined later. |
| Circle — Center + Radius | **IMPLEMENTED / MERGED / BROWSER-VERIFIED / ACCEPTED / DOCUMENTED** | P1 establishes or reuses a persistent center `SketchPoint`; pointer movement shows a visible live semantic Circle preview; P2 is a radius-defining authoring control and commits the Circle with one authoritative scalar radius. Persistence, History, semantic center selection, snap/inference, constraints, Dimensions, exact box selection, and both center and body/radius Direct Manipulation are integrated. | Circle is true semantic geometry, not persistent tessellation. P2 is not a persistent radius point. Direct authoring onto the center reuses `centerPointId`; manual Coincidence between a separate endpoint and center preserves both identities and stores `COINCIDENT` / `point-point`. |
| Arc — standalone three-point | **CIRCULAR SUPPORT STAGES 0–6 ACCEPTED** | P1 → P2 → P3 authoring, finite geometry, topology, Dimensions, Constraints, and center/endpoint snap use the canonical Stage 3 model. | Persistent center/radius/P1/P2/orientation replaces the historical bulge runtime. Arc own-grip Direct Manipulation is restored by merged PR #613, accepted after manual browser tests; the historical endpoint-drag discrepancy and its interaction-path resolution are recorded below. |
| Circle — older three-point full-Circle item | **DESIGN REQUIRED / UNRESOLVED** | The prior roadmap separately proposed a three-point-defined full Circle. The newly decided standalone three-point Arc does not silently cancel that older item. | Its continued product need, authoring order, and priority require a future explicit decision; it must not be confused with the Arc workflow. |


### Near-term circular-geometry sequence

Circle's current foundation and Radius / Diameter integration are accepted and documented.
Stage 3 is **ACCEPTED — user approved 2026-10-09**. Stage 4 is **ACCEPTED** (including 4.2 Coincidence and 4.3 performance; manually browser-tested by Mikael). Stage 5 is **ACCEPTED / COMPLETE**, including 5.1, 5.2, 5.3A, audit-only 5.3B, and 5.4. Stage 6 is **ACCEPTED** following regression maintenance and user-confirmed browser testing. Historical Arc Stage 1 acceptance remains historical evidence.

**CURRENT IMPLEMENTATION.** `DrawingArcEntity` stores `centerPointId`, scalar `radius`,
`startPointId`, `endPointId`, and `orientation`. Center and endpoints are persistent
`SketchPoint`s; angles, sweep, P3, and support Circle geometry are derived. Stage 5.3A
removed obsolete bulge-Arc migration and alternate derived-center references. Restore
validates canonical Arcs and rejects obsolete Arc records/references instead of converting
or rebinding them. Independent Line migration and generic semantic-point infrastructure remain.

**LOCKED TARGET ARCHITECTURE — IMPLEMENTED IN STAGE 3.** Circle and Arc share one semantic
and mathematical **Circular Support** foundation: semantic center, radius, and resolved
support Circle. Circle uses it directly. Arc adds persistent `startPointId`, `endPointId`,
and `orientation: CW | CCW`; its center is a persistent first-class `SketchPoint` through
`centerPointId`. This locks the semantics, not a TypeScript interface or class name.
Circle and Arc must not become separate mini-CAD models for the same support-circle math.

P1 start → P2 end → P3 form/curvature remains the authoring workflow. P3 determines the
circumcircle and orientation with P1/P2 when valid, but is not defining Arc storage. An
independently persistent P3 may retain a separately authored Point-on-Arc/Coincidence
relation. P1/P2 retain stable persistent identity, sharing, Coincidence, Dimensions,
Constraints, History, and persistence.

For target state `{ centerPointId, radius, startPointId, endPointId, orientation }`,
orientation is the sole persistent branch state. Signed/absolute sweep, minor/semicircle/
major classification, angles, SVG flags, and Arc length are derived. No `major` bit or
authoritative signed sweep is stored. The valid finite-Arc domain is
`0 < |sweep| < 2π` with `P1 != P2`; a full Circle remains a Circle, while near-full Arcs
are valid and must not be shortened automatically. At π, CW and CCW distinguish the two
directed semicircles, and crossing π retains orientation while only derived classification
changes.

The target exposes seven continuous solver coordinates (`Cx`, `Cy`, `R`, P1 x/y, P2 x/y)
but generically has five geometric DOF because intrinsic entity-defining equations
`|P1-C| = R` and `|P2-C| = R` remove two. Orientation is discrete branch state, not a
continuous DOF. These radial equations must participate in future component analysis,
rank/DOF, projection, and candidate verification without appearing as user Constraints.

Direct Manipulation semantics are locked. Free body/radius drag fixes C and changes R,
scaling both endpoint vectors from C and preserving directions, sweep, and orientation;
it is not translation. Free center drag rigidly translates C/P1/P2 with R and finite
extent unchanged. P1/P2 drag keeps the opposite endpoint as an exact pivot. Endpoint
solving prioritizes: (0) defining equations, persistent Constraints/Driving Dimensions,
valid domain, orientation, pivot, and shared identity; (1) pointer distance; (2)
representation-independent whole-directed-Arc least-change continuation; then (3) a
canonical neutral tie-break. The current seven-sample curve displacement, center
displacement, and normalized/log-radius metric should initially be retained for migration
parity, but exactly seven samples is not the permanent architecture contract.

Endpoint manipulation is drag-start-absolute: mouse-down geometry plus total pointer
delta is normative. A previous preview may seed numerics but cannot become authority, so
results remain event-rate independent, reversible, and deterministic. With fixed R and
opposite endpoint pivot, feasible chord length is at most `2R`; feasible pointers reach
the pointer if other constraints allow and candidate centers are resolved by orientation
and continuation. An outside pointer projects to `2R`, producing a semicircle centered
at the chord midpoint without moving the pivot or changing orientation.

Arc-center selection must identify the center—not the parent Arc—and the persistent
center must support hit testing, snapping, inference/alignment, Dimensions, Constraints,
Coincidence, manipulation, topology, solver dependencies, History, Undo/Redo,
persistence/restore, and deletion/cleanup. Separately, future selection/reference
architecture must represent both persistent and derived/dependent semantic points; it
must not assume every future semantic point has a `pointId`.

#### Circle/Arc implementation stages and status

The target architecture above is **LOCKED**. Stage 3 implemented the canonical
representation and a then-supported restore migration; Stage 5.3A subsequently removed
obsolete Arc compatibility. Stages 0–4 are **ACCEPTED**. Stage 5 is **ACCEPTED / COMPLETE**
with 5.1, 5.2, 5.3A, audit-only 5.3B, and 5.4 **ACCEPTED**. Stage 6 is **ACCEPTED**;
the Circular Support migration is closed. This does not make the broader application
feature-complete or accept future features.
The stages below track the route to that target and do not reopen its
representation. The architecture-lock documentation PR is not Stage 0.
Stages 0–4 retain their historical checkpoint descriptions; their then-current Arc
compatibility statements are superseded by the Stage 5.3A boundary recorded below.

Repository state plus the authority documents are the source of truth between separate
Codex threads; prior chat context is not authority. Before starting a stage, record and
verify its baseline against the preceding merged stage. On completion, update its
metadata so the next thread can identify the last completed stage, merged commit, known
temporary regressions, acceptance evidence, and next stage without hidden context.

Status values are **NOT STARTED**, **IN PROGRESS**, **IMPLEMENTED**, and **ACCEPTED**.
**IMPLEMENTED** means the stage-scope implementation is merged. **ACCEPTED** additionally
means the required acceptance evidence is complete; passing automated tests alone does
not establish acceptance where real browser verification is required. A checkbox is
checked only at **ACCEPTED**.

- [x] **Stage 0 — Characterization & invariants** — **ACCEPTED**
  - **Status:** ACCEPTED.
  - **Scope:** Lock accepted current Circle/Arc behavior with representation-independent
    characterization and regression tests before major refactoring. No target Arc runtime.
  - **Baseline:** `5aa31aa0d3ce763db9b376a0382e9aa2af66ca0e` (`Document Circle
    and Arc implementation stages (#599)`).
  - **PR:** #600, `Characterize Circle and Arc migration invariants`.
  - **Merged commit:** `c82f3e92ad0d87ebdfa6b5399d1b1ab53ee9abac`.
  - **Known temporary regressions:** None.
  - **Acceptance:** Automated characterization and production build passed:
    `npm run test:drawing-circle`, `npm run test:drawing-arc`,
    `npm run test:drawing-circle-direct-manipulation`,
    `npm run test:drawing-arc-direct-manipulation`,
    `npm run test:drawing-circular-dimension`,
    `npm run test:drawing-semantic-point-inference`,
    `npm run test:drawing-pointer-arbitration`,
    `npm run test:drawing-circle-coincidence-runtime`, and `npm run build`. Mikael's
    real-browser smoke acceptance passed Circle creation, center drag, and body/radius
    drag, plus Arc P1 → P2 → P3 creation, center drag as whole-Arc translation,
    body/radius drag, P1 drag with P2 as exact opposite-endpoint pivot, and P2 drag with
    P1 as exact opposite-endpoint pivot.
- [x] **Stage 1 — Common Circular Support & radius foundation** — **ACCEPTED**
  - **Status:** ACCEPTED.
  - **Scope:** Establish a genuinely Circle/Arc-neutral Circular Support, persistent
    center/radius concepts, shared circular-radius solver capability, and required neutral
    equation infrastructure. Circle may migrate to it; the current Arc remains the sole
    Arc runtime authority throughout this stage.
  - **Baseline:** `2d30ed9decdef5bc2e326564365fb684203daf68` (`Accept Circle and
    Arc Stage 0 (#601)`).
  - **PR:** #602, `Build common Circular Support foundation`.
  - **Merged commit:** `890e3094f8504ecd755eb4db2824ffea0ead22e8`.
  - **Known temporary regressions:** None. Current Arc remains endpoint + endpoint
    + bulge and retains `arc-bulge`; no target Arc state is present.
  - **Acceptance:** Automated Stage 1 foundation and Stage 0 regression evidence passed:
    `npm run test:drawing-circular-support`, `npm run test:drawing-circle`,
    `npm run test:drawing-arc`, `npm run test:drawing-circle-direct-manipulation`,
    `npm run test:drawing-arc-direct-manipulation`,
    `npm run test:drawing-circular-dimension`,
    `npm run test:drawing-semantic-point-inference`,
    `npm run test:drawing-pointer-arbitration`,
    `npm run test:drawing-circle-coincidence-runtime`, and `npm run build`. Mikael's
    real-browser acceptance passed Circle creation, center snap/share behavior, center
    and body/radius drag, and Diameter Dimension with the Ø presentation. It also passed
    Arc P1 → P2 → P3 creation, center and body/radius drag, each endpoint drag with the
    opposite endpoint as the exact stationary pivot, and Radius Dimension with the R
    presentation.
- [x] **Stage 2 — Topology, semantic point & solver readiness** — **ACCEPTED**
  - **Status:** ACCEPTED — merged and browser-verified.
  - **Scope:** Prepare generic entity-defining point/equation enumeration, solver
    component/rank/DOF support, topology/cleanup, and semantic point/selection foundations.
    Endpoint-plus-bulge remains the sole Arc runtime authority; there is no target Arc
    storage in this stage.
  - **Baseline:** `35ca8dbd17f8f41889d0c2b3efaf27b8259b091b` (`Accept Circular
    Support Stage 1 (#603)`).
  - **PR:** #604 (`Prepare Drawing topology and solver foundations`).
  - **Merged commit:** `3a9d94709480191a83454f253a02f1b77c31ca72`.
  - **Known temporary regressions:** None known. Current Arc remains endpoint + endpoint
    + bulge and retains `arc-bulge`; no target Arc state or radial equations are present.
  - **Automated evidence:** Entity-definition, topology, semantic-selection,
    component/rank/DOF, Stage 0/1 regression, TypeScript, and production-build checks are
    recorded in the implementation PR.
  - **Acceptance:** Merged and browser-verified by Mikael.
- [x] **Stage 3 — Atomic Arc representation/solver cutover** — **ACCEPTED**
  - **Status:** ACCEPTED — user approved 2026-10-09.
  - **Scope:** Atomically change canonical runtime Arc from P1 + P2 + bulge to Center +
    Radius + P1 + P2 + Orientation. Include the target entity and resolver, persistent
    center/radius/orientation, authoring commit, solver variables and intrinsic radial
    equations, component/rank/DOF, Dimensions, Constraints, `CIRCULAR_SIZE`, selection and
    references, serialization/schema and legacy migration, topology, deletion/cleanup,
    plus rendering/hit/snap required for a canonical target Arc.
  - **Cleanup contract:** Canonical production must no longer use
    `DrawingArcEntity.bulge`, `arc-bulge`, `arcBulgeSolverVariable`, runtime
    `resolveArcFromBulge`, bulge sign as orientation authority, or a derived Arc center as
    runtime center identity. These obsolete symbols describe the completed cutover cleanup
    contract; none may regain canonical authority. Legacy bulge conversion may remain only
    at an explicit migration/import/export boundary where required.
  - **Baseline:** `3a9d94709480191a83454f253a02f1b77c31ca72` (`Use intrinsic equations across DOF analysis (#604)`).
  - **PRs:** #605 (canonical cutover), #606–#611 (readiness fixes and stabilization).
  - **Accepted main / merged stabilization commit:** `efc436cca13e4c74717510742d3d97bdfff556fb`.
  - **Known temporary regressions:**
    - **Behavior:** Arc center, body/radius, P1, and P2 own-grip Direct Manipulation are unavailable.
      **Reason:** Stage 4 owns manipulation on persistent Center + Radius + P1 + P2 + Orientation.
      **Introduced:** Stage 3. **Restored:** Stage 4.
      **Why old path cannot safely remain:** It depends on bulge solver authority and a derived center.
  - **Acceptance:** Mikael explicitly approved Stage 3 on 2026-10-09, reporting correct
    P1 → P2 → P3 creation, P1/P2 drag with opposite-endpoint pivot, working Dimensions
    and Constraints, and Line snap to center/P1/P2. The supplied Stage 3.6 report records
    24/24 Arc tests PASS, 16/16 Chromium scenarios PASS, 52/66 regression scripts PASS
    with the same 14 previously known failures, and D1–D7, P1, R4 PASS. No new blocking
    Stage 3 regression was identified. This documentation task did not rerun those checks.
  - **Historical Stage 3 evidence discrepancy (resolved interaction path below):** The Stage 3 accepted-main own-grip factories and regression test
    still disable Arc center/body/endpoint grips. The reported endpoint-pivot browser
    behavior is retained as user evidence, not proof that those factories are enabled.
    Stage 4 subsequently reconciled the interaction path and restored target-native endpoint drag; see its interaction-path finding below.
  - **Open risks:** R1–R3 remain open; their detailed definitions were not supplied and
    are not present in this repository. Do not infer closure from acceptance or invent
    their contents. R5, actual Drawing Save/Reload, is NOT IMPLEMENTED and outside
    Stage 3; restore migration/serialization tests do not establish a user-facing save flow.
- [x] **Stage 4 — Direct Manipulation on target Arc architecture** — **ACCEPTED**
  - **Status:** ACCEPTED — Mikael confirms acceptance after manual browser tests, including 4.2 Coincidence and 4.3 performance, on verified main `4135cd2d8e13a8fb21902a672367438c8b7657f1`. PR #613 merged as `830221e55a2216e57a728976c530d716ae7b923c`; follow-ups #614 and #615 are included in the accepted baseline.
  - **Scope:** Restore the accepted center, body/radius, P1, and P2 manipulation directly
    on Center + Radius + P1 + P2 + Orientation, including exact opposite-endpoint pivot,
    fixed-radius behavior, whole-directed-Arc continuation, orientation preservation,
    drag-start-absolute/event-rate-independent behavior, and constrained manipulation.
  - **Locked body/radius drag:** Direct dragging on the Arc body continuously changes
    scalar radius about an exact fixed persistent center. Free motion scales both
    endpoint vectors, preserving directions, sweep, and orientation; constrained motion
    respects intrinsic equations, shared topology, and persistent hard constraints.
  - **Locked center drag:** Center/P1/P2 move by the same translation. Free motion
    preserves radius, sweep, orientation, and form. Shared identities and constraints
    remain authoritative; constraints restrict the translation rather than redefine the grip.
  - **Locked endpoint drag:** Each endpoint retains the opposite endpoint as an exact
    pivot, with no regression in the locked continuation and fixed-radius contracts.
  - **Acceptance requirements:** Verify all three grip meanings in the real browser,
    free and constrained; correct preview/commit, Escape/cancel, Undo/Redo, pointer
    priority, zoom, coordinate offsets, and Circle/Line regressions. Require drag-start-
    absolute, event-rate-independent and reversible results, exact pivots, valid finite
    domain, fixed-radius `2R` projection, orientation and topology preservation. Reconcile
    the Stage 3 endpoint evidence discrepancy and carry R1–R3 forward as open.
  - **Hard contract:** Do not reintroduce `bulge`, `arc-bulge`, derived Arc-center
    authority, target-to-old-runtime conversion for manipulation, or a permanent old/new
    dual path. Real browser verification of Direct Manipulation is required for
    **ACCEPTED** status.
  - **Preparation reference:** Accepted Stage 3 main `efc436cca13e4c74717510742d3d97bdfff556fb`.
  - **Implementation baseline:** `fd69796550f7acafc02519aa876c1f501e2e3f76` (PR #612),
    verified against GitHub main and a clean, complete local Git checkout before edits.
  - **Branch:** `codex/4-1-canonical-arc-direct-manipulation`.
  - **Interaction-path finding:** Stage 3 returned null from Arc own-grip factories;
    pointer arbitration fell back to ordinary SketchPoint movement for endpoints/center.
    Body hits selected the Arc with no drag target. Stage 4 restores explicit canonical
    grip ownership while keeping ambiguous Arc ownership or selected-Line contexts ordinary.
    Chromium also exposed a stale render-state pointermove after capture loss; the
    shared handler now reads the live drag session so cancellation cannot be reversed.
  - **Branch verification:** 33 targeted Arc regression cases PASS; 66 Drawing/d2/CAD
    scripts produce 52 PASS / the same 14 baseline FAIL; TypeScript and production
    build PASS; 21 real Chromium interaction scenarios PASS. Extreme radius/coordinate
    offsets are covered by numerical regression tests, not Chromium (NOT VERIFIED there).
  - **Open risks (user-supplied definitions):** R1 absolute tolerance at very small radii;
    R2 retain-last-valid at invalid final drag position; R3 differing model/Circle size
    thresholds; R5 actual Drawing Save/Reload absent and outside Stage 4. Policies unchanged.
  - **PR:** [#613](https://github.com/glimman79/svg-box-designer/pull/613) — merged; Stage 4 is now ACCEPTED including the subsequent follow-ups.
  - **Merged commit:** `830221e55a2216e57a728976c530d716ae7b923c`.
  - **Known temporary regressions:** No new regression observed in Stage 4 verification;
    the same 14 pre-existing Drawing/d2/CAD script failures remain open.
  - **Acceptance:** Mikael’s manual browser tests and explicit Stage 4/4.2/4.3 acceptance are recorded by this documentation task on `4135cd2d8e13a8fb21902a672367438c8b7657f1`. Automated results below remain supporting evidence; no new measurements or per-scenario manual results are claimed.
  - **4.2 Coincidence follow-up — ACCEPTED:** Geometric intents now collect the hard-equation
    components of every addressed variable, including the other endpoint of a Line.
    Separate point-point identities and point-curve sliding DOF remain distinct.
    See [root cause and verification](docs/DRAWING_COINCIDENCE_DRAG_4_2.md).
  - **4.3 performance, including 4.3B correction — ACCEPTED:** Nonlinear projection retains
    completed transient objective residual vectors, preserving the hierarchy while
    reducing connected Line–Arc solver work. Component closure and tolerances are
    unchanged. See [experiment, measurements and checks](docs/DRAWING_NONLINEAR_SOLVER_4_3B.md).
  - **Still tracked:** Tangential Arc body drag can create an empty Undo step.
    This separately tracked issue is not fixed by 4.2;
    driving Radius continues to lock the body radius. Stage 5/6 work was outside Stage 4.
- [x] **Stage 5 — Semantic cleanup & compatibility isolation** — **ACCEPTED / COMPLETE**
  - **Status:** 5.1, 5.2, 5.3A, audit-only 5.3B, and 5.4 ACCEPTED.
  - **Scope:** Audit/remove obsolete Arc helpers, compatibility aliases, pointer paths,
    alternate derived-center references, stale bulge assumptions, and duplicate/dead
    paths after caller migration. Preserve legitimate generic semantic-point discovery,
    selection, reference adapters, independently supported migrations, and common
    Circle/Arc foundations. Clean-as-you-go still applies throughout.
  - **Accepted substages:**

    | Substage | Status and result | Baseline | PR / merged commit |
    | --- | --- | --- | --- |
    | 5.1 | **ACCEPTED** — removed verified unused helpers, an empty component hook, unused Arc drag metadata, and a marker alias. | `c01c5fa4392fff8bb58787112033a6cdadabd04c` | [#617](https://github.com/glimman79/svg-box-designer/pull/617) / `85525162dcd11f41758f8ad753c727c9a87c7510` |
    | 5.2 | **ACCEPTED** — removed unused body-routing helpers and obsolete Arc-center DOM routing; persistent-point pointer ownership remains. | `85525162dcd11f41758f8ad753c727c9a87c7510` | [#618](https://github.com/glimman79/svg-box-designer/pull/618) / `1ed88e97999699aee6db71844519030bf37c6c9d` |
    | 5.3A | **ACCEPTED** — removed alternate derived Arc-center references, their Coincidence/solver/authoring paths, and obsolete bulge-Arc restore conversion; current point-based Dimension producers use persistent IDs. | `1ed88e97999699aee6db71844519030bf37c6c9d` | [#619](https://github.com/glimman79/svg-box-designer/pull/619) / `8b8f9fade47c15bfeade70471c002f87813a42e5` |
    | 5.3B | **ACCEPTED — audit only** — no further justified obsolete Arc-specific legacy infrastructure found within the defined audit scope; no code changes or PR. | Accepted 5.3A main above | No implementation commit or PR |
    | 5.4 | **ACCEPTED** — retired obsolete solver APIs and their test-only calls, without compatibility wrappers; active solving and canonical architecture preserved. | `153ccdc3184ec30183baef63206c7c7577428593` | [#621](https://github.com/glimman79/svg-box-designer/pull/621) / `5d7f53d2b355e7d00fcf4d6e01446fa13068c9aa` |

  - **Acceptance source:** The user's final Stage 5 brief confirms all substages accepted
    and successful manual browser testing after #621 merged. The merged implementations
    and accepted 5.3B audit support Stage 5 closure. Earlier PR descriptions preserve
    their pre-acceptance checkpoints; this sync claims no new browser or solver results.
  - **5.4 evidence:** Removed `solveDrawingConstrainedVariableIntent`, `DrawingVariableIntent`,
    `minimizeDrawingVariableObjective`, and `DrawingSoftVariableObjective`. #621 records
    unchanged surviving solver statements, TypeScript/build PASS, 49/56 Drawing/CAD
    scripts PASS with the same seven failures, and Chromium Arc 23/23 and Coincidence
    10/10 PASS on baseline and implementation. These are prior PR results, not reruns.
  - **Current compatibility boundary:** Old bulge Arc records and derived-center
    references are unsupported and rejected, not migrated. `migrateDrawingDocument`
    remains for initialization, canonical validation/normalization, and independent
    Line migration. Generic semantic-point infrastructure remains; future dependent
    points do not justify restoring obsolete Arc-center identity.
  - **Known unresolved issues at the Stage 5 checkpoint:** The seven Drawing/CAD failures predate 5.4 and remained
    unchanged after #621: `drawing-primary-mousedown`, `drawing-box-selection`,
    `drawing-alignment-snap`, `drawing-angular-reference`, `drawing-line-authority`,
    `drawing-live-direction-coexistence`, and `drawing-endpoint-direction-inference`.
    Earlier 14-script results also included the separately selected d2 scripts; Stage 5
    acceptance claims no fixes to those historical failures. R1–R3 remain open; R5
    remains unimplemented, and tangential Arc body drag can still create empty Undo steps.
    Stage 5 completion did not resolve all Drawing/CAD defects or assign unrelated fixes
    to Stage 6. Subsequent regression maintenance and final dispositions are recorded below.
- [x] **Stage 6 — Final acceptance & documentation sync** — **ACCEPTED**
  - **Status:** ACCEPTED by the user following regression maintenance and browser confirmation.
    Stages 0–5 were previously accepted; this closes the Circular Support migration,
    not the broader SVG Box Designer project or future features.
  - **Scope:** Final Circle/Arc regression, user browser acceptance, and documentation
    synchronization on the accepted canonical architecture. Current-format validation,
    normalization and independent Line migration remain supported; obsolete Arc formats
    remain rejected after Stage 5.3A. Save/Reload verification and implementation were
    explicitly deferred, superseding the earlier "target save/reload" scope question.
  - **Verified closure baseline:** `845da96dddc65b896c18682e089541ea7f9a4d5a`
    (merged PR #625).
  - **Regression maintenance:** [#623](https://github.com/glimman79/svg-box-designer/pull/623)
    corrected seven Drawing/CAD scripts (56/56 PASS);
    [#624](https://github.com/glimman79/svg-box-designer/pull/624) corrected seven d2
    scripts (12/12 PASS); [#625](https://github.com/glimman79/svg-box-designer/pull/625)
    corrected ten independently reproduced remaining failing scripts across eleven test
    files (complete inventory 136/136 PASS). All three PRs were test-only, with no
    production code changes. The exact ten-script list from the original Stage 6 analysis
    was unavailable; #625 independently reproduced ten failures on its verified baseline.
    This is final evidence after maintenance, not continuous success throughout Stage 6.
    See [maintenance history](PROJECT_HISTORY.md#1126-stage-6-final-acceptance-and-regression-maintenance).
  - **Acceptance evidence:** Automated results are recorded from #625; browser results
    were performed and reported by the user in the final acceptance brief.

    | Area | Evidence |
    | --- | --- |
    | Complete regression inventory | 136/136 PASS |
    | Drawing/CAD | 56/56 PASS |
    | d2 | 12/12 PASS |
    | Production build | PASS |
    | Browser Circle/Arc | User-confirmed PASS |
    | Constraints | User-confirmed PASS |
    | Dimensions | User-confirmed PASS |
    | Direct manipulation | User-confirmed PASS |
    | Undo/Redo | User-confirmed PASS |

    The user reported no observable functional problems during browser acceptance.
    Codex did not independently execute the browser acceptance matrix or rerun the
    regression inventory/build for this documentation closure. No individual browser
    case outcomes, screenshots, logs, timings or H01–H36 results are inferred.
  - **Arc empty/blind Undo:** **DEFERRED — accepted known limitation.** A numerically
    negligible or no-op Arc drag may create an invisible Undo step. The user observed
    no practical problem during normal browser testing. This defect is not fixed;
    solver, drag handling, History and Undo/Redo are unchanged by this closure.
  - **Save/Reload (R5):** **OUT OF SCOPE — not required for Stage 6 acceptance.**
    Verification and implementation are deferred; user-facing Drawing Save/Reload
    remains unimplemented and is neither tested nor accepted by this closure.
    Restore/normalization tests do not establish that capability.
  - **Other open risks:** R1 absolute tolerance at very small radii, R2 retain-last-valid
    behavior at invalid drag completion, and R3 model/Circle minimum-radius consistency
    retain their existing evidence and remain open for future assessment. Stage 6
    acceptance does not resolve or reclassify them. Historical performance limitations
    in the Stage 4 reports also remain; no new performance guarantee is claimed.

#### Staged-migration policy

Stages 3 and 4 may be implemented and merged separately. A completed migration stage may
temporarily leave behavior explicitly assigned to the immediately following stage
unavailable, disabled, incomplete, or regressed only when the completed stage records the
specific limitation in **Known temporary regressions**. Each stage must leave a
deterministic, understood repository state, and the following stage must explicitly
restore the deferred behavior directly on the target architecture. This is a narrow
migration exception, not permission for arbitrary breakage or for silently postponing
work outside the next stage.

In particular, after Stage 3 an explicitly documented Arc Direct Manipulation limitation
scheduled for Stage 4 is preferable to hidden old bulge authority. Do not convert target
Arc back to bulge for old manipulation and do not retain old and new Arc runtimes in
parallel merely to mask the intermediate limitation.

Every stage follows:

```text
Replace → migrate callers → verify → delete obsolete path
```

not “add a new path and leave the old path indefinitely.” Each stage must audit old
callers/helpers, duplicate resolvers or authorities, compatibility shims, obsolete tests,
and stale comments. Every temporary shim/adapter must record its **Purpose**, **Introduced
in stage**, **Required callers**, **Exit condition**, and **Deletion stage**. A legitimate
versioned legacy document reader may remain while old-format support is a product
requirement, but it must never become a canonical-Arc runtime adapter.

Historically, Stage 3 converted P1/P2/bulge records deterministically into
center/radius/P1/P2/orientation (`bulge > 0` → CCW, `bulge < 0` → CW). Stage 5.3A
removed that obsolete compatibility boundary; it is no longer a current restore
requirement. Independent supported migrations remain, without a second Arc runtime.

Concentricity and Tangency remain **PLANNED / NOT IMPLEMENTED** architecture tests.
Circular Support must reduce Circle↔Circle, Circle↔Arc, and Arc↔Arc Concentricity to the
same center relation. Shared support-circle Tangency math must additionally validate that
an Arc contact lies on its finite directed extent. The foundation must remain extensible
to Ellipse, fillets, Profile Arcs, and dependent semantic points.

### Decided first-Circle semantics

- P1 is the center. It can use an existing persistent `SketchPoint`, Line Midpoint,
  finite Line body, existing Circle circumference, applicable shared positional
  Alignment, or raw/free placement. If it snaps to an existing persistent `SketchPoint`, the Circle
  shares that same topological identity; it does not create a duplicate point plus
  Coincidence.
- If P1 is accepted through a valid existing Midpoint inference/snap, its persistent
  Midpoint semantic relation is retained after Circle creation.
- A finite-Line P1 persists global `COINCIDENT` / `point-linear-support` semantics;
  acquisition is against the visible finite Line while the persistent relation follows
  the established linear-support semantics.
- An existing-Circle-circumference P1 is projected onto true Circle geometry and
  persists global `COINCIDENT` / `point-curve` (Point-on-Curve) semantics. It creates no
  duplicate point and is not Tangency. Curve capture/release is 5/7 CSS px.
- P2 establishes radius but is not a persistent radius point. Raw/free P2 uses the
  accepted pointer position and creates neither a P2 `SketchPoint` nor a P2 relation.
- Automatic P2 acquisition is intentionally limited to existing persistent
  `SketchPoint`s and is circumference-driven: radial error compares the candidate
  Circle radius with the center-to-point distance in client/screen-space terms. On
  acquisition, radius becomes that exact distance and global `COINCIDENT` /
  `point-curve` (Point-on-Curve) semantics relate the existing point to the new Circle;
  the point remains angularly free. Capture/release is 7/9 CSS px.
- P2 does not automatically acquire Midpoint, finite Line, Alignment, Point Reference,
  Parallel, Perpendicular, another Circle circumference, Tangency, or quadrant.
- Circle is semantic circular geometry, not tessellated/polyline Line geometry. Its
  center and single radius truth must support later global relationships without a
  Circle-specific mini-system.
- Ctrl bypasses automatic P1 and P2 acquisition, and stationary Ctrl press/release
  immediately recomputes placement and presentation. Line, Profile, and Circle use the
  shared Drawing geometry-authoring cursor policy.

The first Circle implementation participates in common click selection, Ctrl selection
and toggle, and directional box selection. For left-to-right Window selection, the
entire finite circumference must be strictly inside the normalized rectangle; boundary
contact does not qualify. For right-to-left Crossing selection, the actual
circumference qualifies when partly inside, crossing, touching an edge/corner, or fully
contained, with boundary contact inclusive. A rectangle wholly inside the Circle's
empty interior without touching the circumference does not qualify. Ctrl+box uses the
same accepted toggle semantics as other eligible Drawing geometry.

Tangency and Concentricity are not part of first-Circle implementation. Future Tangency
must consume true semantic circular geometry through global Constraints; future
Concentricity must consume the Circle's semantic center. Radius/Diameter circular-size
Dimensions are accepted and share the Circle's authoritative radius; the implemented
Constraints-panel Radius / Diameter operation now creates that same Dimension model and
does not introduce a separate geometric-constraint type.

### Accepted standalone Arc Stage 1

The standalone Arc is circular geometry authored **P1 Start → P2 End → P3 Form/Radius
Point**. After P1, a thin transient P1-to-current-P2 reference line and visible accepted
P1 support endpoint placement. After P2, the live finite-Arc preview includes its full
underlying support Circle. These helpers and P3 are presentation/authoring state only,
not persistent entities, topology, History, selection, or export geometry.

Historically, Arc Stage 1 was accepted with three distinct Direct Manipulation meanings.
The following describes that historical bulge implementation, not current Stage 3 grip
availability; accepted Stage 4 restores these meanings on the canonical target model. Center drag
translates both endpoints and preserves form/bulge. Body/radius drag holds the derived
drag-start center and endpoint angles fixed in the free case, moves both endpoint
SketchPoints radially, and preserves bulge/signed sweep. Endpoint drag moves the chosen
endpoint while the opposite endpoint is an exact
transient fixed pivot, including across the full feasible branch. Persistent hard
Constraints and driving Dimensions restrict the dragged endpoint and changing form but
never release that pivot. Lower-priority continuity and least-change terms only choose
among feasible results.

### Open / future presentation work

The normative unresolved-decision register is in `PROJECT_MASTER.md` under **OPEN / FUTURE PRESENTATION DECISIONS**. Roadmap triggers are: define construction/reference presentation only when that entity concept exists; decide Radius/Diameter presentation with its Dimension and/or Constraint design; and preserve the current Midpoint widths, Alignment/Point Reference dash distinction, and separately named Constraint hover/selected roles until focused decisions revisit them. Future authoring tools default to the global Authoring Preview role; any modifier needs an explicit semantic reason and documentation. No future implementation may silently invent these behaviors.

**Current naming note:** The chained Drawing tool is named `Profile`; it authors
persistent Line entities as a continuing chain. The separate standalone `Line` tool
authors one independent segment per construction. Both workflows use the shared
straight-segment foundation and produce the same persistent Line geometry.

## F. Rules for all future Drawing tools

Future tools must integrate with the common Drawing architecture. Drawing capability
remains global/shared wherever geometry semantics allow it: reuse and generalize an
existing foundation when a real multi-geometry consumer exists, rather than inventing
a speculative framework or geometry-specific subsystem. This applies to Constraints,
Dimensions, selection, hit testing, directional box selection, snap, inference,
topology, semantic geometry, presentation, Direct Manipulation, History, persistence,
deletion, and future trim/mirror/corner behavior. Future tools must not create
independent, tool-specific systems for those concerns.

The architecture must continue to keep these concerns distinct:

- topology;
- position authority;
- direction authority;
- geometric semantics;
- solver state;
- transient inference presentation;
- persistent constraint presentation; and
- dimension presentation.

Compatibility between geometric relations must be evaluated before priority
arbitration. Priority should choose among genuinely incompatible authorities, not erase
compatible geometric truth.

# 2. Puzzle

**Current status: PLANNED / unimplemented.** Puzzle is a separate future top-level
workspace. The disabled workspace selector is only a reservation; there is currently no
Puzzle document, tool set, solver, or export pipeline. Puzzle is not the historical P1
bending-pattern functionality and must not be conflated with P1, TB, S, Wall, or other
Box / Construction tooling.

In the approved connected workflow **3D Modeling → Unfold → 2D Drawing → BOX / Construction**, BOX
and Puzzle are parallel destinations. Drawing can be the starting module, and Puzzle
does not require a BOX step. The capabilities and questions below retain their previous
planned status; this decision does not choose algorithms, joint types, manufacturing
settings or UI. Global history and source dependencies must follow the
[new project requirements](docs/PRODUCT_ARCHITECTURE_VISION.md).

## Purpose and intended flow

Puzzle will generate laser-cut jigsaw puzzles. Existing jigsaw generators may inform
future research, but this roadmap does not select or depend on a third-party algorithm.

The planned outer shapes are:

- Rectangle;
- Circle;
- Hexagon; and
- custom closed geometry created in 2D Drawing.

The important custom-outline flow is:

```text
2D Drawing: create/edit closed base geometry
  -> send/use the closed geometry in Puzzle
  -> subdivide its area into pieces
  -> generate mating connections
  -> verify physical uniqueness
  -> optionally generate a frame
```

Shared base geometry must remain geometrically consistent as it moves between relevant
modules. The transfer and ownership contract is not yet designed.

## Planned capabilities

| Capability | Status | Requirement | Open boundary |
| --- | --- | --- | --- |
| Outer shape | **PLANNED** | Generate within Rectangle, Circle, Hexagon, or custom closed 2D Drawing geometry. | Custom-boundary handling and module transfer need design. |
| Piece count | **DESIGN REQUIRED** | Let the user control the number of pieces. | Direct total and rows x columns are both candidates; no final UI model is selected. |
| Connection size | **DESIGN REQUIRED** | Control tab/slot or equivalent mating-feature size. | Exact parameter model remains open. |
| Optional frame | **DESIGN REQUIRED** | Optionally create a surrounding frame with configurable thickness. | Further construction details remain open. |
| Physically unique pieces | **DESIGN REQUIRED** | Make mating geometry sufficiently unique that a piece should not physically fit an incorrect location. | The uniqueness algorithm is explicitly not selected. |

## Physical uniqueness requirement

Visual randomness is insufficient. Future design must treat mating geometry as
geometric key/lock behavior and consider at least:

- tab to matching recess/socket pairing;
- reversed edge direction;
- piece rotation;
- sequences of multiple mating edges;
- variation in feature size;
- variation in feature position; and
- variation in feature shape where necessary.

A deterministic geometric signature for mating pairs is one idea for investigation,
not a committed algorithm. Selection and validation of the final uniqueness algorithm
remain **DESIGN REQUIRED**.

## Open architectural questions

These are design questions, not implementation claims or decisions:

- subdivision algorithm;
- piece-count model;
- deterministic generation and seed behavior;
- unique-connection signature algorithm;
- geometric validation of incorrect mating combinations;
- rotation-aware uniqueness validation;
- custom-outline boundary handling;
- frame relationship to puzzle geometry;
- data model and History integration;
- transfer contract between 2D Drawing and Puzzle; and
- manufacturing/export integration.

# 3. Box / Construction

**Status: IMPLEMENTED foundation with defined forward work.** Box / Construction is already
a substantial implemented area. Its current architecture is documented in
[PROJECT_MASTER.md](PROJECT_MASTER.md) and [Architecture.md](Architecture.md).

Historical Wall, TB, W, S, C, P, P1, and related analysis or diagnostic documents are
evidence of past work; they must not automatically become future roadmap commitments.
In particular, historical P1 material is not a current or future roadmap capability:
the forward product concept is **P = Pattern**, with no P1 subtype.

## A. Current status summary

| Tool or capability | Status | Current baseline and forward scope |
| --- | --- | --- |
| TB — Top / Bottom | **IMPLEMENTED** | The existing paired-edge workflow and generated finger-joint behavior are satisfactory for the present roadmap. The group ownership and History update is tracked above. |
| W — Wall | **PARTIALLY IMPLEMENTED** | W-A/W-B authoring, TB-related role guidance, and TB-equivalent physical generation exist. Unequal-length positioning remains future work. |
| S — Slot | **PARTIALLY IMPLEMENTED** | Paired slot/tab relationships, offsets, and panel-thickness-derived depth/length behavior exist. Crossing internal-wall slots and unequal-length positioning remain future work. |
| J — Joint | **PLANNED / NOT YET IMPLEMENTED** | Join two straight edges that physically meet, using a user-selected joint type. |
| P — Pattern | **PLANNED / NOT YET IMPLEMENTED** | Create repeated or structured panel geometry. The first defined use is a bending pattern; P means Pattern, not Bending. |
| Angle-aware assembly variants | **DESIGN REQUIRED / FUTURE** | The product and architecture require later definition; no final behavior is specified here. |
| Static 3D preview | **PLANNED** | Construction assembly presentation, distinct from the separately approved simple 3D Modeling module in section 4. Preview alone does not imply a 3D solver, parametric assembly engine, animation, or automatic folding. |

## B. Architecture and composition direction

Forward capabilities must extend the existing construction pipeline rather than bypass
it:

```text
source geometry / Box document
  -> Panel Manager
  -> connection / construction authoring
  -> generated geometry
  -> panel composition
  -> metadata reconciliation
  -> FinalGeometry
  -> manufacturing compensation
  -> preview / export
```

Source geometry remains the stable authoring reference. Each construction tool owns its
semantic contribution, panel composition owns the combination of compatible
contributors, and `FinalGeometry` remains the downstream physical-geometry contract.
Manufacturing compensation continues to occur only after final geometry.

TB, W, S, and future group tools such as J and P use one editable operation per accepted session. A group owns its member relationships, shared parameters, and History identity. [Ownership contract](docs/BOX_CONSTRUCTION_TRANSACTIONS.md#construction-group-ownership)

A panel must be able to receive compatible contributions from multiple construction
tools. This extends the existing mixed panel-composition direction: Pattern must not
turn a panel into an isolated special result that prevents W, S, J, or another
compatible operation from contributing to it. The exact composition and conflict rules
for future tools remain **DESIGN REQUIRED**.

## C. W — Wall

W is **PARTIALLY IMPLEMENTED**. The existing W-A/W-B workflow, its TB-related role
guidance, and its TB-equivalent physical generation remain the current foundation.

**Unequal-length positioning is PLANNED.** W must not assume that its participating
sides have equal lengths or matching start/end positions. The user must eventually be
able to choose which side or panel is the positional reference, define where the
connection begins along that reference, and specify an explicit distance/offset from an
edge or end. This permits placement near either end, in the middle, or at an exact
measured offset. The interaction mechanism is deliberately not selected here.

## D. S — Slot

S is **PARTIALLY IMPLEMENTED**. Its current paired slot/tab relationships, offsets, and
panel-thickness-derived depth/length behavior remain the implementation baseline.

### Crossing internal walls

**Status: PLANNED.** When two internal panels cross, S must be able to create
complementary open-ended slots that approach the crossing from opposite directions:

- Panel A receives an open slot entering from one relevant side/edge toward the
  crossing.
- Panel B receives the complementary open slot entering from the opposite relevant
  side/edge toward the same crossing.

The openings to the panel edges allow the physical pieces to slide together and
interlock. This is not merely a closed internal rectangular slot. Exact depth formulas,
assembly-orientation rules, clearance, and interaction design remain later design work.

### Unequal-length positioning

**Status: PLANNED.** S must also support participating sides or panels of different
lengths. The user must eventually be able to choose the positional reference and define
an offset/start distance from an edge or end, placing the internal-wall connection near
either end, in the middle, or at an exact measured offset. Neither centering nor equal
selected lengths may be assumed.

### Shared W / S positioning principle

W and S should share one conceptual positioning capability rather than independently
invent incompatible concepts:

```text
reference geometry
  -> choose positional reference
  -> define start / placement offset
  -> generate the appropriate W or S physical connection
```

Their generated physical geometry differs, but their need to position a connection
along unequal-length reference geometry is shared. Concrete APIs, implementation
classes, and UI remain deliberately undefined.

## E. J — Joint

**Status: PLANNED / NOT YET IMPLEMENTED.** J means **Joint**. It is intended for two
straight edges that physically meet:

```text
select two straight meeting edges
  -> J
  -> choose the desired joint type
  -> generate complementary physical joint geometry
```

Multiple selectable joint types are intended eventually, but the catalog has not been
defined and historical proposals do not define it. J must act as another semantic
construction contributor that can coexist with compatible Pattern and connection
geometry on the same panel and ultimately participate in panel composition and
`FinalGeometry`. Exact conflict resolution remains later design work.

## F. P — Pattern

**Status: PLANNED / NOT YET IMPLEMENTED.** P means **Pattern**; it does not mean
Bending. Pattern is the general Box / Construction tool for repeated or structured
geometry in or on a panel. Bending zones are its first defined product use, not a rename
of the tool or a separate P1 roadmap concept.

### Bending-pattern use

For the currently defined use, Pattern contributes internal manufacturing/cut geometry
within a selected panel region. Repeated cuts or slits form a flexible bending zone:

- cuts repeat through the bending zone;
- cuts alternate from opposite sides rather than all originating from one side;
- the arrangement is staggered/alternating; and
- relevant cuts extend to the panel edge where the bending pattern requires it.

Spacing, slot length, slot count, stagger amount, material-specific rules, the
relationship to bending radius, and parameter UI all remain **DESIGN REQUIRED**.

Pattern bending geometry is not an ordinary whole-edge contour replacement like a
TB-style profile. The panel retains its usable outer/reference geometry, while Pattern
adds the cut geometry needed for bending. Pattern must not acquire ownership of the
whole panel contour merely because that geometry exists. Its exact future
representation through generated geometry, composition, `FinalGeometry`, and
manufacturing/export requires later architecture design.

Conceptually, compatible contributions compose rather than erase one another:

```text
panel geometry
  + Pattern cut geometry
  + connection geometry
  + Joint geometry
  -> composed physical result
  -> FinalGeometry
```

### Long-panel composition example

A long strip panel will eventually be bent into a multi-sided shape. Three Pattern
bending zones can be placed at three positions along the strip. The straight edge
sections between those zones remain available for tabs or other connection geometry so
that other panels can attach; corresponding slots may be generated in those other
panels, or slots may be generated in the strip when another panel connects into it. The
two outer ends may use J to connect their straight end edges to other straight edges:

```text
LEFT END
  -> J
  -> straight connection / tab region
  -> Pattern bending zone
  -> straight connection / tab region
  -> Pattern bending zone
  -> straight connection / tab region
  -> Pattern bending zone
  -> straight connection / tab region
  -> J
  -> RIGHT END
```

The same source panel can therefore require multiple Pattern bending zones, several
straight connection/tab regions, corresponding slot relationships with other panels,
and Joint relationships at its ends. Pattern-enabled panels remain available to the
rest of Box / Construction; no one tool may erase or invalidate compatible
contributions from the others.

## G. Deferred assembly presentation

Angle-aware assembly variants remain **DESIGN REQUIRED / FUTURE**. Their final product
behavior and architecture are intentionally not invented in this roadmap.

A static 3D preview remains **PLANNED / NOT YET IMPLEMENTED** for Construction assembly
presentation. Its preview-only scope does not limit the separate simple 3D Modeling
module approved on 2026-11-03. The preview item does not commit to a 3D solver, parametric
assembly engine, animation system, or automatic folding system.

# 4. Connected product development

**Approved product direction (2026-11-03); implementation NOT STARTED.** Detailed
requirements and design questions are owned by
[Product Architecture Vision](docs/PRODUCT_ARCHITECTURE_VISION.md). The target is optional
**3D Modeling → Unfold → 2D Drawing → BOX / Construction**, with direct Drawing entry and preservation
of work between modules. BOX/Puzzle are parallel, not sequential. This extends the older
shared `ProjectDocument` direction and supersedes independent workspace histories as the
long-term recommendation; current code remains unchanged.

The sequence below is a **proposed planning structure, not a mandated release schedule**.
Lettered product stages are separate from the accepted Circle/Arc Stages 0–6 above.
The status column records the scope delivered so far and the remaining design work.

| Stage | Status | Scope and dependency |
| --- | --- | --- |
| A — Shared toolbar | **PLANNED / NOT STARTED** | Consistent top-bar module navigation, project commands (Open, Save, Export, Clear) and Undo/Redo; Fit stays only beside canvas zoom. Module tools use the left toolbar; relevant Apply/Finish Group controls are contextual on canvas. Use explained disabled states until correct behavior exists; do not expose Construction-only Clear as project-wide or isolated history as global. See the Global Workspace UI specification below. |
| B — Global project/history architecture design | **PLANNED / NOT STARTED — DESIGN REQUIRED** | Define ownership, stable operation/entity identities, persistent editable operation model, parameter bindings, transaction/restore integration and dependency/evaluation interfaces. Require one logical action for source edits and all automatic async consequences; compare pending contracts. Separate 30-step Undo from permanent construction history. Analyze migration without changing accepted Drawing/BOX semantics or deferred Arc status. |
| C — Global history implementation | **GLOBAL TIMELINE IMPLEMENTED — #643 and #644 merged, workspace navigation user verified** | After B, implement shared project ownership and 30 reversible edits and workspace switches in total; reserve complete operation/relationship/evaluation state plus pending-action admit/finalize/suspend/resume/abandon and lifecycle guards, preserving compatibility with E's responsive-authoring contract; synchronous actions seal immediately. A new deliberate switch branches after Undo. Edit traversal restores exact outcomes and opens the associated module. Proposed distinct C.2 below supplies permanent operation maintenance and current-settings navigation; C does not implement the full E engine. Preserve accepted CAD transactions. |
| D — Native Save/Open | **PLANNED / NOT STARTED** | After B, C restore and the proposed C.2 operation foundation, preserve complete editable module state, operations/order/parameters, identities, relationships, suppression/diagnostics and authority artifacts. Open Project starts with empty executable Undo/Redo, restores stored results directly and rejects stale callbacks. BOX SVG import follows the separately [Sketch import contract](docs/MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md#unified-svg-to-sketch-import). Save is separate from Export. Disk UI preferences remain open. |
| E — Geometry transfer and dependencies | **PARTIALLY IMPLEMENTED — narrow E.1 accepted, broader design required** | Build on C/C.2/D; implement tracking, Drawing→BOX/Puzzle transfer, controlled regeneration, warning/error propagation, reference repair and downstream operation management. Refine dependency-aware concurrency/scheduling for responsive unrelated authoring while preserving each accepted action's Undo position. Option A retains valid source edits, updates compatible branches and preserves failed/blocked definitions and unaffected authored work. Automatic results finalize their originating action without a second Undo position. Exact outcomes restore without replay; gate invalid manufacturing output. |
| F — Simple 3D Modeling | **PLANNED / NOT STARTED — DESIGN REQUIRED** | Extend B–E with editable profile/extrusion definitions, positioning/rotation and simple assemblies. Closed profiles form solids; open Lines/Arcs form surfaces or optionally thickened walls. Exploded View and Flatten to 2D are distinct. Kernel/topology/constraint/rendering and curved/developable flattening require design; no high-end freeform/loft/general CAD commitment. |
| G — Puzzle | **PLANNED / NOT STARTED — DESIGN REQUIRED** | Integrate Drawing geometry with a separate downstream module and project history, persistence and dependencies. Preserve section 2 commitments; algorithms, joint types, manufacturing settings and UI remain unselected. BOX is not a prerequisite. |

**C.2 — permanent construction-history foundation (Sketch model merged in #645, PR 2 editing context pending user browser acceptance).** The wider stage calls for operation definitions/order,
stable identities, parameter bindings, input/output links and atomic maintenance with
geometry. Sketch member Line edits update one Sketch operation (superseding the earlier primitive-entry mapping); a double-click opens current settings
without rewinding or changing Redo. Keep definitions editable after Undo eviction;
no arbitrary 100/250-entry journal quota. Resolve operation granularity and honest legacy
baseline migration before release. Place C.2 before D format freeze and full E; the full
dependency scheduler, feature mapping, repair and downstream-management engine belong
to E. This proposal preserves all lettered A–G status labels. An optional descriptive
event journal is neither this foundation nor an approved product requirement.

Dependency evaluation against existing work: accepted Drawing/Circular Support and the
Construction pipeline are foundations, not work to repeat. A may establish control
visibility before B, but enabling global Clear/history/native operations depends on
their designed and implemented semantics. D should accommodate future module data while
restoring complete projects for supported modules; later modules extend the schema
deliberately. E can begin with Drawing-first workflows before 3D exists, and transfer
eligibility must account for Construction's supported source geometry. G depends on the
shared foundations and Drawing transfer, not inherently on F; its placement after F is
provisional. Existing Drawing tool, W/S, Joint, Pattern and static preview commitments
remain in their sections; this sequence neither cancels them nor assigns release dates.

**Tape-recorder requirement (2026-11-09):** one completed state-changing user action,
including creation/deletion and every automatic solver/regeneration consequence, occupies
one of the combined 30 Undo/Redo positions. Since the November 20 revision, each deliberate Drawing/BOX switch also occupies one position. Stage B's prior
two-step async source/result recommendation is superseded. Its new recommendation,
as a possible initial serialized baseline, allows one pending action, stages results
off-store and seals the same slot; Undo suspends, unfinished Redo resumes and sealed Redo restores exactly. New edit
requests wait with explicit busy feedback, not an invisible queue; Save waits/cancels and
pending Export blocks. This wait is not a permanent product restriction: E must refine
dependency-aware scheduling for responsive unrelated edits. The single-slot model may
need significant evolution; C/D must preserve compatibility (Stage B §11). E supplies
evaluators, bounded scheduler, mapping and repair; C reserves compatible transaction
boundaries only. All A–G status labels remain unchanged.

**Revised product decisions (2026-11-09):** whole-project Clear permanently resets all
documents, generated geometry, dependencies, relevant settings, module states and
Undo/Redo into an empty session; it is not Undoable. Offer Save and Clear / Clear Without
Saving / Cancel; require successful native Save before the first outcome, including a
first-save destination. Failure/cancellation preserves work/history. Clearing itself
never deletes or overwrites saved files, and stale async work cannot repopulate the
project. The complete Stage B architecture remains under review; stage statuses are
unchanged. Fit uses active-module bounds with future 3D fitting. Technical lifecycle/UI
details, operation catalog/grouping and migration, history-panel adapters, dependency
scheduling/repair, independent manufacturing-scope validation and
3D/Puzzle design remain in the
[unresolved-decision register](docs/PRODUCT_ARCHITECTURE_VISION.md#7-proposed-delivery-structure-and-unresolved-decisions).

The user's 2026-11-04 clarification confirms no current functional defect found during
their Drawing Undo/Redo testing, without establishing exhaustive action coverage.
That review identified separate histories and Drawing history loss on unmount. UI-1 kept Drawing mounted, and PR 7 integrates the two modules with one execution history. Preserve
existing working behavior, prior Stage 6 browser acceptance and the separately deferred
Arc empty/blind Undo limitation; the closed Circle/Arc migration is not reopened.
R1–R3 and unimplemented R5 retain their recorded status.

## Global Workspace UI delivery slices

**Approved UI requirements: UI-1 IMPLEMENTED / browser-checked (2026-11-10), pending user
review/acceptance; UI-2 IMPLEMENTED / browser-checked (2026-11-11), pending user
review/acceptance; UI-3 IMPLEMENTED / browser-checked (2026-11-13), pending user
acceptance. UI-4 Sketch entry navigation is implemented and automatically tested, pending user browser acceptance.**
The [Global Workspace UI Specification](docs/GLOBAL_WORKSPACE_UI_SPECIFICATION.md)
owns the seven regions, interaction requirements and detailed acceptance criteria.
These slices complement A–G without renumbering or changing any existing stage status.
Canvas-only Fit supersedes the earlier future top-bar placement requirement; its
functionality and all accepted tool/Undo behavior must be preserved.

| UI milestone | Proposed scope | Dependency and acceptance boundary |
| --- | --- | --- |
| UI-1 — Shared workspace shell | **IMPLEMENTED / browser-checked; pending user acceptance.** Shared top/module navigation, scoped project commands, active-module Undo/Redo, left toolbars and mounted shell boundaries. | Drawing/BOX state and local history survive switches; unavailable commands/modules stay disabled. No global ownership, native persistence or transaction changes. [Validation](docs/UI1_SHARED_WORKSPACE_SHELL_VALIDATION.md). |
| UI-2 — Contextual canvas controls | **IMPLEMENTED / browser-checked; pending user acceptance.** Fit only beside canvas zoom; Apply/Finish integrated into the existing BOX tool overlay for PM, TB/W/S and Manufacturing as appropriate. | Existing handlers/validation, incomplete and multi-step workflows, module state and Undo boundaries preserved. Select/placeholders have no workflow actions. [Validation and screenshots](docs/UI2_CONTEXTUAL_CANVAS_CONTROLS_VALIDATION.md). UI-3/UI-4 and A–G remain unchanged. |
| UI-3 — Construction-history timeline shell | **IMPLEMENTED / browser-checked; pending user acceptance.** One shared application-level region reuses the existing BOX row; Drawing shows an accurate empty state. | Original BOX navigation/state/handlers preserved; scroll context survives switches. Opaque future reference presentation type only, with no permanent operations or parallel store. [UI-3 validation](docs/UI3_UNIFIED_CONSTRUCTION_HISTORY_VALIDATION.md). PR 3 supersedes the empty Drawing placeholder with actual Sketch operations. |
| UI-4 — Construction-history integration | Sketch entries and current-definition reopening are automatically tested, pending user acceptance. The broader catalog, diagnostics, repair and dependency evaluation remain planned. | Requires C shared project/global Undo, proposed C.2 operations/bindings and appropriate E foundations; D is required for native saved-history behavior. New operations add entries; edits retain identity; invalid/blocked definitions remain accessible; native Open retains operations with a fresh Undo tape. |

F — Simple 3D Modeling remains optional future integration, and G — Puzzle uses the
same workspace when implemented. Neither is made available by a UI shell. UI-4 cannot
be implemented independently of C/C.2 and E; coordinate with D rather than duplicate
persistence/history work. Stage B remains the merged technical reference with its
requirements/proposals distinction intact. UI-1 placement does not complete A or any
other A–G stage, and does not authorize implementation of later slices.
