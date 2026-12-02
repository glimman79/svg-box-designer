# Laser Program — Global Workspace UI Specification

The user browser-tested and accepted the #657 shared TB/W/S draft lifecycle. Its OK acceptance boundary supersedes the historical W/S first-action and resumable authoring policies. [Construction transaction contract](BOX_CONSTRUCTION_TRANSACTIONS.md)

## Approved correction target — History groups, diagnostics, OK and Escape (updated 2026-11-26)

Grouped History and tool exit are accepted for TB/W/S. The narrow Drawing regeneration and diagnostic slice is accepted. Automatic warning presentation after Finish Sketch and incomplete-contour Panel Manager warnings remain planned.

Group entries use the existing project chronology. Escape discards the construction draft and preview, then returns to Select. An editor or open choice handles Escape first.

### One History entry per meaningful authoring session

- One TB authoring **group/session** may create TB1, TB2 and additional individual connections before its Finish/OK. It contributes **ONE permanent History entry**, representing that whole session. W and S follow the same group-level rule for their authoring sessions. Explicit Add and automatic continuation both extend the same session. Once accepted, pairs remain available for inspection and parameter edits act on the whole group. Member assignments and roles are fixed.
- TB, W and S groups enter permanent History on OK after their retained members validate. Unused automatically allocated trailing connections are excluded. Once accepted, the stable History ID and original global position remain fixed when a group is edited or reopened.
- All Sketch, Panel Manager and BOX group/operation entries remain on **one shared row in exact global creation order**, even when work alternates between Sketch 1 and Sketch 2. Never group or sort by source, type, tool or selected module. A genuinely new later TB session appends a distinct entry; editing a previous session never moves it.
- The current per-connection chronology must be migrated/reconciled without losing authored TB/W/S connections, assignments, Undo/Redo identities or user work. Do not pretend that an older project without group timestamps has a reconstructible historical order.

### Per-operation warning/error navigation

- A failed or blocked operation remains in the row at its original position and displays a conspicuous **red warning triangle or `!`**. Use the operation's diagnostic status, not whether its source is the selected Sketch.
- Clicking the operation presents its **error code**, reason, originating Sketch, affected panel/edge identities and available next action (edit source, inspect PM, retry/revalidate or repair where supported). Do not suggest a repair is already implemented when it is not.
- A Panel Manager panel/contour that appears to be an unfinished closed profile must receive a visible **warning** explaining the missing closure/invalid chain. Purely open reference Lines must not be silently interpreted as complete panels. Severity must distinguish review information from failed downstream geometry.
- No blocked/stale operation may be counted as valid current manufacturing output or allowed through the export gate.

### Consistent tool exit

- **OK** must be available when a previously finished TB/W/S group is reopened from History; it closes its editing/inspection context without creating a new group, changing the original History position, discarding accepted assignments or needlessly adding an Undo action.
- **Accepted in #658 after all six user browser checks on 2026-12-01.** Apply previews. OK validates and evaluates the current draft for groups, standalone connections and History edits. Successful acceptance includes matching geometry. A rejected OK keeps the session open with feedback and retains its last valid preview. This replaces the earlier OK-without-geometry requirement. [Transaction contract](BOX_CONSTRUCTION_TRANSACTIONS.md#automatic-apply-on-ok)
- **Escape** must work consistently in Drawing and BOX: dismiss the topmost transient choice/popover/editor where appropriate, cancel unfinished geometry previews, clear pending edge selections and exit the active tool to Select. Multiple Escape presses must be safe. A newly cancelled TB/W/S draft leaves no connection, assignment, group, group-order record or History entry in the accepted project. Cancellation preserves the exact global Undo/Redo stacks, including an existing Redo branch. Opening an already completed operation from History and pressing Escape only closes its inspector; accepted assignments, geometry, History ID and chronology remain intact.
- In Drawing, Escape exits a geometry tool/selection, **not the Sketch editing session itself**; only Finish Sketch exits the Sketch. An active numerical text field keeps the established Escape-to-cancel-draft behavior before a global Escape handler runs.
- Tool exit and history reopening must remain safe with stale pointer releases, delayed Profile clicks and global Undo/Redo restoration. Construction drafts live only in a session-scoped runtime frame under the project owner; the accepted project and 30-transition tape never contain them. Source/tool/module changes, import, restore and Clear discard this temporary frame. Old events cannot publish a discarded draft. Existing legacy accepted definitions/History identities are preserved without destructive cleanup.

### Manual user acceptance — short and focused

1. Create TB1 and TB2 in ONE TB group, then Finish. Expect exactly **one** top-level TB entry.
2. Create a later TB group in another Sketch and return to the first. Expect a second entry at its true creation position; the first group stays where it was.
3. Reopen the first group from History. Expect OK and an unchanged History ID/order after closing.
4. Click TB and Escape, then repeat after assigning one edge. Expect no new History row, no leftover connection and unchanged Undo/Redo availability. Finish a valid A/B pair, reopen its History entry and press Escape; expect the completed operation to remain. Repeat tool exit for Drawing's active Line without leaving Sketch mode.
5. Produce an intentionally invalid dependent operation. Expect a red error marker on its History item. Explanatory Panel Manager warnings for incomplete contours remain planned.

## BOX selection, History and camera

PR 5 merged in #649. The following describes its behavior at merge. Inactive Sketches highlight as a whole and show their names on hover. Invisible 16-screen-pixel stroke targets and closed-panel interiors support single-click selection. Overlapping sources offer a named choice. The active construction tool retains its edge targets. Approved Sketches use the neutral Drawing palette. Grey indicates missing approval or a changed geometry revision. Selecting an approved source activates its rail. Selecting a source that requires review opens its Panel Manager. The inspector selector uses the same rule.

Drawing and BOX show one horizontally scrollable row in global creation order. It interleaves Sketches, PM approvals, construction groups, legacy single-pair entries and manufacturing settings across sources. Source, tool, module and display labels never regroup or reorder the entries. A single click on a BOX entry opens its current source and tool. Double-click or keyboard activation on a Sketch reopens its Drawing editor. Finish an active Sketch before navigating to a different operation.

**Group ownership and presentation accepted in #659.** In BOX, hovering a TB/W/S History operation transiently shows its A/B annotations and attributable contributions, including on an inactive source. Hover leaves the current draft, navigation and history tape intact. Leaving the entry restores the open draft's presentation. Clicking opens the operation and its source under the existing navigation policy. Shared parameters are editable, and Delete targets the selected History operation after confirmation. [Group ownership](BOX_CONSTRUCTION_TRANSACTIONS.md#construction-group-ownership)

**Whole-Sketch hover accepted in #660.** All four user browser checks passed on 2026-12-01 at `365ab7f1b5ae33a62fb590b3bf7165a86e7b0690`. [PR #660](https://github.com/glimman79/svg-box-designer/pull/660)

 Hovering a Sketch entry highlights only that operation's visible geometry in either workspace, including the Sketch being edited in Drawing and approved, unapproved and working sources in BOX. Drawing keeps its edit and navigation guards. Sketch hover temporarily replaces any BOX construction-group presentation. Pointer exit restores ordinary styling, the current draft or the current selection. In BOX Select, canvas hover can identify the working Sketch. Authoring edge and profile targets retain priority.

The first visible BOX content can initialize the camera once. A user camera action on the empty canvas also settles initialization. Thereafter only wheel zoom, the zoom buttons, pan and explicit Fit change the BOX viewBox. Opening an inspector, assigning edges, applying geometry and traversing Undo/Redo preserve the view.

**Implemented and automatically tested, pending user browser acceptance.** BOX wheel and button zoom-out cap the view at 8000 mm wide and 6000 mm high while preserving its aspect ratio. The cursor or viewport center anchors zoom. Fit remains available for layouts larger than those bounds. Annotation scale and camera limits are independent.

## Current Sketch controls (Stage C.2 PR 3)

**Approved requirement.** Drawing uses the same left tool rail, right inspector and single shared bottom History as BOX. PR #646 merged explicit Sketch editing. This section supersedes its floating controls and the UI-3 availability placeholder.

**Implemented and automatically tested. Pending user browser acceptance.** In neutral Drawing the left rail offers New Sketch and a compact Open selector. Double-click a named Sketch entry in either workspace, or double-click a Line, Circle or finite Arc on the neutral grid. Overlap presents the eligible names in construction order. Keyboard users can activate a History entry with Enter or Space. A BOX request records one deliberate navigation step. Each entry uses its project-owned identity throughout edits, restores and Undo eviction.

Neutral references and their History icons use a restrained eight-color palette. During editing, other Sketches become non-interactive grey references and the active Sketch retains every established CAD color. The right inspector identifies the Sketch, provides Finish and explains the BOX restriction. Finish also enables reopening other Sketches. The PR 5 chronology above supersedes the former separate BOX group. [Session contract](SKETCH_OPERATION_FOUNDATION.md#history-and-visualization)

**Status: APPROVED PRODUCT REQUIREMENTS; UI-1 IMPLEMENTED / browser-checked (2026-11-10),
pending user review/acceptance. UI-2 IMPLEMENTED / browser-checked (2026-11-11),
pending user review/acceptance. UI-2.1 IMPLEMENTED / browser-checked (2026-11-11),
pending user review/acceptance. UI-3 IMPLEMENTED / browser-checked (2026-11-13),
pending user acceptance. The Sketch portion of UI-4 is implemented and automatically tested, pending user browser acceptance.**

## 1. Purpose, scope and authority

Define one consistent workspace for Drawing, BOX / Construction, Puzzle and future
modules. The seven color labels below refer to the user's annotated-screen description
in the task brief; the screenshot itself was not supplied with this documentation task.
Colors identify regions, not a required application color palette.

This specification owns the approved workspace placement and interaction requirements.
[Product Architecture Vision](PRODUCT_ARCHITECTURE_VISION.md) owns connected-product
requirements; [PROJECT_MASTER.md](../PROJECT_MASTER.md) owns current architecture;
[ROADMAP.md](../ROADMAP.md#4-connected-product-development) owns stage labels/statuses.
The merged [Stage B analysis](GLOBAL_PROJECT_HISTORY_ARCHITECTURE_ANALYSIS.md) remains
the technical reference, with its approved requirements distinct from recommendations
still under review. Merging that analysis did not implement or approve every proposal.

The original specification was documentation only. UI-1 implements the shell described
in §5; UI-2 implements contextual control placement. Neither completes an A–G stage.
The canvas-only Fit placement below supersedes the earlier future top-bar Fit placement;
other approved history, persistence, Clear and CAD contracts remain in force.

## 2. Verified existing behavior to preserve

Source inspection used GitHub `main` at
`3f1ac4d82a35cf221d4d46c60cdd2434f20b97fd` (merged Stage B PR #629), verified on
2026-11-10. These are source observations, not new browser acceptance:

- [App](../src/App.tsx) has Drawing and BOX navigation and a disabled Puzzle selector.
  Conditional top-bar groups expose Construction Import, disabled Save, Export, Clear,
  Fit, local Undo/Redo, Apply and Finish Group. Drawing has its own controls.
- The bottom Construction `History` region is a single-click workflow-group navigator;
  [DrawingWorkspace](../src/app/DrawingWorkspace.tsx) shows explanatory History text.
  Neither is the required permanent parametric construction timeline.
- Canvas zoom controls already provide Fit in both implemented modules. Construction
  computes bounds; Drawing currently resets a fixed view. Relocation must preserve
  existing functionality; future bounds/3D policy remains separate design work.
- Undo ownership remains separate: Drawing retains up to 100 snapshots in its mounted
  workspace; Construction retains up to 10 in `App`. The target combined 30-step global
  system, native Save/Open and cross-module dependency evaluation are unimplemented.

Preserve accepted Drawing interactions and transaction boundaries, including exactly-once
accepted clicks, per-completed-segment Profile behavior, multi-step tools, cancellation,
incomplete states, Constraints/Dimensions and Circle/Arc semantics. Preserve BOX's
draft-versus-applied behavior and construction/manufacturing pipeline. Moving controls
must not change when an action is accepted or when it creates an Undo entry. Existing
CAD acceptance and deferred Arc limitations remain as recorded in
[Master §4](../PROJECT_MASTER.md#4-2d-drawing-architecture) and the
[Stage B regression risks](GLOBAL_PROJECT_HISTORY_ARCHITECTURE_ANALYSIS.md#12-cad-regression-risks-and-mitigation).
The user's Drawing Undo/Redo verification did not establish a new functional defect.

### UI-1 implementation checkpoint (2026-11-10)

The observations above describe the pre-implementation baseline. `WorkspaceTopBar` now
renders one navigation/command/history region; `WorkspaceShell` keeps the existing module
owners mounted and shares layout boundaries. Drawing's Dimension/Constraints launchers
now live with its left tools. Local Drawing history and unfinished workflows survive
switches; inactive Drawing keyboard/activation input is gated. No global history engine
or transaction changes were introduced.

UI-1 limited Import, Export and Clear to BOX. The PR 7 correction makes Clear
available in either workspace and describes its whole-project scope in the dialog. The future BLUE/ORANGE contracts
below are still future functionality. Existing bottom History, Fit (including BOX top-bar
Fit), Apply and Finish Group remain unchanged pending UI-2/UI-3/UI-4. See
[UI-1 validation](UI1_SHARED_WORKSPACE_SHELL_VALIDATION.md) for exact checks and limitations.

### UI-2 implementation checkpoint (2026-11-11)

The redundant top-bar BOX Fit and permanent top-bar Apply/Finish are removed. Both canvases
retain one existing Fit alongside zoom with their original handlers/state. Relevant BOX
workflow actions share a sticky row in the existing tool overlay, preserving its position
and footprint rather than adding a second popup. PM uses its original Apply/Finish PM;
TB/W/S use geometry Apply and their matching active-group Finish; Manufacturing has Apply
only. Select and placeholders have no workflow actions. An inactive module's controls
remain hidden/inert with its mounted shell; switches neither accept nor cancel drafts.

Enabled/disabled predicates and command handlers are unchanged. Geometry Apply remains
available in Manufacturing after finishing a group, without starting another group.
Native buttons retain keyboard activation with explicit focus outlines. No geometry,
solver, manufacturing, model, persistence or Undo transaction code changes.
See [UI-2 validation and screenshots](UI2_CONTEXTUAL_CANVAS_CONTROLS_VALIDATION.md).
UI-1 remains pending user acceptance; UI-3/UI-4 and A–G statuses are unchanged.

## 3. Seven approved UI regions

| Annotation | Region and location | Responsibility |
| --- | --- | --- |
| RED | Permanent construction history, bottom | Shared persistent editable operations and diagnostic navigation. |
| GREEN | Module tools, left vertical toolbar | Tools/state belonging to the active module. |
| YELLOW | Module navigation, top bar | Consistent access to implemented and future modules. |
| BLUE | Project commands, top bar | Import/Open, Save, Export, Clear and relevant project-wide commands. |
| GRAY | Fit to Screen, canvas zoom controls only | Viewport fitting; remove the redundant top-bar control. |
| ORANGE | Global Undo/Redo, top bar | Shared project-level chronological Undo/Redo. |
| PINK | Apply / Finish Group, contextual canvas controls | Relevant active-tool/workflow actions. |

### RED — Permanent construction-history timeline

- Reuse the existing BOX bottom History row as ONE shared application-level region in
  Drawing and BOX. Do not add, stack or retain a second History row. The permanent
  operation timeline will use this same region when its foundation exists, with horizontal
  scrolling when entries exceed available width. UI-3 preserves the existing BOX
  workflow-group navigation and shows an accurate empty availability state in Drawing.
- Entries represent completed, meaningful construction operations, with stable operation
  identities and editable current parameters. New meaningful operations append entries;
  editing an existing operation updates its entry rather than creating a replacement.
- Double-click opens the operation's current module/settings. It does not rewind the
  project, create an Undo entry, move the Undo cursor or discard Redo. A subsequent
  accepted parameter edit is a normal global Undo action.
- Show appropriate warning/error and blocked-dependency indicators. Clicking an affected
  entry identifies the operation, diagnostics and causal dependency/reference, and gives
  access to editing/repair where supported. Preserve unavailable definitions and explain
  unavailable editing; do not claim every failure is repairable.
- Retain operations beyond the 30-step Undo tape and persist them with the editable
  native project. Switching modules must preserve history and timeline context.

**Migration boundary:** the existing workflow-group navigator is not this operation
model. Review migration/integration with C.2's stable operation references and Stage B's
[operation foundation](GLOBAL_PROJECT_HISTORY_ARCHITECTURE_ANALYSIS.md#9-permanent-parametric-construction-history-and-navigation).
Do not relabel groups/snapshots as permanent operations, fabricate legacy chronology or
introduce a disposable parallel history model. Exact adapters and migration remain design
work; UI-3 may establish the visual shell without claiming functional parametric history.

### GREEN — Module-specific tools

The left vertical toolbar displays the active module's tools. The UI-2.1 follow-up places
Drawing Dimension and Constraints directly after Undo/Redo in the shared application header,
before module navigation; the separate Drawing upper-toolbar row is removed. They remain
Drawing-owned controls, absent in BOX without a reserved slot. Select, Line, Circle, Arc and
Profile remain on the left in that order. Switching modules changes the available tools.
Drawing, BOX, Puzzle and future modules share layout boundaries.
Keep module tool state isolated from unrelated modules and preserve accepted CAD tool
behavior. This specification does not redesign tool sets or define future Puzzle tools.

### YELLOW — Module navigation

Use one consistent top-bar navigation region for Drawing, BOX / Construction, Puzzle
and future modules. Clearly distinguish active, available and not-yet-implemented modules;
visible placeholders are not capabilities. Future modules must fit without restructuring
the whole workspace. The November 20 decision supersedes the earlier edit-only rule. Manually switching between Drawing and BOX creates one reversible step and preserves project work. The bottom row continues to show BOX workflow groups or Drawing’s empty operation state.

### BLUE — Global project commands

Group Import, Open, Save, Export, Clear and relevant project-wide commands consistently
in the top bar, separate from module tools. Preserve the approved Open control's
**Open Project / Import SVG** distinction. Import is available in BOX and adds an editable Drawing Sketch without opening its editor. The derived source becomes current. The compact import summary reports panels, repairs and open or invalid figures, including imports with zero panels. The BOX canvas colors only the unresolved members while the summary is visible. OK or Escape clears the highlight and opens Panel Manager review when panels are available. Review approval uses Apply. Source or workspace changes, Undo/Redo and Clear dismiss the import warning without adding history. One global Undo step includes the Sketch, selection and History entry. Native Open is planned to restore the complete editable project with a fresh empty Undo tape. [Import contract](MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md#unified-svg-to-sketch-import)

Save preserves editable state, operations and relationships once native persistence
exists; Export produces output and respects active/explicit scope and manufacturing
validation. Unsupported scope cannot become an advertised capability. Pending, failed,
stale or unvalidated artifacts must not silently export as valid manufacturing output;
any independent valid export requires explicit scope and full validation.

Preserve permanent whole-project Clear: **Save and Clear / Clear Without Saving / Cancel**.
Save and Clear requires successful native Save, including a destination on first Save;
failed/cancelled Save preserves work/history. Clear resets project/module state and
Undo/Redo, is never Undoable and itself never deletes/overwrites saved files. Clear/Open
must reject stale old-session work. The PR 7 branch implements Clear Without Saving
and Cancel. Save and Clear is visibly disabled until native saving is implemented. See
[Vision §5](PRODUCT_ARCHITECTURE_VISION.md#5-global-toolbar-contract) and
[Stage B persistence](GLOBAL_PROJECT_HISTORY_ARCHITECTURE_ANALYSIS.md#10-native-saveopen-architectural-prerequisites);
no persistence behavior is implemented or redesigned here. Keep unavailable commands
disabled with an explanation rather than presenting them as working features.

### GRAY — Fit to Screen

Remove the top-bar Fit to Screen control during UI-2. Keep Fit only in canvas controls
alongside zoom and preserve its functionality. Fit is viewport navigation: no construction
entry and no Undo step. Future active-module bounds and 3D fitting requirements remain
owned by the Vision; the layout change alone does not solve those gaps.

### ORANGE — Global Undo/Redo

Keep Undo and Redo in the top bar, connected to the shared project-level system once
Stage C exists. Never relocate these controls into construction history. Preserve
Stage B's combined **30-transition** past/future capacity and one logical Undo action
for each accepted state-changing user action, including all automatic downstream
consequences. Each successful supported workspace switch uses one step and branches after Undo. Its Undo opens the source and its Redo opens the destination. Edits restore exact captured outcomes and open the edit's associated module. Automatic activation and clicks on the active module add zero steps. Early placement work must not advertise the
current local owners as an implemented global system or change their behavior.

### PINK — Contextual Apply and Finish Group

Remove Apply and Finish Group from the permanent top bar. Show them on the canvas
only when relevant to the active tool/workflow, following the established contextual
constraint-control interaction concept where appropriate. Make controls discoverable
without permanent global-toolbar space, avoid unnecessarily obscuring geometry, and
hide them when the associated workflow ends. Not every tool requires these actions.

Preserve Apply, Finish Group, cancellation, incomplete-state and accepted-action
semantics. Relocation must neither force completion nor accept/cancel work implicitly,
lose an accepted action, or create/merge Undo steps. UI-2 uses a sticky action row in the
existing BOX tool overlay. Contextual constraint behavior remains the interaction reference;
the Drawing Constraints implementation is unchanged.

## Multi-Sketch interaction refinement (2026-11-17)

The November 17 targets below are now partially implemented. PR 2 covers Sketch creation, editing, finishing and reopening. PR 3 adds visible Sketch operations. Broader UI-4 and connected manufacturing remain planned. [Scoped specification](MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md)

- New Sketch creates an empty independent Sketch, keeping existing Sketches on the canvas
  and previously visible Sketches visible by default; only the new Sketch is editable.
  Other visible Sketches remain non-editable references with independent geometry,
  Dimensions, Constraints and stable identities.
- Finish Sketch exits the active editing context. Reopening an existing Sketch reuses
  its identity; it creates neither a replacement Sketch nor another permanent operation.
  PR 2 defines control placement, interruption and in-memory V2 compatibility.
- One Sketch is one permanent timeline operation; member primitives, Dimensions and
  Constraints do not automatically add top-level entries. Double-click opens that
  Sketch's current definition; edits update its existing entry. Undo boundaries remain
  separate. UI-3 is the shared presentation region only; UI-4 needs real C/C.2 operations.
- Future navigation accommodates 3D Modeling and distinct Unfold before Drawing; direct
  Drawing remains supported and Puzzle remains deferred. Placeholders are not capabilities.
- BOX recognizes relevant visible geometry under eligibility rules still to be designed.
  Its export-selection interface separately supports one or multiple eligible Sketch
  groups and an explicit scope, excluding unselected output and validating manufacturing
  results/metadata. It is not a mandatory BOX input selector or TB/W/S group selector.

C.2 PR 2 supersedes immediate authoring into an initialized Sketch. A new project enters Drawing with an empty grid. Finish returns to neutral Drawing and enables BOX. Native persistence and manufacturing input remain planned. [Sketch session contract](SKETCH_OPERATION_FOUNDATION.md#editing-context)

## 4. Construction history, Undo/Redo and dependencies

| System | What it represents | Effect of editing an existing operation |
| --- | --- | --- |
| Permanent construction history | Current editable operation definitions, stable references and dependencies; project-persistent, no Undo quota. | Update the same operation and entry. |
| Global Undo/Redo | Up to 30 chronological edits and deliberate workspace switches combined. | Record one entry per accepted switch or edit, including its automatic consequences. |
| Dependency evaluation | Affected input/output relationships and current results/diagnostics. | Re-evaluate the affected closure; retain unrelated authored work. |

Example: Drawing operation → BOX operation → finger joints → later dependent operations.
Editing the earlier Drawing operation updates it in place and propagates through the
affected dependency closure. Valid downstream operations update. **Approved Option A**
keeps a valid source edit and retains failed operations with their parameters/references
and diagnostics; consumers blocked by those failures remain present and marked. Entries
provide inspection and repair access where possible. Do not silently delete definitions
or guess substitute references.

Unrelated operations must not regenerate unnecessarily. A newly created Drawing object
unrelated to an existing BOX's entity input must not trigger that BOX's regeneration.
Profile-, sketch- or source-set dependencies can legitimately be affected by added
geometry. Do not substitute module-wide invalidation for dependency tracking.
Automatic outcomes belong to the originating user action, never a second regeneration
Undo step. Stage E refines responsive unrelated authoring and evaluation; this UI plan
does not select a scheduler. See the authoritative
[Stage B dependency contract](GLOBAL_PROJECT_HISTORY_ARCHITECTURE_ANALYSIS.md#11-dependency-boundary-option-a-and-partial-regeneration).

## 5. UI-1 through UI-4 delivery plan

UI-1 and UI-2 are **IMPLEMENTED / browser-checked**, pending user review/acceptance.
UI-3 is **IMPLEMENTED / browser-checked (2026-11-13), pending user acceptance**;
UI-4 has a tested Sketch navigation slice. The remaining operation catalog, diagnostics and repair are planned. These slices complement the existing A–G roadmap
without renumbering it or changing any stage's status.

### UI-1 — Shared workspace shell

**IMPLEMENTED / browser-checked (2026-11-10); pending user review/acceptance.**

**Scope:** consistent top/module navigation, global project-command and Undo/Redo regions,
module-specific left toolbar and shared layout boundaries. May be delivered early as an
isolated placement change aligned with A — Shared toolbar; functional global ownership
and command enablement wait for their underlying stages.

**Acceptance criteria:** Drawing and BOX interactions remain functional; active/available/
unimplemented modules are clear; tools remain isolated; no Undo behavior changes;
future modules can use the shell without restructuring it; disabled native/global
capabilities are not presented as implemented.

### UI-2 — Contextual canvas controls

**IMPLEMENTED / browser-checked (2026-11-11); pending user review/acceptance.**
See [validation](UI2_CONTEXTUAL_CANVAS_CONTROLS_VALIDATION.md).

**Scope:** remove top-bar Fit, retain canvas Fit, and relocate relevant Apply/Finish Group
controls to the canvas, aligning with contextual constraint interactions where appropriate.
May follow UI-1 early as an isolated change; does not require the dependency engine.

**Acceptance criteria:** existing workflows remain operable; controls appear only when
relevant and disappear on workflow exit; geometry is not unnecessarily obscured;
Fit still works; multi-step tools, cancellation and incomplete operations preserve
their accepted semantics; no accepted action is lost and Undo boundaries remain unchanged.

### UI-3 — Construction-history timeline shell

**IMPLEMENTED / browser-checked (2026-11-13); pending user acceptance.**

**Scope:** reuse the existing BOX History row as one shared bottom presentation shell,
owned by `App` outside both mounted workspace grids. Preserve BOX's current workflow-group
buttons, IDs, handlers and selection semantics; show the same region in Drawing with an
accurate empty state. No second row, permanent-operation adapter, fake chronology, Undo
snapshot entries or operation store. The same shell/track persist across module switches.
Horizontal scrolling stays within the track; UI-2.1 size tokens control its compact chrome.
A generic opaque-reference presentation type reserves future module/type, label/icon,
selection/status and navigation fields without choosing C.2's schema or creating operations.
[Implementation and validation](UI3_UNIFIED_CONSTRUCTION_HISTORY_VALIDATION.md).

**Acceptance criteria:** no alternative/throwaway operation model; groups are not labelled
as permanent operations; switching modules preserves timeline context; real stable
references can be bound later. Parameter editing/diagnostics are not advertised before
their real model and adapters exist.

### UI-4 — Construction-history integration

**Partial delivery.** The current Sketch controls above implement the first navigation slice. The UI-3 section records its November 13 checkpoint.

**Prerequisites:** C shared project/global Undo, proposed C.2 persistent operations and
parameter/current-settings bindings, D native persistence for saved-history behavior,
and the necessary E evaluation/diagnostic/repair foundations. Deliver incrementally
with these foundations; UI-4 is not independently implementable as a shell-only task.

**Scope:** bind persistent operations and stable identities, double-click current settings,
diagnostic indicators and supported repair navigation; synchronize with global Undo/Redo
and affected dependency evaluation without merging the systems.

**Acceptance criteria:** new completed meaningful operations add entries; repeated edits
update the same identity/entry; double-click inspects current settings without rewind or
Redo loss; invalid/blocked entries remain accessible; affected closures update under
Option A while unrelated operations remain unchanged; Undo/Redo captures the originating
action and consequences once; native Save/Open retains construction history after its
foundation is implemented while Open starts a fresh Undo tape.

### Alignment with the existing architecture stages

| Existing roadmap label | UI dependency / boundary |
| --- | --- |
| A — Shared toolbar | UI-1/UI-2 refine placement; Fit moves to canvas. Placement never proves command functionality. |
| B — Global project/history architecture design | Merged Stage B document remains the technical reference; preserve its separation of requirements and proposals. |
| C — Global history implementation | Shared project foundation and global Undo/Redo; required for UI-4 synchronization. UI-1 placement can precede it. |
| C.2 — permanent construction-history foundation | PR 1 supplies ordered, project-owned Sketch operations. PR 3 binds visible Sketch entries to their current definitions. PR 5 integrates individual BOX operations across sources in creation order. |
| D — Native Save/Open | Preserve complete editable operations/relationships; saved-history acceptance requires this stage. Coordinate with C.2 before format freeze. |
| E — Geometry transfer and dependencies | Affected propagation/regeneration, diagnostics and repair for UI-4; not part of early layout work. |
| F — Simple 3D Modeling | Optional future module; extend the shared shell when implemented. Not a prerequisite for Drawing-first UI work. |
| G — Puzzle | Future module uses the same structure when implemented; not an existing capability. |

## 6. Non-goals and deferred details

Beyond UI-1 shell placement/mounted-owner preservation and UI-2 contextual action placement,
no tool-set redesign,
persistence implementation, new history store, solver changes or broad architecture
redesign. No A–G status changes, later completed UI milestones, new user CAD acceptance,
release dates or reopening Option A. Automated browser evidence for UI-1 is linked above.
Preserve historical and accepted evidence. Operation catalog/grouping, legacy migration,
future menu/overlay refinements, identity adapters, native schema, dependency scheduler,
repair algorithms, 3D and Puzzle details remain with their existing architecture stages.
The approved regions and interactions constrain that future design without selecting
unverified implementations.

## UI-2.1 – Compact Workspace & Settings (2026-11-11)

Implemented and Chromium-checked on the merged UI-2 baseline (`1ff28c75b987941409f050059bcbdaf0bef65678`, PR #632). User review/acceptance and separate merge approval remain pending.

- Shared header order: brand, Import/Open/Save/Export/Clear, Settings, Undo/Redo, modules. Small/Normal use one row at 1920, 1366 and 1024; Large wraps safely at 1024.
- Central CSS tokens provide Small, Normal (default), and Large control sizes across header/navigation, Drawing/BOX rails, viewport controls and compact actions. Normal BOX rail is 52px.
- Settings → Icon size is a nested hover/click/keyboard menu with checked selection, Escape/outside dismissal, focus handling and viewport collision placement. Guarded localStorage key `sbd.ui.iconSize` persists chrome preference independently of project documents/history; storage denial falls back to Normal.
- Dimension and Constraints occupy the Drawing upper toolbar; Select, Line, Circle, Arc and Profile remain on the left. Existing handlers and active states are retained.
- Panel Manager replaces visible PM names; a compact ▤ workflow chip has the full accessible name and tooltip. Accept default thickness precedes the list below Apply/OK. Finish workflow buttons now read OK, retaining their handlers/validation.
- CAD, manufacturing, project state, mounted owners and module-local Undo/Redo semantics are unchanged. UI-1/UI-2 history is preserved. UI-3/UI-4, A–G statuses and accepted CAD evidence are unchanged.

See [UI-2.1 validation](UI21_COMPACT_WORKSPACE_SETTINGS_VALIDATION.md) for exact commands, screenshots, limits and results.


## UI-2.1 follow-up — Layout & Size Correction (2026-11-11)

PR #633 is merged. This incremental correction starts from its merge commit
`b4dc0ec2e5465609c07f165e85141e4b97f51f2d` on a new branch/PR.
The original checkpoints above retain historical placement/sizing evidence.

Header order: brand, Import/Open/Save/Export/Clear, Settings, Undo, Redo, Drawing-only
Dimension, Constraints, module navigation. Drawing portals the existing controls and handlers
into a typed `HTMLDivElement | null` target; it retains all CAD tool state. BOX removes the
slot entirely. The Drawing canvas card contains only its frame, with one flexible grid row.
The left tools, existing Settings submenu, keyboard focus/shortcuts and mounted owners remain.
The shared header wraps only when needed; no project or Drawing commands are hidden to fit.

| Token | Small | Normal (default) | Large |
| --- | --- | --- | --- |
| `--ui-control-height` | 20px | 24px | 28px |
| `--ui-control-padding` | 4px | 5px | 7px |
| `--ui-gap` | 2px | 3px | 4px |
| `--ui-font` | 10px | 11px | 12px |
| `--ui-icon` | 12px | 14px | 16px |
| `--ui-tool-width` | 44px | 48px | 52px |

Normal matches previous Small tokens; Large matches previous Normal. The existing preference
names and guarded localStorage persist without migration. Size changes immediately affect
chrome only: no SVG viewBox, zoom, model units, geometry, solver/manufacturing, workflow or
Undo/Redo changes. Inspector forms are not indiscriminately reduced.

This is mouse-first desktop CAD. Compact controls, hover tooltips, accurate pointer selection,
visible keyboard focus and keyboard access take priority over finger-touch target sizing.
A precision stylus/digital pen may be recommended for future touchscreen CAD work; touch layouts,
pen handling, palm rejection and gestures are outside this correction and are not implemented/tested.

[Follow-up commands, Chromium matrix, screenshots and limits](UI21_COMPACT_WORKSPACE_SETTINGS_VALIDATION.md#ui-21-follow-up--layout--size-correction-2026-11-11).
UI-3/UI-4, global history, A–G stage statuses and accepted historical CAD evidence are unchanged.
