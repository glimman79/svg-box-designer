# SVG Box Designer — Project Master

## Current checkpoint — accepted through #660

GitHub `main` at `365ab7f1b5ae33a62fb590b3bf7165a86e7b0690` is the last user-accepted checkpoint before unified SVG import and BOX zoom. Supported Drawing coordinate changes preserve closed Line panel and edge identities and can regenerate compatible applied BOX operations. Failed operations retain definitions and diagnostics, and invalid output is blocked from export. Mixed TB/W/S composition supports compatible contributions on the same panel. Each working source owns its construction and manufacturing output.

TB, W and S use a shared source-bound draft. Apply previews. OK evaluates and accepts the latest definitions and matching output. Cancel and Escape preserve accepted output and both stacks. The user accepted #658 after all six browser checks passed on 2026-12-01. [PR #658](https://github.com/glimman79/svg-box-designer/pull/658)

The user accepted merged #659 after all six browser checks passed on 2026-12-01. A group owns its fixed A/B membership and shared settings. History hover shows the group’s attributable output and annotations. Reopening allows shared edits and whole-operation deletion. [PR #659](https://github.com/glimman79/svg-box-designer/pull/659)

Whole-Sketch History hover and working-source canvas hover in BOX Select merged in #660. All four user browser checks passed on 2026-12-01 at `365ab7f1b5ae33a62fb590b3bf7165a86e7b0690`. [PR #660](https://github.com/glimman79/svg-box-designer/pull/660)

Merged #661 at `5be1ec58ab19551558be69cb4a08f578cafa0a40` introduced one editable Sketch and one global Undo step per SVG import, plus Drawing’s model-space zoom-out bounds in BOX. User acceptance is outstanding after the reported seven-rectangle header regression. BOX zoom-out acceptance has yet to be reported. [PR #661](https://github.com/glimman79/svg-box-designer/pull/661)

**SVG compatibility and repair, pending user browser acceptance.** The follow-up accepts standard headers and joins safe, unambiguous gaps up to 0.1 mm in the Sketch. Its derived BOX source offers valid panels for ordinary review and construction. Incomplete straight figures remain editable. The import summary reports repairs and highlights unresolved members until acknowledged. Automatic diagnostics after Finish Sketch, incomplete-contour PM warnings, native Save/Open, native Circle/Arc import, curved manufacturing transfer and broader Stage E remain future work. [Import contract](docs/MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md#unified-svg-to-sketch-import) · [Roadmap](ROADMAP.md#current-box-and-drawing-work)

## Stage C.2 PR 5 — BOX source selection and operation history

PR #648 passed the user's six Drawing-to-BOX acceptance scenarios. PR #649 merged and was partially user-verified at that checkpoint. Click an approved Sketch to work on it immediately. A Sketch requiring review opens its Panel Manager. All approved Sketches show their own applied construction in their Drawing colors. Only the working source accepts assignments or supplies manufacturing export.

Drawing and BOX share one permanent History row. Each entry retains its creation position and points to the current Sketch or BOX definition. Zoom, pan and Fit belong to the user after the initial framing. [Interaction contract](docs/GLOBAL_WORKSPACE_UI_SPECIFICATION.md#box-selection-history-and-camera)

## Stage C.2 PR 4 — Drawing panels in BOX

A Sketch already holds many shapes. BOX discovers each Sketch from the project and identifies its supported closed Line contours. Panel Manager assigns thickness per panel and approves the current geometry of one Sketch. TB and W connect panels only within that Sketch. Neutral BOX offers Panel Manager on the tool rail. One eligible Sketch becomes the working source on approval. PR 5 also supports selecting among eligible Sketches directly on the canvas.

At #648, each accepted geometric edit required fresh approval. The current checkpoint above covers the accepted Stage E.1 continuation. Existing panel thicknesses and construction records survive when their identities still resolve. Other Sketches and imported SVG retain their own BOX state. Source review and Drawing geometry travel together through global Undo/Redo. PR #648 received user browser acceptance. [Source and export boundaries](docs/MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md#drawing-panel-sources)

## Stage C.2 PR 3 — Sketch History and editing

**Approved requirement.** Each Sketch has one named, permanent entry in the shared History row across Drawing and BOX. Double-clicking opens its current definition. A deliberate switch from BOX contributes one global navigation step. Inside Drawing, opening and finishing preserve both stacks.

**Implemented and automatically tested. Pending user browser acceptance.** PR #646 merged the neutral grid and explicit Sketch editor. PR 3 moves creation and secondary reopening to the left rail, with Finish in a BOX-style inspector. Neutral Sketches have individual colors. The editor shows other Sketches in grey and retains the active Sketch’s CAD states. The UI-3 availability message and deferred Sketch navigation in the earlier checkpoints below are superseded. [Sketch contract](docs/SKETCH_OPERATION_FOUNDATION.md#history-and-visualization)

## Stage C.2 PR 2 — Drawing editing context

**Approved requirement.** Drawing opens neutral. New Sketch starts an independent definition. Finish Sketch returns to the shared grid. Reopen Sketch selects an existing definition by ID. Completed geometry stays visible, with one editable Sketch at a time. The user requires an explicit finish before entering BOX.

**Implemented and tested. Pending user browser acceptance.** The global runtime publishes the editing target together with the project and cursor. Sketch creation occupies one edit. Finish and reopen preserve both history stacks. Rejected BOX navigation preserves the entire publication. History traversal can restore BOX directly and closes an invalid editing target. [Editing and compatibility](docs/SKETCH_OPERATION_FOUNDATION.md#editing-context)

## Stage C.2 PR 1 — Sketch operation foundation

Merged PR #645 gives each current Sketch one permanent operation. PR 2 starts new projects with zero Sketches. Member edits update its bound Drawing definition and revision in one global transaction. This internal slice supplies the data for Sketch controls and future UI-4 and native persistence. [Sketch operation contract](docs/SKETCH_OPERATION_FOUNDATION.md)

## Stage C PR 8 — Reversible workspace navigation

Drawing and BOX share one timeline of 30 transitions. Each deliberate switch records its source and destination. Undo of a switch opens its source with the same project data. Redo opens its destination. An edit restores its complete project frame and activates its associated module. SVG import remains a BOX edit. Clear Without Saving starts a fresh empty session in neutral Drawing. PR #644 merged and the user verified its navigation behavior. [Runtime architecture and validation](docs/GLOBAL_HISTORY_CUTOVER.md)

## Stage C PR 6 construction checkpoint

BOX construction edits now prepare complete project frames. The local BOX stack records each accepted user intent, including automatic TB/W/S continuation and trailing cleanup. Manufacturing output updates through Apply. Personal acceptance is pending. [Construction boundary and limitations](docs/BOX_CONSTRUCTION_TRANSACTIONS.md).

## Stage C PR 5 BOX transaction checkpoint

Since #641, SVG replacement, PM thickness/defaults and Apply, and manufacturing
settings/output use complete provisional frames. The shared owner retains the original source
and selected geometry. Drawing and BOX local histories continue to execute Undo/Redo.
[Scope, guarantees and validation](docs/BOX_TRANSACTION_ADAPTER.md).

## Stage C PR 4 Drawing transaction checkpoint

The review branch connects accepted Drawing edits to the shared project owner through
the pure history core. A completed edit has one complete before/after transition.
Drawing keeps its 100-step local controls and BOX keeps its 10-step local controls.
The application retains no project-wide timeline between edits. Stage C remains open.
[Ownership, action boundaries and validation](docs/DRAWING_TRANSACTION_ADAPTER.md).

## Stage C PR 3 — Pure transaction/history foundation (2026-11-18)

The task branch adds an independently tested `ProjectStateCapture` history core with
30 combined Undo/Redo transitions, synchronous nested acceptance/rollback and immutable
complete frames. It returns exact stored data and edit metadata without publishing,
solving, generating or selecting manufacturing authority. The shared project owner
remains the only runtime authority; local Drawing/BOX histories and all UI handlers
are unchanged. [Core contract and validation](docs/GLOBAL_HISTORY_CORE.md).
Review/acceptance is pending. Global Undo/Redo is not active, Stage C is not complete,
and permanent operations/native persistence/dependencies remain deferred.

## Approved target update (2026-11-17)

**Approved future workflow:** optional **3D Modeling → Unfold → 2D Drawing → BOX / Construction**, alongside direct
**2D Drawing → BOX / Construction**. BOX recognizes relevant visible canvas geometry;
export separately selects one or multiple eligible Sketch groups. Thickness, material,
panel identity/provenance and validity must survive the 3D-derived downstream path.
The [scoped future specification](docs/MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md) owns the full requirements,
classification, source baseline and open design questions. Export grouping, native migration, metadata schema and 2D-edit/upstream policy remain undecided.

Drawing enters Sketch authoring through New Sketch or Reopen Sketch. The project owns an
ordered operation for each Sketch. The shared History region introduced by #635
continues to present BOX workflow groups and the Drawing availability message.
Global Undo/Redo is available in both workspaces. Native persistence, 3D/Unfold and
selective Sketch-group export remain future work.

## UI-3 — Unified Construction History (2026-11-13)

Implemented and Chromium-checked on the merged #634 baseline; PR #635 is now merged.
User acceptance remains pending. [UI-3 validation](docs/UI3_UNIFIED_CONSTRUCTION_HISTORY_VALIDATION.md) records exact evidence and limits.

`App` owns one `SharedHistoryRegion` below both mounted workspace shells. It reuses the
existing compact BOX History presentation; Drawing's separate explanatory row is removed.
BOX retains its existing derived workflow groups, IDs, labels, pressed/active rules and
`navigateToWorkflowHistoryItem` handler in `App`. The shell receives presentation children,
keeps one native horizontal track and remembers its scroll position per presentation.
Drawing exposes only an accurate persistent-operations-unavailable message, without entries.

`ConstructionOperationPresentation<OperationRef>` reserves opaque reference, module/type,
label/icon, selection, status and current-settings navigation fields. It is a UI input type,
with no production instances, operation registry, ID conversion or persistence schema.
C/C.2/D/E and UI-4 remain deferred; global Undo/Redo and permanent history remain distinct.
CAD models, algorithms, manufacturing, local history owners and A–G statuses are unchanged.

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


## 1. Purpose and authority

This document describes the **current** product and architectural truth. Accepted `main`
code establishes what is implemented; explicitly locked product requirements establish
how the product must behave. If they differ, the difference is a gap—not permission to
redefine the requirement. Browser verification is the acceptance authority for pointer
sequences and visible interaction; tests are supporting regression evidence.
`PROJECT_HISTORY.md` preserves evolution, `CHANGELOG.md` is a concise completed-change
record, and `Architecture.md` is a construction-pipeline orientation map.
Repository changes are governed by [REGLER_FOR_CHATT_MED_CHATGPT.md](REGLER_FOR_CHATT_MED_CHATGPT.md):
ChatGPT Chat is permanently read-only, and Codex is the sole authorized change executor,
subject to Mikael Glimvert's explicit task- or scope-specific approval and separate merge
approval.

Status terms used here include **LOCKED PRODUCT REQUIREMENT**, **IMPLEMENTED AND
VERIFIED**, **IMPLEMENTED BUT NOT YET VERIFIED**, **KNOWN GAP**, **LOCKED ARCHITECTURE DECISION**, **IMPLEMENTATION PENDING**,
and **PLANNED FUTURE FEATURE**. Requirements and implementation
status are independent. Historical proposals and diagnostics under `docs/` are not
current authority. [Product Architecture Vision](docs/PRODUCT_ARCHITECTURE_VISION.md)
is explicitly designated as the detailed approved future-requirements document for
the connected product; it does not describe implemented capabilities.
[Global Workspace UI Specification](docs/GLOBAL_WORKSPACE_UI_SPECIFICATION.md) owns the
approved seven-region layout and interactions; UI-1 is implemented and browser-checked
(2026-11-10), pending user review/acceptance. UI-2 is implemented and browser-checked
(2026-11-11), pending user review/acceptance. UI-3 is implemented/browser-checked
(2026-11-13), pending user acceptance. The Sketch navigation slice of UI-4 is implemented and automatically tested. BOX operation definitions and dependency diagnostics remain planned.

## 2. Product organization

SVG Box Designer is a React/TypeScript/Vite application with SVG-based presentation. It has three named application areas:

1. **2D Drawing — Implemented and actively developed.**
2. **Puzzle — Planned; the disabled selector is not an implementation.**
3. **Box / Construction — Implemented.** Manufacturing is part of this area rather than a fourth workspace.

The accepted Box / Construction compatibility baseline is v1.2 (`package.json` version `1.2.0`). Later Drawing work does not rename that release.

### 2.1 Approved future product direction

**APPROVED TARGET — NOT IMPLEMENTED (2026-11-03; workflow refined 2026-11-17).** The application is
evolving toward **3D Modeling → Unfold → 2D Drawing → BOX / Construction**, with Puzzle
retained as a parallel optional Drawing destination. Drawing remains an independent starting point; projects
need not use every module, and switching modules must preserve existing work. Simple
3D Modeling is limited to extrusion-based geometry, separate from the earlier planned
static Construction preview. Its kernel and detailed technical design remain open.

**Navigation decision revised 2026-11-20.** PR 7 implemented the November 9 edit-only policy, and the user verified Drawing Line Undo/Redo. Each successful user switch between Drawing and BOX now consumes one of the same 30 reversible transitions as an accepted project edit. A new switch or edit after Undo discards the abandoned Redo branch. Active-tab clicks, unavailable modules, automatic activation, selection and inspection preserve it. Every accepted edit includes its automatic consequences and restores exact geometry and identities. The future construction panel reveals the referenced object's current settings.

A separate permanent parametric construction history owns meaningful operation
definitions, current editable parameters, stable operation/object identities and
dependencies. A Sketch owns one top-level operation; repeated edits to its member Lines,
Dimensions or Constraints update that Sketch definition while each accepted edit adds
one Undo transaction. Operations persist with the native editable
project, beyond Undo eviction and without an arbitrary journal quota. They are neither
an event journal nor an audit/snapshot log. The prior bounded-journal proposal is
superseded as construction history; a descriptive event journal is optional/unapproved.

Approved Option A keeps a valid source edit, updates compatible branches and preserves
failed/blocked operation definitions, parameters, refs and unaffected authored work for
repair/removal. Suppress/delete detect dependent consequences and are Undoable. Exact
snapshots restore geometry, operation state, results and diagnostics together without
replay. Stale/failed/unvalidated artifacts cannot silently become valid laser/export
output; independent export requires explicit validated scope. Detailed algorithms and
UI remain design work. The
[Stage B technical proposal](docs/GLOBAL_PROJECT_HISTORY_ARCHITECTURE_ANALYSIS.md) is still
under review; these decisions do not approve the complete architecture. Its former
source/stale transaction plus second regeneration transaction is superseded. The current
recommendation reserves one pending action, stages automatic results and seals the same
tape position once. Pending Undo suspends; unfinished Redo resumes captured inputs;
completed Redo restores the exact final frame. In this possible initial serialized baseline,
further edits wait visibly; navigation remains available, Save waits/cancels and pending
Export blocks. Stage E must refine dependency-aware scheduling for responsive unrelated
authoring; the single-slot model may need significant evolution and C/D must preserve
compatibility (Stage B §11). Global authoring lockout is not a permanent approved requirement;
lifecycle/attempt guards must reject obsolete results. No implementation is included here.

The shared top bar groups module navigation, project commands and Undo/Redo; the command
order remains **Open, Save, Export, Clear, Undo, Redo**. The approved
[workspace UI specification](docs/GLOBAL_WORKSPACE_UI_SPECIFICATION.md#3-seven-approved-ui-regions)
supersedes the earlier top-bar Fit placement: Fit stays only beside canvas zoom controls.
Module tools belong on the left, Apply/Finish Group become relevant contextual canvas
controls, and permanent construction history belongs at the bottom. These are future
placement requirements, not implemented changes or new transaction boundaries.
Open distinguishes Open Project from Import SVG. Current SVG import targets BOX.
Planned BOX import creates a Drawing Sketch. Native Save/Open
must restore the complete editable project and its source relationships. Export remains
output-oriented. Clear offers Save and Clear / Clear Without Saving / Cancel and
permanently resets the whole project, all module states and Undo/Redo; it is not Undoable.
Save must succeed before Save and Clear; failed/cancelled saves preserve work. Clearing
itself never deletes or overwrites saved files. Open starts a fresh history baseline from
the loaded editable project, without old snapshots; stale async work cannot cross either
session boundary. These operations, global history, dependencies, 3D and Puzzle integration
remain future work.
The [vision](docs/PRODUCT_ARCHITECTURE_VISION.md) owns full requirements and unresolved
choices; the [Roadmap](ROADMAP.md#4-connected-product-development) owns proposed staging.
Accepted Circle/Arc Stages 0–6 remain closed and unchanged. Recommended sequencing,
awaiting review: B contracts → C shared ownership/global Undo → distinct C.2 persistent
construction-operation foundation → D complete native persistence → E dependency,
regeneration, warning/error, repair and downstream management. C.2 is a proposed substage;
all existing A–G statuses remain unchanged and no implementation is authorized here.
C must reserve single-action admit/finalize/suspend/resume/abandon and lifecycle contracts
without implementing E's evaluator, scheduler, verified feature mapping or repair engine.

### 2.2 UI-1 shared workspace shell (implemented 2026-11-10)

`WorkspaceTopBar` owns one module registry/navigation region, one project-command region
and one top-bar history placement. `WorkspaceShell` supplies the existing left tools,
canvas and bottom History layout without moving document/history ownership. Drawing's
Dimension and Constraints launchers join its left tools; the contextual Constraints
panel is unchanged. Construction tools, Fit, Apply and Finish Group retain their handlers.

UI-1 scoped Import, Export and Clear to BOX. PR 7 keeps SVG Import and Export in BOX,
makes Clear project-wide, and connects the shared Undo/Redo controls to the global timeline.
Native Open and Save remain disabled.
Existing bottom History content/navigation is unchanged. Desktop checks at 1920×1080,
1366×768 and 1024×768 preserve bounded workspace layout without document scrolling.
See [UI-1 validation](docs/UI1_SHARED_WORKSPACE_SHELL_VALIDATION.md) for evidence and limits.
UI-1 remains pending user review/acceptance, not a new CAD acceptance or release.

### 2.3 UI-2 contextual canvas controls (implemented 2026-11-11)

Fit is available once per canvas beside zoom; the redundant BOX top-bar Fit is removed.
Drawing's fixed-view reset and BOX's existing bounds-based Fit handler/state are unchanged.
The top bar retains module navigation, scoped project commands and the shared Undo/Redo controls.

Apply/Finish use a sticky action row in the existing BOX tool overlay. PM retains its
separate Apply and Finish PM handlers/validation. TB/W/S expose geometry Apply and expose
Finish TB/W/S only while their matching group is active. Manufacturing exposes Apply
only. Select and placeholder tools expose neither. Geometry Apply retains its original
project-lock/input predicate and validation; disabled states do not imply new acceptance
rules. After finishing a group, Manufacturing still offers geometry Apply without starting
another group. Tool exit hides controls without accepting/canceling drafts; module switches
preserve unfinished workflows through the existing mounted shell and inactive input isolation.

No command handlers, geometry/solver/manufacturing algorithms, models, history ownership,
Undo transaction boundaries or persistence schemas changed. Opening/closing/scrolling the
action row adds no state or Undo entries. [UI-2 validation](docs/UI2_CONTEXTUAL_CANVAS_CONTROLS_VALIDATION.md)
records Chromium acceptance and regression results. Pending user review/acceptance;
UI-3/UI-4 and all A–G stage statuses remain unchanged.

## 3. Document models and shared boundary

Construction uses `SvgDocumentModel`, which preserves SVG root information, source edges, panels, contours, containment, dimensions, and diagnostics. Panel Manager adds panel identity/thickness authority needed by construction.

Drawing uses a separate versioned `DrawingDocumentV2`. It contains ordered sketches, stable points and entities, dimensions, and geometric constraints. The application subscribes to one project owner through `useSyncExternalStore`. Both adapters publish accepted Drawing and BOX data with the global cursor. Restoration reuses the stored SVG, generated operations, authority metadata and manufacturing settings. Permanent Sketch definitions are included in those project frames. Native persistence remains future work. [Global execution history](docs/GLOBAL_HISTORY_CUTOVER.md).

UI-1 keeps the workspace shells mounted across navigation. The toolbar and keyboard traverse the same application-level history from either workspace. The mounted Drawing and BOX workspaces delegate every accepted edit to their adapters. PR 8 records ordinary switches in that timeline.

A versioned native project format, persisted operation definitions and cross-workspace references remain planned. Native Open is intended to start a fresh execution history. Decisions about serializing the active module, selection and viewport remain open.

## 4. 2D Drawing architecture

### 4.1 Scope and topology

The current workspace implements Select, Profile, Line, Circle, Arc, Dimension, a floating Constraints tool, Direct Manipulation, snapping/inference, solver-backed constraints, and bounded Drawing Undo/Redo. Profile and standalone Line are browser-verified and accepted as separate authoring workflows: Profile authors continuing/chained connected straight segments, while Line accepts P1 and P2, creates exactly one straight segment, and completes without chaining from P2. Normal Line activation returns to Select after completion; persistent Line activation remains active but resets completely so the next click defines a fresh independent P1.

Both workflows reuse the neutral straight-segment foundation rather than duplicating snapping, inference, constraints, topology, presentation, or mutation behavior. Circle Stage 1 is **IMPLEMENTED / MERGED / BROWSER-VERIFIED / ACCEPTED / DOCUMENTED**. Arc Stage 1 user-visible behavior was browser-accepted. Its canonical representation is implemented and Stage 3 is ACCEPTED — user approved 2026-10-09; Stage 4, including 4.2 Coincidence and 4.3 performance, is ACCEPTED after Mikael’s manual browser tests. A persistent Circle references one persistent center `SketchPoint` through `centerPointId` and owns one scalar radius; it remains true Circle geometry rather than persistent tessellation. An Arc references a persistent center and two persistent endpoint SketchPoints, owns scalar radius and CW/CCW orientation, and derives angles, sweep, authoring P3, and support Circle geometry. Circle and Arc participate in persistence, History, selection, hit testing, deletion/topology cleanup, directional box selection, and shared Drawing presentation. Every committed segment remains an ordinary `DrawingLineEntity` with persistent `type: 'line'`; neither Profile nor Line introduces a separate geometry type or authoring-origin metadata. Consequently topology, selection, Direct Manipulation, Constraints, Dimensions, and History operate on the committed geometry without distinguishing which straight-segment authoring workflow created it. Menu visibility does not prove implementation of other prospective geometry tools.

`drawingLineSegmentSupport.ts` owns neutral straight-segment support, while `drawingProfileTool.ts` owns the chained Profile lifecycle and `drawingLineTool.ts` owns the standalone Line lifecycle. Generic document mutation remains in `drawingDocumentMutation.ts`. The delayed commit/double-click boundary in `drawingProfileCommitBoundary.ts` remains Profile-specific. Shared cursor, preview, and inference presentation consume neutral segment interaction state rather than treating Profile as their owner.

`DrawingSketchV2` stores `DrawingSketchPoint` (`SketchPoint`) records separately from `DrawingLineEntity` records. Each Line references `startPointId` and `endPointId`; connected Lines share a SketchPoint identity. Resolved coordinates are derived from those references. Equal coordinates alone do not create topology, and migration of old coordinate-embedded Lines does not invent connectivity.

Every committed segment is its own Line. A Profile continuation begins a **fresh Profile segment interaction** at the committed end SketchPoint. No candidate, acquired snap, direction authority, or other transient inference state is inherited. For equivalent document geometry, topology, pointer input, and viewport, a manually started Profile segment and a chained continuation use the same inference architecture. A persistently activated standalone Line also begins a fresh interaction after every commit, but it does not reuse the preceding endpoint unless the user explicitly snaps the new P1 to existing geometry.

### 4.2 Drawing selection

Directional drag-box selection is browser-verified and accepted for Lines, Circles, and Arcs in Select. A
primary-button drag beginning on empty canvas activates after the existing 4 CSS-pixel
client-space threshold; an existing geometry hit instead continues through ordinary
selection or Direct Manipulation. Left-to-right is Window mode, which requires both
finite Line endpoints to be strictly inside the rectangle. Right-to-left is Crossing
mode, which includes contained, partly contained, crossing, and boundary- or
corner-touching Lines. For Circles, Window requires the entire curve strictly inside;
Crossing qualifies a curve that lies in, intersects, or touches the rectangle, but not
a rectangle wholly inside the empty interior without touching the circumference. For
Arcs, both modes evaluate the finite Arc rather than its full support Circle. Mode
and the visually distinct rectangle presentation switch
continuously when horizontal drag direction crosses the origin.

The existing common selection remains unchanged while dragging and commits on release.
An unmodified box replaces it, including with an empty result; Ctrl toggles qualifying
entities against the ordered selection, preserves selected points, and preserves all
selection when no entity qualifies. The box currently qualifies Lines, Circles, and Arcs—SketchPoints
and endpoints remain available to click selection but are not independently box
selected. Constraints consumes the common `selectedGeometry` using its existing
applicability rules; Dimensions continues to use its separate interaction state.

Pointer travel, direction, and the 4 CSS-pixel threshold use client coordinates, while
rectangle bounds, rendering, and Line qualification use Drawing model coordinates via
the existing SVG CTM conversion. The captured gesture survives leaving the visible SVG
and is cleaned up on Escape, pointer cancellation or lost capture, tool change, and
workspace cleanup. The rectangle follows the raw transformed pointer without
snap/inference. It is transient SVG presentation—not document geometry, topology,
Constraints, Dimensions, export, or Drawing History—and selecting multiple entities adds
neither group Direct Manipulation nor batch deletion.

### 4.3 Dimensions, constraints, and solver

Dimensions is the dedicated dimensional authoring workflow. The model supports driving and reference dimensions over stable point/Line references: aligned, horizontal, and vertical point distances; point-to-Line distance; Line-to-Line distance; and Line-to-Line angle. Ordinary Dimensions also address supported curve semantic points: the Circle’s persistent center, Arc P1/P2 persistent endpoints, and the Arc’s persistent semantic center, with origin as the fixed datum where supported. Circular-size Dimension Stage 1 is accepted: a full Circle creates a diameter (Ø) Dimension and an Arc creates a radius (R) Dimension, selected by geometry type rather than a user R/Ø choice. These persistent Dimensions use the shared solver, value editing, and placement architecture. Reference dimensions annotate but add no equation.

Constraints is a separate floating workflow. It browser-verifiably consumes geometry selected before the panel opens and updates applicability when selection changes while the panel remains active. Implemented operations are Midpoint, Coincidence, Parallelism, Perpendicular, Horizontal, Vertical, and the single Radius / Diameter operation. The latter processes compatible selected curves (Circle → diameter Ø; Arc → radius R), ignores unrelated geometry, skips exact existing circular dimensions, creates only uncovered members of a partial selection, and disables/no-ops when all are covered. Its persistent result is the existing `CIRCULAR_SIZE` Dimension model, not a `RadiusConstraint` or `DiameterConstraint` entity.

Fix, Symmetry, Angle, Length, Distance, Concentricity, and Tangency are not implemented as Constraints. Concentricity and Tangency remain inactive planned choices; the locked persistent Arc-center foundation is now implemented, but these Constraints are separate future work. Existing Dimension functionality for Distance, Length, and Angle does not make same-named Constraint operations implemented; future integration must reuse appropriate common geometric and semantic foundations rather than duplicate them.

SketchPoint coordinates and entity-owned curve parameters participate in canonical solver geometry. Circle mobility is analyzed over center X/Y plus radius; Arc mobility is analyzed over center X/Y, radius, P1 X/Y, and P2 X/Y; two intrinsic radial equations reduce seven continuous variables to five generic geometric DOF. Typed driving dimensions and geometric constraints produce equations, connected-component solving produces resolved geometry, and rank/null-space analysis classifies partial and fully constrained states by actual remaining degrees of freedom. Invalid, degenerate, duplicate, or unsatisfied requests fail closed. Direct Manipulation requests movement through this semantic authority; it does not permanently bypass constraints.

### 4.4 Snap and inference channels

Persistent `SketchPoint`s are first-class positional snap candidates independently of
which geometry references them. Line and Profile can therefore acquire a Circle center,
Circle P1 can reuse any existing persistent point, and Circle P2 can acquire existing
persistent points without manufacturing duplicate topology. Shared points remain one
identity even when several entities reference them.

Circle authoring is two-stage: P1 defines its persistent center and P2 is a
radius-defining authoring position/control, not a persistent radius point. P1 accepts an
existing persistent SketchPoint, Line Midpoint, finite Line body, existing Circle
circumference, applicable shared positional Alignment, or raw/free placement. Existing
points are reused; Midpoint persists `MIDPOINT`; finite-Line placement persists global
`COINCIDENT` / `point-linear-support`; and Circle-circumference placement uses exact
projection onto true Circle geometry and persists global `COINCIDENT` / `point-curve`
(Point-on-Curve). Point-on-Curve is not Tangency. Circle-curve acquisition captures at
5 CSS px and releases at 7 CSS px.

Raw/free P2 determines radius from center to the accepted pointer position and creates
neither a P2 SketchPoint nor a P2 relation. Automatic P2 acquisition is deliberately
limited to existing persistent SketchPoints and is circumference-driven: the
client/screen-space radial error compares the candidate radius with each center-to-point
distance. When acquired, radius becomes that exact distance and the existing point is
related to the new Circle by global `COINCIDENT` / `point-curve` (Point-on-Curve), while
remaining angularly free under current solver semantics. P2 captures/releases at 7/9
CSS px and does not automatically acquire Midpoint, finite Line, Alignment, Point
Reference, Parallel, Perpendicular, Circle circumference, Tangency, or quadrant. Ctrl
bypasses P1 and P2 automatic acquisition; stationary Ctrl changes recompute placement
and presentation immediately.

Arc authoring is three-point: P1 is start, P2 is end, and P3 is the form/radius point.
Between P1 and P2, a thin P1-to-current-P2 reference line and accepted-P1 marker are
transient presentation. During P3, the finite Arc preview and full underlying support
Circle are also transient. None of this support/reference geometry is an entity,
topology, History, or export geometry. Point-on-Arc uses the shared Point-on-Curve
foundation rather than an Arc-specific constraint system.

The current serialized/runtime Arc is `DrawingArcEntity { id, type: 'arc', centerPointId,
radius, startPointId, endPointId, orientation }`. Center and endpoints have persistent
SketchPoint identity. Angles, signed sweep, P3, and resolved support Circle geometry are
derived. Restore accepts valid canonical Arcs; obsolete bulge Arc records and alternate
derived-center references are rejected rather than migrated or rebound (Stage 5.3A).

Line placement deliberately separates:

- **position authority** — the one effective accepted endpoint;
- **direction authority** — an established construction direction such as H/V, angular, Parallel, or Perpendicular;
- **topology authority** — reuse of an existing SketchPoint versus creation of a new one;
- **semantic evidence** — compatible geometric relations true at the accepted placement;
- **presentation** — transient guides/markers derived from accepted inference;
- **persistence** — the minimal durable semantic constraints created with the Line.

**Compatibility comes before priority.** Priority selects among incompatible positional alternatives; it must not discard compatible direction or semantic truth. A hard Endpoint, Midpoint, or finite-Line target can own position while an independently acquired direction remains authoritative, provided final geometry satisfies it.

Endpoint is authoritative for shared topology and exact endpoint position. Endpoint authority does not become a semantic allow-list: a selected direction is truth-checked against that fixed position and may remain accepted. Midpoint and finite-Line acquisition similarly own their appropriate positional result without silently acquiring unrelated authority.

Candidate discovery includes existing endpoints/shared points, Midpoint, finite Line body, X/Y alignment, H/V, angular construction, Parallel, Perpendicular, and normal-to-incident-Line Point References. Screen-space tolerances govern acquisition while candidate membership comes from committed sketch geometry, not only the visible viewport.

During Profile or Line authoring, Ctrl is a raw bypass: it suppresses automatic acquisition, associated guides, and automatic semantics for that live placement. It does not remove committed topology or constraints. In Select, Ctrl instead toggles selection.

### 4.5 Established direction and Point Reference invariant

A Line may establish a direction authority (for example Parallel) and independently acquire a compatible positional Point Reference. Once direction is established, Point Reference support is evaluated against that construction:

- a support with a unique valid forward intersection may define position;
- a parallel/coincident or behind support that cannot uniquely locate a point remains **reference-only evidence** and cannot steal position authority.

This distinction is geometric and general, not a chained-Line exception. It prevents a normal associated with a start-incident Line, coincident with the established construction direction, from masking a later useful support.

**Browser-verified / regression-sensitive invariant:** with Parallel active, natural pointer movement along the construction can acquire the compatible Perpendicular-derived Point Reference at its useful intersection. Sideways or off-Line pointer movement is not required.

Drawing snap acquisition and retention use browser-accepted, family-specific client-space hysteresis. Endpoint and Midpoint capture at 7 CSS px and release at 9 CSS px. Finite Line, alignment, and Point Reference capture at 5 CSS px and release at 7 CSS px. These thresholds tune acquisition and release only; they do not change candidate geometry, priority, topology, persistence, or automatic constraint validation.

Parallel and Perpendicular direction authority likewise captures at 5 CSS px and remains authoritative only while the matching candidate stays within a 7 CSS px lateral client-space corridor. Longitudinal movement along the valid construction direction does not itself release authority, and the client-space measurement keeps the feel consistent across zoom. Leaving the corridor releases the transient authority and its semantic evidence; ordinary acquisition still runs in that frame, so returning within 5 px can reacquire immediately without a cooldown, neutral frame, timer, or re-arm action. Ctrl remains an immediate bypass, H/V arbitration is unchanged, and compatible positional snaps continue to compose with direction authority. This tuned behavior is browser-verified and accepted. Presentation and persistence consume the accepted placement; they do not rerun competing authority selection.

### 4.6 Transient and persistent semantics

Detection, presentation, and persistence are different stages. A transient inference is evidence during authoring; a persistent geometric constraint is durable document meaning. Geometrically equivalent direction demands may be normalized for construction and minimal persistence without erasing their semantic identity prematurely.

Transient inference and persistent constraint presentation use shared semantic layout authorities where available. Midpoint is the regression-sensitive example: its transient and persistent `—□—` use the same placement geometry and differ by state styling. Parallel markers likewise derive from shared layout rules. UI-specific or solver-specific duplicate marker geometry should not be introduced.

### 4.7 Accepted placement and commit ownership

A click first accepts a resolved placement; the transaction that owns that accepted result must also own its commit. Profile retains its delayed, native-double-click-safe commit boundary because it continues a chain: a later same-tool primary click flushes the pending owner before resolving the next placement, and timer identity prevents stale callbacks from committing into a later interaction. Standalone Line commits synchronously when its valid P2 is accepted and needs no separate double-click-finish semantic because that point completes the construction.

The committed document snapshot is made visible to candidate collection in the same event. This preserves rapid Line segments, exposes newly committed topology immediately, and keeps manual and chained starts equivalent. Cancellation may clear a pending transaction; a new click must not silently replace and lose it.

### 4.8 Interaction and History

Left mouse authors/selects, right-drag pans, the wheel zooms, and Esc exits the applicable interaction. Drawing transactions group semantic user actions for Undo/Redo. A completed standalone Line is one transaction containing its accepted geometry, topology, and automatic semantics; persistent Line activation produces one transaction per completed independent Line. UI-only panel state does not create document History. Deleting geometry cleans dependent dimensions/constraints through model operations.

Circle uses the shared constrained Direct Manipulation architecture. Arc own-grip
manipulation was restored by Stage 4 PR #613 (merged and accepted); the following
Arc semantics are implemented and accepted after Mikael’s manual browser tests. A grip defines the semantic subspace of its interaction;
persistent Constraints and driving Dimensions restrict motion within that subspace and
do not redefine the grip. Exact grip invariants are transient semantic equations, not
weighted preferences.

- **Circle center drag** moves the persistent center; in the free case radius is
  unchanged.
- **Circle body/circumference drag** changes radius about an exact fixed-center pivot.
  If a driving diameter fixes radius, body drag has no motion, while center drag may
  still translate when positional degrees of freedom remain.
- **Arc center drag** rigidly translates the persistent center and both endpoint SketchPoints
  by the same delta; free motion preserves radius, sweep, orientation, and form.
  Shared topology and persistent hard equations restrict feasible translation.
- **Arc body/radius drag** provides the accepted radial/form interaction. In the free
  case the persistent center stays exactly stationary, radius changes, and endpoints move
  consistently with the Arc form.
- **Arc endpoint drag** keeps the opposite endpoint as an exact transient fixed pivot.
  Constraints and Dimensions can restrict the dragged endpoint and form but never
  release that pivot; accepted branch continuation provides full feasible travel.

The conceptual solve hierarchy places persistent hard geometric Constraints, driving
Dimensions, and exact transient grip-semantic equations together at Tier 0. Tier 1
expresses pointer/geometric intent inside that feasible semantic manifold. Continuity,
least-change, and other non-semantic tie-breaking are lower priority. Shared SketchPoint
identity is never bypassed, and results write back through the Circle radius or Arc
center/radius/P1/P2/orientation canonical representation.

### 4.9 Normative Drawing Presentation Standard

This section is the global, normative authority for Drawing presentation. Numeric values here describe current accepted behavior; production token names remain current implementation details until a later code generalization. Line is the accepted reference implementation for applicable committed curves, but does not own these meanings.

```text
semantic geometry / semantic relation
  -> semantic presentation classification
  -> global Drawing Presentation Standard
  -> geometry-specific SVG presentation (<line>, <circle>, <path>, or role-specific glyphs)
```

Global policy means shared semantics consume shared roles; it does **not** make curves, Points, Dimensions, Constraints, and support graphics look identical.

#### 4.9.1 Committed Geometry

| Semantic role | Current code value | Color | Width | Fill | Dash | Opacity | Applicability/status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `FREE` | `--drawing-line-free` | `#39ff5a` | `1.8` | none | solid | `1` | Established global state for applicable committed curve geometry. |
| `CONSTRAINED` | `--drawing-line-constrained` | `#00a83e` | `1.8` | none | solid | `1` | Established global state for applicable committed curve geometry. |
| `FULLY_LOCKED` | `--drawing-line-fully-locked` | `#111827` | `1.8` | none | solid | `1` | Established global state for applicable committed curve geometry. |
| Inference target | `--drawing-inference` | `#38bdf8` | `1.8` | none | solid | `1` | Temporary inference-target override; separate semantic token/role from Authoring Preview. |

Strokes are non-scaling where applicable. The current CSS names say “line” because Line is the reference implementation; the semantic states are global and future production generalization must remove conceptual Line ownership without changing these values.

#### 4.9.2 Geometry Constraint State

`FREE`, `CONSTRAINED`, and `FULLY_LOCKED` form the global `GeometryConstraintVisualState`, but each entity type derives that classification from its own authoritative mobility/freedoms:

```text
entity-specific mobility / freedom derivation
  -> global GeometryConstraintVisualState
  -> global committed-geometry presentation
```

A Line derives state from endpoint mobility. A Circle derives state from its persistent center `SketchPoint` and authoritative radius scalar; an Arc derives state from its persistent center, endpoint SketchPoints, radius, and intrinsic radial equations. A fully constrained Circle center cannot make the whole Circle `FULLY_LOCKED` while radius remains free. A Point-on-Curve relation does not constrain the referenced curve merely because its record references that curve.

#### 4.9.3 Selection / Preselection / Direct Manipulation

| Temporary role | Semantic token/current value | Color | Width | Applicability/status |
| --- | --- | --- | --- | --- |
| Selected committed curve | geometry selection / `--drawing-hover` | `#06b6d4` | `2.6` | Established shared behavior for Line, Circle, and Arc. |
| Preselected committed curve | geometry preselection / `--drawing-hover` | `#06b6d4` | `2.6` | Established. |
| Direct Manipulation | geometry dragging / `--drawing-hover` | `#06b6d4` | `2.6` | Established. |
| Dimension-input geometry preselection | dimension preselection / `--drawing-hover` | `#06b6d4` | `2.4` | Established. |

These are temporary paint overrides. They never replace or mutate the underlying constraint visual state.

#### 4.9.4 Authoring Preview

| Role | Semantic token/current value | Color | Width | Fill | Dash | Applicability/status |
| --- | --- | --- | --- | --- | --- | --- |
| Ordinary Authoring Preview | currently painted with `--drawing-inference`; future dedicated preview role | `#38bdf8` | `1.25` | none | `5 4` | Established for Line, Profile segment, and Circle previews; non-scaling stroke where applicable. |
| Line/Profile angular-authority modifier | preview modifier | `#38bdf8` | `1.7` | none | solid | Established exception for genuine Line-direction semantic state. |

Authoring Preview and Inference are separate semantic roles even though both currently use `#38bdf8`; implementations must not couple their future values. Arc, Rectangle, Ellipse, Spline, and other applicable geometry default to ordinary Authoring Preview unless an explicit, documented tool semantic requires a modifier. The Circle P1–P2/radius preview is browser-observed, visible, and updates live. There is no dedicated mandatory Circle radius helper line in current code; any straight line seen during authoring belongs to the actual inference/reference role that produces it. Arc's authoring reference line and support Circle use the established helper/support presentation category and remain transient.

#### 4.9.5 Inference

Inference is its own transient category with semantic color `#38bdf8`. Alignment, Point Reference, Midpoint, Parallel, Perpendicular, and inference-target geometry may share that color while retaining role-specific glyphs, widths, dash, opacity, and support geometry. Shared color does not flatten distinct semantic feedback.

#### 4.9.6 Helper / Reference / Support Geometry

There is no generic “helper line” role. Presentation must retain the following semantic ownership:

| Role | Current color | Width | Dash | Opacity/fill | Status |
| --- | --- | --- | --- | --- | --- |
| Alignment inference guide | `#38bdf8` | `1.25` | `5 4` | default / none | Established. |
| Point Reference guide | `#38bdf8` | `1` | `5 5` | `0.8` / none | Established. |
| Transient Perpendicular relation support | 55% inference cyan mixed with transparent | `1` | `3 3` | mixed/faded / none | Established. |
| Persistent Perpendicular relation support | `#94a3b8` | `1` | `3 3` | default / none | Established. |
| Dimension witness/extension | Dimension `currentColor` | `0.65` | solid | `0.72` / none | Established Dimension-owned geometry. |
| Construction/reference geometry | unresolved | unresolved | unresolved | unresolved | Future category only if it becomes a real product concept. |

Support graphics are presentation only unless their owning semantic model explicitly says otherwise; they do not silently become selectable/exported Drawing entities, topology, solver authority, or History state.

#### 4.9.7 Constraints

Constraints remains a separate tool/presentation system. Implemented geometric Constraints are **Midpoint, Coincidence, Parallelism, Perpendicular, Horizontal, and Vertical**; its implemented **Radius / Diameter** operation deliberately creates existing circular-size Dimensions rather than a geometric-constraint entity. Tangency, Concentricity, Fix, Symmetry, Distance Constraint, Length Constraint, and Angle Constraint are not implemented.

| State | Semantic token/current value | Color | Applicability/status |
| --- | --- | --- | --- |
| Persistent Constraint base | `--drawing-geometric-constraint` | `#2563eb` | Established; relation-specific glyphs and support presentation remain distinct. |
| Constraint hover | current `--drawing-hover`; semantically Constraint hover | `#06b6d4` | Established current behavior; separate role despite numeric sharing. |
| Constraint selected | current `--drawing-dimension-active`; semantically Constraint selected | `#137a3e` | Established current behavior; separate role despite numeric sharing. |

Midpoint, Parallel, and Perpendicular demonstrate the rule that transient and persistent forms may share semantic relation/layout derivation while paint/state differs. Persistent Midpoint currently uses width `1`; transient Midpoint uses `1.4`.

#### 4.9.8 Dimensions

Dimensions are not Constraints and retain a separate presentation category.

| Role | Current token/color | Width/other value | Status |
| --- | --- | --- | --- |
| Dimension normal | `--drawing-dimension`, `#2db65b` | — | Established. |
| Dimension hover | `--drawing-dimension-hover`, `#2fb85f` | — | Established. |
| Dimension active | `--drawing-dimension-active`, `#137a3e` | — | Established. |
| Dimension line | `currentColor` | `0.75` | Established. |
| Witness/extension | `currentColor` | `0.65`, opacity `0.72`, solid | Established. |
| Text | `currentColor` with `#f8fafc` halo | `10` screen px; halo `2` px | Established. |
| Arrows | state-colored current triangular marker system | existing `7 × 7` marker geometry | Established. |
| Preview Dimension | owning Dimension paint | opacity `0.7` | Established. |

Distance, Length, Angle, Circle diameter (Ø), and Arc radius (R) exist as Dimensions.
The Constraints-panel Radius / Diameter operation reuses the latter model; no separate Radius/Diameter geometric-constraint type exists.

#### 4.9.9 Points

Points participate in shared semantic interaction where appropriate but retain point-specific glyphs rather than being forced into curve strokes. An entity-defining persistent point is a derived presentation role, not persisted presentation state or entity-owned fake geometry: Circle centers are visibly presented this way in normal Drawing state. Selection and preselection override that normal role. Preserve distinct presentation for the invisible `SketchPoint` hit target, selected and preselected point glyphs, Endpoint snap, Midpoint relation, Dimension point preselection and selected point, Coincidence point glyph, and reference points.

#### 4.9.10 Interaction Overlays

| Overlay | Stroke | Width | Fill | Dash | Status |
| --- | --- | --- | --- | --- | --- |
| Directional box selection — Window | `#0e7490` | `1.25` | `rgb(14 116 144 / 10%)` | solid | Browser-accepted. |
| Directional box selection — Crossing | `#16803d` | `1.25` | `rgb(22 163 74 / 9%)` | `6 4` | Browser-accepted. |

#### 4.9.11 Presentation Precedence

1. Entity-specific freedom analysis establishes the persistent underlying `GeometryConstraintVisualState`.
2. Normal committed paint represents that state.
3. Applicable transient context can override paint without changing semantic state: inference target, Dimension-input preselection, geometry preselection, selection, and Direct Manipulation.
4. Points, Constraints, Dimensions, previews, inference glyphs, supports, and interaction overlays remain within their own systems rather than inheriting curve paint.

Current curve override behavior is implemented by CSS class rules and source order: the later dimension-preselection and geometry selection/preselection/dragging rules override normal and inference-target curve rules. That observable current behavior is preserved, but the ordering mechanism itself has not been approved as permanent product semantics. Future production generalization must encode/test explicit precedence rather than silently canonize accidental CSS ordering.

#### 4.9.12 OPEN / FUTURE PRESENTATION DECISIONS

Every item below is normative tracking: the triggered implementation must resolve and document the question rather than silently invent behavior.

| Question | Why unresolved | Current behavior | Decision trigger / mandatory action |
| --- | --- | --- | --- |
| How should future construction/reference entities look? | Construction/reference geometry is not yet a real defined product concept. | No global category exists. | When the entity concept is designed, define ownership and presentation explicitly; do not invent per-tool paint. |
| Should Radius / Diameter invoked through Constraints gain distinct presentation? | The operation currently creates the existing Circle Ø / Arc R `CIRCULAR_SIZE` Dimension; no separate geometric-constraint entity or glyph exists. | Established Dimension presentation is reused. | Keep the systems conceptually distinct; define separate presentation only if a future semantic model requires it. |
| Should persistent and transient Midpoint intentionally retain widths `1` and `1.4`? | Current difference has not been explicitly normalized or approved as permanent. | Persistent `1`; transient `1.4`. | Preserve until a focused presentation decision; that work must explicitly resolve and document it. |
| Are Alignment dash `5 4` and Point Reference dash `5 5` intentionally distinct? | Both are accepted current behavior but permanent differentiation has not been decided. | They remain distinct. | Preserve until explicitly revisited; any convergence must be a documented decision. |
| Should Constraint hover permanently equal geometry hover numerically? | Both are `#06b6d4`, but roles are semantically independent. | Values match. | Maintain separate roles/tokens when production tokens are generalized; any future coupling or divergence requires an explicit decision. |
| Should Constraint selected permanently equal Dimension active numerically? | Both are `#137a3e`, but roles are semantically independent. | Values match. | Maintain separate roles/tokens when production tokens are generalized; any future coupling or divergence requires an explicit decision. |
| May a future special authoring tool deviate from ordinary Authoring Preview? | No such tool-specific semantic has been established. | Applicable current tools use the global preview, except the explicit Line/Profile angular-authority modifier. | Default to the global standard; before deviation, identify a genuine semantic reason and document the modifier. |

### 4.10 Circle checkpoint and locked Arc architecture

The accepted Circle entity stores `centerPointId` plus radius. Its center is a persistent,
globally usable `SketchPoint`; its radius authoring control is not a persistent point.
Shared topology and point-point Coincidence remain the accepted Circle behavior.

#### Current Arc implementation

**IMPLEMENTED STAGE 3 STATE.** Runtime and new persistence use `DrawingArcEntity {
centerPointId, radius, startPointId, endPointId, orientation }`. Center and endpoints are
persistent semantic `SketchPoint`s; angles and signed sweep are derived. Obsolete
bulge records are no longer supported restore input after accepted Stage 5.3A.
Center selection, inference, topology, Dimensions, and
Coincidence use the persistent center identity. Arc own-grip manipulation was restored by Stage 4 PR #613 (merged and accepted)
on this representation; no legacy runtime path was reintroduced.

#### Locked target Circle/Arc architecture

**LOCKED ARCHITECTURE DECISION — IMPLEMENTED IN STAGE 3.** Circle and Arc
must share a common semantic and mathematical **Circular Support** concept:

```text
Circular Support
├── semantic Center
├── Radius
└── resolved support Circle
```

Circle uses that foundation directly. A finite directed Arc adds its two endpoints and
orientation. The conceptual target record is:

```text
Arc
├── centerPointId
├── radius
├── startPointId
├── endPointId
└── orientation: CW | CCW
```

This locks the semantic/mathematical architecture, not a particular TypeScript interface,
class name, capability, or resolver. Circle and Arc must not contain separate internal
mini-CAD models for the same support-circle geometry.

The Arc center is a persistent, first-class semantic `SketchPoint`, analogous to Circle
center. It must retain stable identity for selection, hit testing, snap,
inference/alignment, Dimensions, Constraints, Coincidence, Direct Manipulation, topology,
solver dependencies, History, Undo/Redo, persistence/restore, and deletion/cleanup. A
center click selects the center reference, never merely the Arc entity.

P1/P2 remain persistent semantic `SketchPoint`s referenced by `startPointId` and
`endPointId`; they may be shared with other geometry and participate in Coincidence,
Dimensions, Constraints, manipulation, History, and persistence. They are not replaced
by derived angular coordinates. Authoring remains P1 start → P2 end → P3 form/curvature.
For geometrically valid input, P1/P2/P3 determine center, radius, and orientation. Commit
uses center/radius/P1/P2/orientation. P3 is normally authoring input, not defining stored
Arc state; if an already-persistent P3 receives a separate Point-on-Arc/Coincidence
relation, that relation may persist without making P3 defining storage.

`orientation` is the sole persistent branch information. For `P1 != P2` in the domain
`0 < |sweep| < 2π`, it uniquely selects the finite directed Arc from P1 to P2. Therefore
signed/absolute sweep, minor/semicircle/major classification, start/end angles, SVG
large-arc and sweep flags, and Arc length are derived. Neither `major: boolean` nor an
authoritative `signedSweep` may compete with center/radius/endpoints/orientation. Crossing
π retains orientation and continuously changes only the derived minor → semicircle →
major classification. At exactly π, CW and CCW distinguish the two directed semicircles.
Exact `P1 = P2` is invalid and an exact full Circle remains Circle; near-full Arcs are
valid and must not be collapsed by a shortest-Arc rule.

The current restore boundary validates canonical Arc state through the finite-Arc
resolver. Stage 5.3A removed obsolete endpoint-plus-bulge conversion and derived-center
reference normalization; obsolete Arc records/references are rejected, not rebound to a
new center. `migrateDrawingDocument` still initializes, validates and normalizes Drawing
documents and supports independent Line migration. Generic authoring-point discovery,
semantic selection, Line endpoint adapters, origin datums, Midpoint, point-on-Line/Curve,
and derived annotation/projection geometry remain supported. Historical Stage 3 migration
is recorded in `PROJECT_HISTORY.md`; it is not current runtime architecture.

#### Implementation process authority

The locked architecture and its implementation status are independent: architecture is
**LOCKED**. Stages 0–3 are **ACCEPTED**; Stage 3 was user approved 2026-10-09.
Stage 4 is **ACCEPTED**. Stage 5 is **ACCEPTED / COMPLETE**: 5.1,
5.2, 5.3A, audit-only 5.3B, and 5.4 are **ACCEPTED**. Stage 6 is **ACCEPTED** following
regression maintenance and user-confirmed browser testing; the Circular Support
migration is closed, without declaring the entire application feature-complete.
Canonical Arc representation remains implemented; obsolete Arc compatibility was removed
in accepted Stage 5.3A. The authoritative Stage 0–6 scope, status metadata, and migration
policies are maintained in
[ROADMAP.md](ROADMAP.md#circlearc-implementation-stages-and-status). Repository state and
these authority documents—not previous Codex conversations—must give each separate
implementation thread its verified baseline, completed stage, known temporary
regressions, acceptance evidence, and next stage.

Stages 3 (canonical representation/solver cutover) and 4 (Direct Manipulation) may be
merged separately. A Stage 3 limitation explicitly deferred to Stage 4 may therefore be
temporarily documented, but old endpoint-plus-bulge runtime authority must not be kept or
reintroduced merely to conceal it. The next stage must implement the deferred behavior
on the target architecture. All stages use clean-as-you-go replacement and caller
migration; temporary adapters require an explicit exit condition and deletion stage.

#### Solver model and defining equations

Target Arc solver coordinates are `Cx`, `Cy`, `R`, `P1x`, `P1y`, `P2x`, and `P2y`.
Seven continuous coordinates do **not** mean seven geometric DOF:

```text
|P1 - C| = R
|P2 - C| = R

7 continuous coordinates - 2 independent defining equations = 5 geometric DOF
```

Orientation is discrete branch state, not a continuous DOF. The radial relations are
intrinsic **entity-defining equations**, not user-created Constraints. Future solver work
must include them in component analysis, rank/DOF, projection, and candidate verification,
while keeping them out of the UI's user Constraint list. Entity-defining equations and
user Constraints/Driving Dimensions are distinct authorities.

#### Locked Direct Manipulation and continuation

In the unconstrained/free case:

- **Body/radius drag:** `C' = C`, `P1' = C + (R'/R)(P1-C)`, and
  `P2' = C + (R'/R)(P2-C)`. Start/end directions, sweep, and orientation remain; this is
  radius change, not translation.
- **Center drag:** add the same delta to C, P1, and P2 while retaining R, orientation,
  and finite extent: rigid translation.
- **P1 drag:** P2 is the exact stationary pivot; **P2 drag:** P1 is the exact stationary
  pivot. Pointer intent yields only where persistent Constraints and Driving Dimensions
  require it.

Endpoint solutions use this priority:

1. **Tier 0 — exact feasibility:** defining radial equations, persistent Constraints,
   Driving Dimensions, valid Arc domain, persistent orientation, exact opposite-endpoint
   pivot, and shared `SketchPoint` identity.
2. **Tier 1 — pointer intent:** minimize endpoint-to-pointer distance; pointer is not hard
   when constraints make it infeasible.
3. **Tier 2 — whole-directed-Arc continuation:** among pointer-equivalent solutions,
   minimize geometric change to the existing directed Arc.
4. **Tier 3 — canonical least-change:** a final geometrically neutral tie-break only.

Tier 2 is representation-independent. For migration/regression parity, the current
metric's directed curve sample displacement, center displacement, normalized/log radius
change, seven samples, and initial weighting should first be retained; exactly seven
samples is not a permanent architecture rule.

Endpoint manipulation is drag-start-absolute: mouse-down geometry plus total pointer
delta is normative. The previous accepted preview may be a numerical seed but not a new
geometric authority. Identical final pointer positions must therefore be event-rate
independent, reversible, and deterministic.

With fixed R and the opposite endpoint fixed, feasibility requires
`|Pdragged-Ppivot| <= 2R`. Inside the domain, the endpoint reaches the pointer when other
Constraints permit; candidate center roots preserve orientation and are chosen by
whole-Arc continuation. Outside it, the endpoint projects to chord length `2R`, creating
a semicircle whose center is the chord midpoint. The pivot and orientation remain.

#### Shared future architecture requirements

Semantic-point selection/reference architecture must support both persistent
`SketchPoint` identity and future derived/dependent semantic-point identity. The current
Arc center is always a persistent SketchPoint; removed Arc-specific `derivedPoint` types
are not a generic dependent-point API. Future Ellipse centers/foci, dependent points,
fillet centers, and other curve points must not be forced into an assumption that every
semantic point has a `pointId`.

Concentricity and Tangency remain **PLANNED / NOT IMPLEMENTED**. Common Circular Support
must make Circle↔Circle, Circle↔Arc, and Arc↔Arc Concentricity the same center relation.
Circle and Arc share support-circle Tangency mathematics, while Arc additionally requires
finite-domain validation: the contact must lie on its actual directed extent. These are
future architecture tests, not work completed by this decision.

## 5. Box / Construction architecture

### 5.1 Import and authoring

BOX starts empty. Supported straight SVG geometry becomes native Drawing Lines and SketchPoints, and the same closed-Line projection supplies Panel Manager. Panel Manager supplies thickness before construction tools are applied.

Implemented workflows are:

- **TB (Top/Bottom):** paired edge roles and generated finger-joint profiles, accepted for current needs;
- **W (Wall):** W-A/W-B authoring with per-panel TB role guidance and TB-equivalent physical generation; broader capability remains in the Roadmap;
- **S (Slot):** paired roles, slot/tab geometry, offsets, and panel-thickness-derived depth/length behavior; broader capability remains in the Roadmap.

**J = Joint** and **P = Pattern** are not implemented. Angle-aware assembly variants and a static 3D preview are also not current implemented product capabilities. The separately approved future 3D Modeling module does not change this current status.

### 5.2 Generated geometry, composition, and panel authority

Connection/workflow state is semantic authoring authority. Generators emit typed `GeneratedGeometryItem` output and metadata; they do not directly own the final panel contour.

`panelComposer` is the panel-composition authority. Production uses **mixed** authority: contributors from multiple tools may compose one panel, while same-edge replacement conflicts fail closed. Source-edge relationships remain stable—particularly S-B references to original/imported edges—rather than being silently rebound to a generated boundary.

Post-composition reconciliation maps generated-profile semantics to composed boundaries and preserves physical/nonphysical projection lineage. `FinalGeometry` is the downstream contract consumed by preview, manufacturing, and export; downstream code must not reconstruct generator intent from UI labels.

`VITE_PANEL_COMPOSITION_AUTHORITY_MODE` can select `mixed`, `single-tool`, or `legacy`. `mixed` is normal production policy. The others are rollback/diagnostic compatibility paths, not preferred architecture. Applied snapshots restore their stored resolved authority and are not silently recomposed.

### 5.3 Manufacturing and export

Manufacturing transforms operate after Final Geometry. Slot/tap clearance is applied to the appropriate generated physical roles before kerf compensation; contour classification controls inside/outside offset direction. Preview and clean SVG export consume the compensated final contours. Export before Apply remains a source/label reference export rather than pretending unresolved authoring state is manufacturing output.

## 6. Puzzle

Puzzle has a reserved, disabled workspace selector only. It has no current document, tools, solver, or export pipeline and must be described as planned.

Its approved future role is parallel to BOX: Drawing figures/contours may feed Puzzle
directly without passing through Construction. Existing Puzzle roadmap commitments
remain planned; algorithms, joint types, manufacturing settings and UI require design.

## 7. Cross-cutting invariants

- Stable IDs and explicit semantic references outrank coordinate coincidence or UI labels.
- Exactly one layer owns each decision: resolver for accepted Drawing placement, solver for constrained coordinates, panel composer for panel composition, and FinalGeometry for downstream physical geometry.
- Compatibility is evaluated before positional priority discards information.
- Transient evidence is not persistent intent; persistence occurs only at an accepted transaction boundary.
- Restores and migrations fail closed rather than silently reinterpret stored geometry.
- Browser-observed interactive behavior overrides a contradictory synthetic test claim until reconciled.

## 8. Current limitations and documentation boundaries

- Cross-Sketch references, 3D Modeling, Unfold, selective Sketch-group export, Puzzle, native Save/Open and cross-module transfer/dependencies remain future work.
- PR #643 merged global execution history and #644 added user-verified reversible workspace navigation. The previously deferred Arc empty/blind Undo case remains open.
- Drawing supports accepted Profile, standalone Line, Circle Stage 1, and Arc Stage 1 workflows; it does not yet provide the full prospective CAD tool catalog.
- The Constraints panel intentionally displays disabled future choices alongside implemented ones.
- Box v1.2 remains the locked release baseline; post-v1.2 Drawing features are implemented without a new declared product release.
- Detailed reports under `docs/` include historical hypotheses and diagnostic evidence. Consult `docs/README.md` before treating one as a current specification.

## Implemented Stage 3 Arc runtime

The canonical Arc is now `DrawingArcEntity { centerPointId, radius, startPointId, endPointId, orientation }`. All three referenced points are persistent `SketchPoint`s. Circle and Arc resolve Circular Support from a persistent center plus the common circular-radius scalar. Arc direction is persistent `CW | CCW`; sweep, major/minor classification, angles, and SVG flags are derived. Two entity-owned radial equations couple center, endpoints, and radius and produce five geometric DOF from seven continuous variables. Accepted Stage 5.3A removed legacy bulge migration and alternate derived-center references; restore now validates canonical Arc records and rejects obsolete ones. Arc own-grip center, body/radius, and endpoint manipulation was restored by Stage 4 PR #613 (merged and accepted); ordinary shared-point and solver propagation through the persistent Arc center remains part of Stage 3.

### Historical Stage 3 acceptance evidence and limitations (2026-10-09)

Mikael approved Stage 3 on accepted main `efc436cca13e4c74717510742d3d97bdfff556fb`.
The supplied Stage 3.6 results and browser observations are recorded in
[ROADMAP.md](ROADMAP.md#circlearc-implementation-stages-and-status). IMPLEMENTED means
merged implementation; ACCEPTED additionally requires stage-specific acceptance evidence.
The user's reported endpoint-pivot drag and the disabled own-grip factories on this
baseline differ; Stage 4 must identify and verify the exact interaction path rather than
infer that endpoint grips are already enabled. Ordinary shared-point/solver propagation
must remain distinct from Arc own-grip interaction.

R1–R3 remain open: absolute tolerance at very small radii (R1), retain-last-valid
behavior at an invalid final drag position (R2), and differing model/Circle size
thresholds (R3), as subsequently recorded in the Roadmap's Stage 4 evidence. No
closure is claimed. R5 (actual Drawing Save/Reload) is NOT IMPLEMENTED and outside
Stage 3. Serialization and restore migration do not establish a Drawing Save/Reload UI.
Stage 4's explicit browser acceptance must cover body radius drag, center translation,
endpoint pivot, constraints/topology, preview/commit, Escape/cancel, Undo/Redo, pointer
priority, zoom and coordinate offsets, plus Circle/Line regression. The locked exact
feasibility, continuation, and drag-start-absolute contracts above remain authoritative.

HIGH reasoning effort is recommended for solver, topology, Constraints, and Direct
Manipulation work. ChatGPT remains the read-only architecture reviewer; Codex may create
a scoped PR after explicit authorization. Only Mikael decides merge, by separate approval.

### Stage 4.2 Coincidence drag follow-up (ACCEPTED)

Transient geometric intent may couple several otherwise independent hard-equation
components. The shared solver must collect all components addressed by the seed and
additional intent variables before assembling variables, equations, and verification.
A Line has no intrinsic equation joining its endpoints; using only its start component
can omit Coincidence at its other end. This changes neither persistent topology nor
point-point / point-curve semantics. Arc grip behavior and driving Radius authority
remain unchanged. See [4.2 evidence](docs/DRAWING_COINCIDENCE_DRAG_4_2.md). The known
tangential Arc body drag empty Undo-step issue remains open.

### Stage 4 acceptance and performance follow-up

Stage 4, including 4.2 Coincidence and 4.3 performance (4.3B), is **ACCEPTED** after Mikael’s manual browser tests on verified main `4135cd2d8e13a8fb21902a672367438c8b7657f1`. This task records the user’s acceptance; it does not supply new timings or a detailed manual test matrix. The Stage 3 endpoint interaction discrepancy above is historical: Stage 4 identified ordinary SketchPoint fallback and restored explicit canonical grip ownership, as recorded in the Roadmap.

Nonlinear trial projection preserves attained residual vectors of completed transient objective tiers while restoring hard and semantic equations. This preserves the shared hierarchy and reduces repeated rejected corrections without changing hard tolerances, component closure, Arc representation or grip semantics. See [performance evidence](docs/DRAWING_NONLINEAR_SOLVER_4_3B.md). The sampled browser point-curve tails still exceed 16 ms; acceptance is no universal frame-time guarantee. Stage 5 cleanup did not close R1–R3, R5, the historical 14-script failures or tangential Arc body drag empty Undo steps. Subsequent regression maintenance and current limitations are recorded below and in the Roadmap.

### Stage 5 accepted cleanup and historical limitations

Stage 5 is **ACCEPTED / COMPLETE**: 5.1 (#617), 5.2 (#618), 5.3A (#619), audit-only
5.3B (no implementation PR), and 5.4 (#621) are **ACCEPTED**. The scoped 5.3B audit
found no further justified obsolete Arc-specific legacy infrastructure. Stage 5.4 merged
as `5d7f53d2b355e7d00fcf4d6e01446fa13068c9aa`; Mikael confirmed successful manual
browser testing after merge in the final Stage 5 brief.

Stage 5.4 removed `solveDrawingConstrainedVariableIntent`, `DrawingVariableIntent`,
`minimizeDrawingVariableObjective`, and `DrawingSoftVariableObjective`, plus their
test-only calls, without compatibility wrappers. The active `solveDrawingGeometricIntent`,
component/variable solving, hierarchy, verification, tolerances, and continuation remain.
Persistent Circle center and Arc center/P1/P2 identities, entity-owned radius, CW/CCW,
Circular Support, two intrinsic Arc radial equations/five DOF, and shared Constraints and
topology are preserved. Canonical normalization and independent Line migration remain;
obsolete bulge Arc conversion and derived-center identity remain unsupported.

At the Stage 5 checkpoint, seven Drawing/CAD script failures reproduced before and after #621 remained unresolved:
`drawing-primary-mousedown`, `drawing-box-selection`, `drawing-alignment-snap`,
`drawing-angular-reference`, `drawing-line-authority`, `drawing-live-direction-coexistence`,
and `drawing-endpoint-direction-inference`. They are the Drawing/CAD subset of the
earlier broader 14-script results, not evidence that the other historical failures were
fixed at that checkpoint. R1–R3, unimplemented R5, and tangential Arc body drag empty Undo steps were carried forward.
Restore/normalization coverage does not establish user-facing Drawing Save/Reload.

### Stage 6 final acceptance and current limitations

**Stage 6: ACCEPTED** by the user on closure baseline
`845da96dddc65b896c18682e089541ea7f9a4d5a` (merged #625). Stages 0–5 were previously
accepted; the Circular Support migration is closed. The broader application's planned
features remain governed by the Roadmap.

Test-only regression maintenance in #623, #624 and #625 supersedes the unresolved-script
checkpoint above: seven Drawing/CAD scripts were corrected, then seven d2 scripts,
then ten remaining independently reproduced failing scripts across eleven test files.
The final recorded #625 inventory is **136/136 PASS**, including **56/56 Drawing/CAD**
and **12/12 d2**, with **production build PASS**. The original Stage 6 analysis's exact
ten-script list was unavailable; #625 reproduced the ten failures on its verified
baseline. These are prior results after maintenance, not a fresh rerun or evidence
that all scripts passed throughout Stage 6. See [history](PROJECT_HISTORY.md#1126-stage-6-final-acceptance-and-regression-maintenance).

The user performed and reported browser acceptance of Circle/Arc, Constraints,
Dimensions, Direct Manipulation and Undo/Redo, with no observable functional problems.
Codex did not independently execute that acceptance matrix; no individual browser
case outcomes are inferred. The [Roadmap acceptance record](ROADMAP.md#circlearc-implementation-stages-and-status)
owns the detailed evidence and final scope decisions.

- **Arc empty/blind Undo — DEFERRED, accepted known limitation:** numerically negligible
  or no-op Arc drags may create an invisible Undo step. The user observed no practical
  problem during normal browser testing. This defect remains unfixed; no solver, drag,
  History or Undo/Redo change is part of this closure.
- **Save/Reload (R5) — OUT OF SCOPE, not required for Stage 6 acceptance:** verification
  and implementation are explicitly deferred. User-facing Drawing Save/Reload remains
  unimplemented; it has not been tested or accepted by this closure. Canonical restore
  and normalization coverage does not establish Save/Reload.
- **R1–R3 remain open for future assessment:** absolute tolerance at very small radii,
  retain-last-valid behavior at invalid drag completion, and model/Circle minimum-radius
  consistency. Their prior evidence/status and the Stage 4 performance limitations remain.
