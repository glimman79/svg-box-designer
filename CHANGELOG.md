# Unreleased

## Drawing and BOX — SVG compatibility and repair (pending user browser acceptance)

- Accept standard SVG headers and paint-only styling. Repair safe endpoint gaps up to 0.1 mm and report the corrections. Keep remaining incomplete straight figures editable and highlight them until the import summary is acknowledged. Curved geometry remains unsupported. [Import contract](docs/MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md#unified-svg-to-sketch-import)

## Drawing and BOX — Unified SVG import and zoom-out (merged #661, acceptance outstanding)

Merged at `5be1ec58ab19551558be69cb4a08f578cafa0a40`. The user reported an SVG header regression. BOX zoom-out acceptance has yet to be reported. [PR #661](https://github.com/glimman79/svg-box-designer/pull/661)

- Each supported straight SVG adds a finished, editable Sketch, its BOX source and one global Undo step. Legacy BOX SVG and earlier Sketch sources retain their settings and output.
- BOX wheel and button zoom-out use Drawing’s model-space limits and preserve aspect ratio and anchor. Fit can frame larger layouts. [Import contract](docs/MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md#unified-svg-to-sketch-import)

## Drawing and BOX — Whole-Sketch hover (merged #660 and user accepted)

All four user browser checks passed on 2026-12-01 at `365ab7f1b5ae33a62fb590b3bf7165a86e7b0690`. [PR #660](https://github.com/glimman79/svg-box-designer/pull/660)

- History hover highlights an entire Sketch in both workspaces. The working Sketch can also highlight on the BOX canvas in Select.

## BOX — Group ownership and History selection (merged #659 and user accepted)

All six user browser checks passed on 2026-12-01 at `b1f17358316b0a6f0ca0c8868eaaa6a77186ddfc`. [PR #659](https://github.com/glimman79/svg-box-designer/pull/659)

- TB, Wall and Slot groups retain fixed A/B membership and support shared parameter edits and whole-group deletion. Group History hover displays attributable geometry and A/B annotations.

## BOX — Automatic Apply on OK (merged #658 and user accepted)

All six user browser checks passed on 2026-12-01 at `89f5e46326301d055936346ba42fda764cc26dee`. [PR #658](https://github.com/glimman79/svg-box-designer/pull/658)

- OK evaluates TB, Wall and Slot using the latest parameters and assignments. A valid result is accepted in one Undo step and can be exported immediately when the existing export requirements are met. Apply remains available for preview.

## BOX — Accepted corrections through #657

- Cancel or Escape discards draft construction without losing Redo. TB, Wall and Slot now share this workflow for new and reopened work. [#654](https://github.com/glimman79/svg-box-designer/pull/654) · [#657](https://github.com/glimman79/svg-box-designer/pull/657)
- Compatible Drawing edits retain working construction. An invalid connection keeps its History entry and diagnostic until repaired. [#655](https://github.com/glimman79/svg-box-designer/pull/655)
- Fixed mixed panel corners that could block valid TB and Wall output and export. [#656](https://github.com/glimman79/svg-box-designer/pull/656)

## Historical Stage C.2 PR 5 changes

- Click a Sketch inside a closed panel or near its outline. Hover identifies the entire Sketch. Approved sources activate immediately and unapproved sources open Panel Manager.
- Keep applied constructions visible across Sketches in their Drawing colors. Zoom and pan persist through tool changes, Apply and source selection.
- Open individual BOX operations from the shared chronological History row in either workspace. Editing preserves the entry’s original position.

## Stage C.2 PR 4 — Drawing-to-BOX panels

- Use Panel Manager in BOX to assign thickness to one or more closed Line panels from a finished Sketch. Choose the working Sketch when several are eligible.
- At the #648 checkpoint, editing geometry returned that Sketch to light grey for review. Undo restored its prior approval and manufacturing state. The accepted corrections above extend this for compatible edits.
- Hover a completed Sketch to highlight all its members. Blue, rust and green distinguish the first three Sketches. Inactive references are lighter during editing.

## Stage C.2 PR 3 — Sketch History and UI consistency

- Open an existing Sketch by double-clicking its named History entry or its geometry on the neutral grid. Overlapping Sketches offer a choice.
- Use New Sketch and Open on the left Drawing rail. Finish Sketch appears in the right inspector. BOX becomes available after finishing.
- Match each neutral Sketch to its History icon by color. Editing shows the other Sketches in grey. The original active CAD colors apply.
- Implemented and automatically tested, pending user browser acceptance. The underlying editing context merged in PR #646.

## Stage C.2 PR 2 — Sketch creation and editing (pending user browser acceptance)

- Added New Sketch, Finish Sketch and Reopen Sketch on a shared 2D grid. Each Sketch keeps independent geometry, dimensions, constraints and its permanent operation from merged PR #645.
- BOX becomes available after Finish Sketch. The rejected switch leaves Undo and Redo intact. Clear Without Saving returns to an empty neutral Drawing.

## Stage C.2 PR 1 — Persistent Sketch operation foundation

- Each Drawing Sketch has one project-owned operation. Its identity survives member edits, Undo eviction and workspace switches. Global Undo/Redo restores its exact definition with the geometry. The change is internal.

## Stage C PR 8 — Reversible workspace navigation (merged in #644, user verified)

- Undoing a Drawing → BOX switch returns to Drawing with its geometry intact. Redo reopens BOX. Each switch shares the 30-step project history and discards any abandoned Redo branch.

## Stage C PR 7 — Global Undo/Redo (in review)

- Undo and Redo traverse the latest 30 accepted edits across Drawing and BOX and open the workspace where each edit originated.
- SVG replacement, panel thickness changes and changed Apply results are reversible. Clear now asks before removing the entire project. Clear Without Saving empties Drawing, BOX and Undo/Redo and returns to the initial BOX workspace. Cancel keeps pending work and both history stacks. Save and Clear is disabled pending native project saving. [Validation and manual checks](docs/GLOBAL_HISTORY_CUTOVER.md).

## Stage C PR 6 — BOX construction (review pending)

- Rejected assignments and equivalent construction properties preserve local Redo. Removing an assigned row preserves other relationships on the same source edge. A separate completed-S continuation now has its own Undo step. [Manual checks](docs/BOX_CONSTRUCTION_TRANSACTIONS.md).

## Stage C PR 5 — BOX transaction boundary (merged in #641)

- SVG replacement, Panel Manager and manufacturing edits now prepare complete project transitions.
- Failed Apply preserves accepted geometry and both local stacks. Committing an unchanged manufacturing value preserves Redo. [Design, tests and manual checks](docs/BOX_TRANSACTION_ADAPTER.md).

## Stage C PR 4 — Drawing transaction adapter (review pending)

- Added complete immutable before/after frames for accepted Drawing commands and drag
  releases, with guarded owner publication and the existing local Undo/Redo controls.
- Added adapter and Chromium regressions for grouping, stale releases, restoration and
  sharing of stored BOX geometry. [Details](docs/DRAWING_TRANSACTION_ADAPTER.md).

## Stage C PR 3 — Global transaction/history core (review pending)

- Added a pure complete-frame history engine with synchronous nested transactions,
  atomic rejection/exception rollback, exact Undo/Redo and 30 combined transitions.
- Protected accepted frames from later mutations while sharing unchanged immutable data;
  added focused pure tests and [API/validation documentation](docs/GLOBAL_HISTORY_CORE.md).
- No application wiring: global Undo/Redo is not active. Local histories/import/UI are
  unchanged; runtime adapters, permanent operations and Stage C completion remain deferred.

## Stage C PR 2 — Shared project owner (review pending)

- Replaced independently writable Drawing/BOX React fields with one synchronous project
  owner and coherent publication, retaining local Undo/Redo and existing domain models.
- Preserved full generated snapshots on restore, removed the inert TB/S write-back
  effect while retaining existing automatic-size derivation, and guarded stale imports.
- Added production-adapter and Chromium ownership regression coverage.
  [Design, validation and limits](docs/SHARED_PROJECT_OWNER.md). Global history, permanent
  operations and Stage C completion remain deferred; user acceptance is pending.


## Architecture documentation — Multi-Sketch, Unfold and BOX export (2026-11-17)

- Documented approved future Sketch contexts and one operation per Sketch, distinct
  Unfold and direct/3D-derived workflows, panel metadata continuity and selective
  one/multiple Sketch-group export separately from visible-canvas BOX input.
- Added a [scoped specification](docs/MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md), reconciled active future requirements
  and marked superseded primitive-history/flattening assumptions. Recorded unresolved
  compatibility, identity, grouping, metadata, update and roadmap design questions.
- Documentation only; no application code, tests, CAD behavior, A–G statuses or accepted
  implementation evidence changed. PR #635 is merged; no new user acceptance is claimed.

## UI-3 — Unified Construction History (2026-11-13)

- Reused BOX's existing bottom History row as one stable region shared with Drawing,
  preserving original workflow navigation and module-local Undo/Redo behavior.
- Drawing shows a compact availability message; no fake operations or history engine.
- Added typed future presentation input, confined native scrolling, 18 Chromium layout
  checks and ten inspected screenshots. [UI-3 validation](docs/UI3_UNIFIED_CONSTRUCTION_HISTORY_VALIDATION.md) contains exact results and limits.
- PR #635 merged; user acceptance remains pending. C/C.2/D/E, UI-4 and A–G statuses are unchanged.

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


Entries record completed changes at their respective checkpoints. Current architecture
and stage status are maintained in `PROJECT_MASTER.md` and `ROADMAP.md`.

## UI-2 — Contextual canvas controls (2026-11-11)

- Removed BOX's redundant top-bar Fit; each canvas retains its existing Fit beside zoom.
- Relocated geometry Apply and active TB/W/S Finish into the existing tool overlay.
  PM uses the same sticky action-row presentation with its original Apply/Finish PM;
  Manufacturing has Apply only, and Select/placeholders have no workflow actions.
- Preserved command handlers, validation, CAD/manufacturing semantics, local Undo
  boundaries, UI-1 navigation/project commands and unfinished module state.
- Added focused Chromium acceptance, retained UI-1/CAD regressions and captured both
  layouts at three desktop sizes. [Validation](docs/UI2_CONTEXTUAL_CANVAS_CONTROLS_VALIDATION.md).
  Pending user review/acceptance; UI-3/UI-4 and A–G statuses remain unchanged.

## UI-1 — Shared workspace shell (2026-11-10)

- Consolidated module navigation, explicitly scoped project commands and active-module
  Undo/Redo into one top bar; native Open/Save and Puzzle remain disabled.
- Reused one shell/layout boundary and left toolbar styling; moved Drawing Dimension and
  Constraints launchers into its tools. Both modules remain mounted, retaining Drawing
  history, selection and unfinished workflows across switches with hidden input isolation.
- Preserved BOX command handlers, Fit/Apply/Finish Group, bottom History, CAD models and
  transaction boundaries. UI-2/UI-3/UI-4 and all A–G stage statuses remain unchanged.
- Added component/browser coverage and updated placement assertions. See
  [validation](docs/UI1_SHARED_WORKSPACE_SHELL_VALIDATION.md); pending user acceptance.

## Documentation — Global Workspace UI specification (2026-11-10)

- Added approved seven-region workspace requirements and proposed UI-1–UI-4 sequencing,
  aligned with existing A–G labels and C/proposed C.2/D/E dependencies.
- Specified a shared permanent operation timeline separate from global 30-step Undo/Redo,
  module tools/navigation, project commands, canvas-only Fit and contextual Apply/Finish
  Group; preserved Option A, accepted tool boundaries and native Save/Open/Clear semantics.
- Documentation only: no UI implementation, stage-status changes, new application tests
  or browser acceptance. Existing CAD evidence and Stage B recommendations are retained.

## Documentation — Stage B global tape-recorder architecture revision (2026-11-09)

- Revised existing PR #629: one completed state-changing user action, including all
  asynchronous automatic consequences, is one logical Undo step; combined capacity
  remains 30. Creation/deletion preserves identities; navigation creates no steps.
- Explicitly superseded separate async source/regeneration transactions. Compared three
  models; recommend one pending action, immutable staging/finalization of the same slot,
  suspended Undo and resumable unfinished Redo, with serialized edit admission for review.
- Defined Option A outcomes, out-of-order/stale job guards, bounded pending work,
  Save/Export/Clear/Open interleavings and 18 final tape acceptance scenarios.
- Preserved permanent parametric construction history and proposed C.2; C reserves the
  async transaction protocol while the evaluator/scheduler/mapping/repair remain in E.
- Documentation only; no source, tests, configuration, implementation, merge, new PR or
  new application acceptance. Existing CAD evidence and all A–G status labels preserved.

## Documentation — Stage B permanent parametric history revision (2026-11-09)

> Historical checkpoint. Any separate async source/result transaction recommendation
> is superseded by the tape-recorder revision above; construction history remains valid.

- Revised existing PR #629 for two separate systems: 30-transition global Undo/Redo
  and persistent editable construction operations/relationships. Repeated Line parameter
  edits update one operation; construction history survives Undo eviction and native Open.
- Superseded bounded session-journal construction history; an event journal remains
  optional/unapproved. Added operation/entity/incarnation model, Option A partial branch
  success, diagnostics/repair/suppress/delete boundaries and invalid-export gates.
- Proposed distinct C.2 operation foundation before D persistence/full E dependencies;
  added 14 architectural acceptance scenarios and prioritized unresolved decisions.
- Documentation only; no application source, tests, configuration, Stage C/E work or
  new application acceptance. Existing CAD evidence and A–G statuses preserved; no merge.

## Documentation — Stage B history architecture revision (2026-11-09)

> The bounded/session-journal assumptions at this earlier checkpoint are superseded
> as construction history by the permanent parametric revision above. Other approved
> navigation/Clear/Open behavior remains valid.

- Revised PR #629's hybrid snapshot proposal throughout: 30 committed project edits,
  UI-owned module navigation preserving Redo, edit-associated Undo/Redo activation and
  current-object history-panel navigation without rewind.
- Replaced the proposed reversible Clear with the approved permanent whole-project
  Save and Clear / Clear Without Saving / Cancel workflow, verified-save gating and
  stale-session safeguards. Native Open establishes a fresh history baseline.
- Synchronized affected requirements from #627 and marked historical decisions
  superseded. Journal retention/serialization and detailed architecture remain under
  review; accepted CAD records and roadmap statuses are unchanged.
- Documentation only; no application implementation, tests, configuration, Stage C
  work or new browser acceptance. No merge performed.

## Documentation — Drawing Undo/Redo classification correction (2026-11-04)

- Corrected PR #627's inaccurate open functional-issue classification following the
  user's clarification: no current defect was found or confirmed during their Drawing
  Undo/Redo testing. Exhaustive action coverage is not claimed.
- Retained separate Drawing/Construction history and Drawing history loss on unmount as
  architectural limitations for future global history; Stage B focuses on architecture
  and preservation of existing working behavior.
- Preserved the original historical records with dated clarifications, accepted
  Circle/Arc Stages 0–6, the deferred Arc empty/blind Undo limitation and all approved
  global-history requirements and A–G statuses.
- Documentation only; no application code, tests, configuration or functionality changed.
  No new application test results or browser acceptance are claimed.

## Documentation — connected product architecture vision (2026-11-03)

> **2026-11-04 clarification:** The Drawing Undo/Redo issue classification recorded
> below is superseded by the correction above. **2026-11-09:** module-switch entries,
> the 10–30 target range and unresolved Clear/execution-history persistence policy are
> superseded by the Stage B revision above and Project History §11.29. The original
> entry is preserved as history.

- Added [Product Architecture Vision](docs/PRODUCT_ARCHITECTURE_VISION.md) with the
  documentation/source inventory, approved optional 3D Modeling → Drawing → BOX or Puzzle
  workflow, simple extrusion scope and unresolved design decisions. BOX/Puzzle are parallel.
- Recorded one future global project history including module switches (30-step design
  target within 10–30), superseding separate-history recommendations; distinguished
  double-click settings navigation and dependency propagation from chronological Undo/Redo.
- Documented the global toolbar, BOX-targeted SVG import, whole-project confirmed Clear,
  geometry-based Fit and native Save/Open requirements, separately from current behavior.
- Added proposed A–G planning stages, all NOT STARTED, and retained the user-reported
  Drawing Undo/Redo issue for investigation. Preserved historical reports, Puzzle plans,
  accepted Circle/Arc Stages 0–6 and known deferred/open issues.
- Documentation only; no application code, tests, behavior or acceptance results changed.

## Documentation — Circular Support Stage 6 final acceptance

- **Stage 6: ACCEPTED** by the user on baseline
  `845da96dddc65b896c18682e089541ea7f9a4d5a` (merged #625); previously accepted
  Stages 0–5 and Stage 6 now close the migration, not the broader application's feature set.
- Recorded test-only maintenance: #623 corrected seven Drawing/CAD scripts (56/56 PASS),
  #624 corrected seven d2 scripts (12/12 PASS), and #625 corrected ten independently
  reproduced remaining failing scripts across eleven test files (136/136 full inventory,
  56/56 Drawing/CAD, 12/12 d2 and production build PASS). The original analysis's exact
  ten-script list was unavailable; the [history](PROJECT_HISTORY.md#1126-stage-6-final-acceptance-and-regression-maintenance)
  preserves that evidence limitation and the earlier failure checkpoints.
- Recorded user-confirmed browser PASS for Circle/Arc, Constraints, Dimensions,
  Direct Manipulation and Undo/Redo, with no observable functional problems. No independent
  Codex browser acceptance or fresh regression/build run is claimed by this closure.
- Arc empty/blind Undo remains **DEFERRED — accepted known limitation**; Save/Reload
  verification and implementation are **OUT OF SCOPE — not required for Stage 6 acceptance**,
  not tested or accepted. R1–R3 remain open. Documentation only; no production behavior changed.

## Drawing — Stage 5.4 solver cleanup and Stage 5 acceptance

- Stage 5.4 (ACCEPTED, [#621](https://github.com/glimman79/svg-box-designer/pull/621),
  merged `5d7f53d2b355e7d00fcf4d6e01446fa13068c9aa`): removed
  `solveDrawingConstrainedVariableIntent`, `DrawingVariableIntent`,
  `minimizeDrawingVariableObjective`, and `DrawingSoftVariableObjective`, plus test-only
  calls, without compatibility wrappers. Active solving, canonical Circle/Arc state,
  shared topology, solver hierarchy, and verification behavior remain unchanged.
- Recorded the user's successful manual browser testing after #621 and acceptance of
  Stage 5.4; Stage 5 is **ACCEPTED / COMPLETE**. Synchronized the six central documents.
  Stage 6 was **NOT STARTED** at that checkpoint; no new user-visible feature or measured performance
  improvement is claimed by this cleanup.
- Carried forward the seven unchanged Drawing/CAD script failures listed in the
  [Roadmap](ROADMAP.md#circlearc-implementation-stages-and-status), tangential Arc body
  drag empty Undo steps, open R1–R3, and unimplemented R5. Restore/normalization coverage
  is not user-facing Drawing Save/Reload; unrelated fixes are not authorized by acceptance.

## Documentation — architecture synchronization and Codex workflow

- Synchronized central documentation with accepted Stage 5 substages and canonical Arc restore behavior.
- Defined separate environment-preparation and authorized-implementation phases, with exact-SHA/clean-checkout checks, supported network permission, work preservation, and a fresh branch from accepted main for each task.
- Preserved ChatGPT Chat read-only access, explicit Codex scope approval, and separate user merge approval.

## Drawing — Stage 5 accepted cleanup substages

- Stage 5.1 (ACCEPTED, #617): removed verified unused Drawing helpers and Arc drag metadata.
- Stage 5.2 (ACCEPTED, #618): removed obsolete pointer compatibility routes while retaining persistent-point ownership.
- Stage 5.3A (ACCEPTED, #619): removed derived Arc-center references and obsolete bulge-Arc migration; canonical validation, persistent point IDs, and independent Line migration remain.
- Stage 5.3B (ACCEPTED — audit only): found no further justified obsolete Arc-specific legacy infrastructure within its defined scope; no code changes, implementation commit, or PR. Stage 5.4 was subsequently accepted and Stage 5 completed as recorded above; Stage 6 was NOT STARTED at that checkpoint.

## Documentation — Stage 4 acceptance

- Record Mikael’s manual-test acceptance of Stage 4, 4.2 Coincidence and 4.3 performance on main `4135cd2d8e13a8fb21902a672367438c8b7657f1`.
- Preserve historical evidence, architecture decisions, open R1–R3/R5, 14 baseline failures and the empty Undo-step issue. Stages 5–6 were NOT STARTED at that checkpoint (later Stage 5 acceptance is recorded above). Documentation only.

## Drawing — Stage 4.3B nonlinear solver correction (accepted after manual browser tests)

- Nonlinear trial projection now retains completed objective residual vectors,
  matching the existing hierarchical step and avoiding repeated rejected corrections.
- Preserve Stage 4.2 component closure, hard verification, tolerances and Arc semantics.
- Add hierarchy/work-count and connected-drag regressions; see
  [experiment and validation](docs/DRAWING_NONLINEAR_SOLVER_4_3B.md). Stage 4/4.3 are ACCEPTED after Mikael’s manual browser tests.

## Drawing — Stage 4.2 Coincidence drag follow-up (accepted after manual browser tests)

- Collect all hard-equation components addressed by a geometric intent so Coincidence
  at either Line endpoint participates from the first preview through History commit.
- Preserve separate point identities, point-on-curve sliding, Arc grips and driving Radius.
- Add numerical and Chromium regressions; see [verification](docs/DRAWING_COINCIDENCE_DRAG_4_2.md).
- Stage 4, including 4.2 Coincidence, is ACCEPTED after Mikael’s manual browser tests. Tangential Arc drag empty
  Undo steps remain open; no Stage 5/6 work is included.

## Documentation — Circle/Arc implementation staging locked

- Added authoritative Stage 0–6 scope and status tracking before implementation; every
  stage is initially **NOT STARTED**.
- Recorded that the canonical Arc cutover and target-native Direct Manipulation may merge
  separately under a narrow, explicitly documented temporary-regression policy, without
  retaining or reintroducing old runtime authority to mask the intermediate state.
- Required clean-as-you-go caller migration, explicit exit conditions for temporary
  shims, and repository documentation as the source of truth between Codex threads.
- Documentation only: no production or test code, Drawing or solver behavior, dependency,
  configuration, or Arc runtime representation changed.

## Documentation — Circle/Arc architecture decision locked

- Locked common Circular Support semantics for Circle and Arc, with target Arc state
  consisting of persistent center/radius, persistent P1/P2, and CW/CCW orientation.
- Documented five geometric DOF through two intrinsic radial defining equations, derived
  sweep/classification, manipulation/continuation contracts, and future shared
  Concentricity and finite-Arc Tangency requirements.
- Kept current endpoint-plus-bulge production state explicit; implementation and legacy
  migration remain pending, with no source code, tests, or Drawing behavior changed.

## Documentation — Arc contract and repository authority

- Documented the user-confirmed three-point Arc contract, exact opposite-endpoint pivot
  semantics, shared Circle/Arc foundation, and the separation between locked behavior,
  current endpoint-plus-bulge implementation, and the next open representation analysis.
- Recorded future Concentricity and finite-Arc Tangency architecture requirements as
  planned and unimplemented, including extensibility toward Ellipse, fillets, and
  Profile Arcs.
- Established the permanent collaboration rule that ChatGPT Chat is read-only and Codex
  is the sole repository change executor, subject to explicit scope approval and
  separate merge approval.
- Documentation only: no production behavior, source code, tests, configuration, or
  dependencies changed.

## Documentation — locked Arc product contract correction

- Corrected the central documentation to distinguish already locked Arc user behavior
  from the still-open internal derived-versus-persistent center representation decision.
- Recorded the outstanding Arc-center selection ownership and manual Constraints
  Coincidence gaps without claiming a product-code change; Concentricity and Tangency
  remain planned and unimplemented, and the accepted Circle checkpoint is unchanged.

## Drawing — Circle checkpoint and Arc reassessment documentation

- Added semantic-point inference parity for Circle center and the currently derived Arc center, durable persistent-point-to-derived-Arc-center Coincidence, and common partial-DOF point manipulation through constraint-aware geometric intent.
- Added production-layer regression coverage for manual Circle-center point-point Coincidence across the real Constraints command, pointer ownership, finite Line-body and endpoint drag, History commit, reverse Circle gestures, shared topology, and ordinary point-point controls. The earlier browser/video break-jump remains historical, is currently not reproducible, and has no proven root cause or incident-specific production fix.
- Documented Circle's accepted checkpoint and reopened the current Arc endpoint-plus-bulge/derived-center representation for common-architecture reassessment; no Arc representation change is implemented by this documentation update.
- Radius / Diameter is an implemented Constraints-panel operation backed by existing `CIRCULAR_SIZE` Dimensions (Circle Ø; Arc R). Concentricity and Tangency remain unimplemented.

## Drawing — accepted Circle, Arc, and circular Dimension foundation

- Added persistent diameter (Ø) Dimensions for full Circles and radius (R) Dimensions for Arcs through the shared solver, value-editing, and annotation-placement architecture; ordinary Dimensions also support the relevant persistent and derived curve semantic points.
- Refined Arc endpoint manipulation so the opposite endpoint is an exact pivot across full feasible travel, while retaining accepted rigid center drag and fixed-center free-case body/radius behavior.
- Fixed Circle body/radius manipulation so the center is an exact stationary pivot; a driving diameter can prevent radius motion without preventing an otherwise-free center drag.
- Fixed Dimension annotation drag cleanup so passive pointer movement cannot reposition a committed annotation after completion, cancellation, lost capture, or tool exit.
- Radius/Diameter Constraint, Concentricity, and Tangency remain planned and unimplemented.

## Drawing — Arc Stage 1 accepted

- Completed and browser-accepted three-point Arc authoring (Start → End → Form/Radius Point) with canonical endpoint `SketchPoint` references plus bulge persistence; center, radius, angles, signed sweep, P3, and the support Circle remain derived.
- Integrated finite Arcs with selection and directional Window/Crossing semantics, Point-on-Arc foundations, topology, deletion, History, persistence, and shared Drawing presentation; authoring reference/support geometry remains transient.
- Completed Arc center drag as whole-Arc translation and endpoint drag with geometric least-change selection of the remaining circular form degree of freedom under shared solver authority.
- Corrected Arc body/radius drag to the browser-verified radial behavior: the free-case derived drag-start center and endpoint angles stay fixed, both endpoint SketchPoints move, and bulge/signed sweep remains unchanged. Hard constraints project ideal endpoint targets through the shared component solver.
- Removed dead Circle/Arc helper APIs as targeted maintenance before the final radius behavior. Radius/Diameter Constraint, Concentricity, and Tangency remain unimplemented; circular-size Dimensions are now accepted as recorded above.

## Drawing — Circle Stage 1 accepted

- Completed and browser-accepted the semantic Center + Radius Circle workflow: P1 defines or reuses a persistent center `SketchPoint`, the live preview follows P2, and P2 commits one authoritative scalar radius without creating a persistent radius point.
- Integrated committed Circles with normal shared Drawing presentation, visible persistent center presentation, persistence, History, selection, hit testing, deletion cleanup, and directional Window/Crossing selection.
- Made persistent SketchPoints global snap candidates and added accepted Circle P1 acquisition for points, Line Midpoints, finite Lines, existing Circle circumferences through global Point-on-Curve semantics, applicable Alignment, and free placement.
- Added circumference-driven P2 acquisition of existing persistent points through the same global Point-on-Curve foundation; this is not Tangency and creates no duplicate point or persistent P2 point.
- Completed Circle center and circumference/body Direct Manipulation; body dragging changes the persistent radius about the free-case fixed center with no-jump radial grabbing through shared constraint machinery.
- Included Circle in the global Ctrl authoring bypass and shared Line/Profile/Circle geometry-authoring cursor policy. At Circle Stage 1 acceptance, Arc and the later circular Dimensions/Constraints remained unimplemented; Arc Stage 1 was subsequently accepted as recorded above.

## Documentation — global Drawing Presentation Standard

- Defined `PROJECT_MASTER.md` as the normative global authority for committed geometry states, interaction overrides, Authoring Preview, Inference, support/reference geometry, Constraints, Dimensions, Points, directional selection overlays, precedence, and explicitly tracked future decisions.
- Recorded the semantic pipeline from entity-specific freedom/relation derivation through shared presentation classification to geometry-specific SVG primitives, with Line as reference implementation rather than owner.
- Recorded the presentation standard before Circle Stage 1's later committed-presentation integration and final browser acceptance; the accepted current status is recorded above.

## Documentation — circular Drawing direction and placeholder status

- Corrected current documentation to match accepted code truth: the implemented Constraint set is Midpoint, Coincidence, Parallelism, Perpendicular, Horizontal, and Vertical; Concentricity, Tangency, and Radius / Diameter remain inactive, not-implemented choices.
- Recorded Circle — Center + Radius as the then-next planned Drawing geometry and the standalone three-point Arc order as Start → End → Form Point, including the decided Circle topology, radius-input, and directional-selection semantics.
- Recorded the global/shared Drawing architecture direction and the planned sequence for later Radius/Diameter Dimension, Radius/Diameter Constraint, Concentricity, and Tangency work without promoting any placeholder to implemented status.

## Drawing — directional box selection

- Added directional Line multi-selection in Drawing Select: left-to-right Window selection requires complete strict enclosure, while right-to-left Crossing selection includes enclosed, crossed, partly enclosed, and boundary-touching Lines.
- The transient box switches its visual treatment live when drag direction changes; selection commits on release, with an ordinary box replacing selection and Ctrl toggling qualifying Lines.
- Kept points outside independent box qualification and preserved click selection, Direct Manipulation, and the separate Dimensions interaction workflow.

## Drawing — accepted snap tuning

- Tuned Drawing snap areas for a less magnetic feel: Endpoint and Midpoint capture/release at 7/9 CSS px, while finite Line, alignment, and Point Reference use 5/7 CSS px.
- Parallel and Perpendicular now capture at 5 CSS px, release after leaving their 7 CSS px lateral client-space corridor, and can reacquire immediately on returning within capture range.
- Preserved Ctrl bypass, H/V arbitration, compatible positional composition, and zoom-consistent directional behavior; the resulting snap feel was accepted in real-browser validation.

## Drawing — Profile tool identity

- Renamed the current chained authoring tool from its legacy Line identity to Profile, changed its tool ID from `'line'` to `'profile'`, and preserved its interaction and commit behavior; the merged migration was subsequently browser-verified and accepted.
- Separated Profile workflow ownership from reusable straight-Line resolution and generic Drawing document mutation; committed geometry and serialization remain `type: 'line'`.
- Reserved Line for the separate standalone one-segment workflow that was subsequently implemented.

## Drawing — standalone Line tool

- Added the accepted standalone Line tool: P1 to P2 creates exactly one straight segment and completes without automatically chaining from P2.
- Normal activation returns to Select; persistent activation keeps Line active but fully resets each completed construction so the next click is a fresh independent P1.
- Reused Profile's neutral straight-segment foundations for inference, constraints, topology, presentation, and document mutation while keeping Profile's chained lifecycle and delayed commit boundary separate.
- Kept persisted geometry as ordinary `DrawingLineEntity` / `type: 'line'` data with no authoring-origin metadata, allowing existing selection, Direct Manipulation, Constraints, Dimensions, topology, and History systems to operate unchanged.
- The merged standalone Line tool was tested by the user in the real browser and accepted.

## Documentation and product-definition synchronization

- Established the expanded Roadmap as future-direction and feature-status authority, added collaboration working-rules navigation, and synchronized the central documentation workflow.
- Clarified the legacy chained `Line` authoring as the Profile foundation versus the then-planned standalone Line product, and recorded J as Joint and P as Pattern without presenting those future tools as implemented.
- Synchronized the separate Dimensions/Constraints architecture and the browser-verified Constraints selection workflows and implemented set, including the correction that Concentricity and Tangency are inactive placeholders and have never been implemented; retained Fix, Symmetry, Radius / Diameter, Angle, Length, and Distance as not implemented Constraints.
- Aligned current TB/W/S status and documentation authority without changing application behavior or promoting planned Construction, Puzzle, or 3D capabilities.

## Drawing — Line inference and transaction authority

- Made every chained segment a fresh Line interaction while preserving shared `SketchPoint` topology; manual restarts and continuations now use the same inference path.
- Separated Line direction authority from position authority and applied compatibility-before-priority across Endpoint, Midpoint, finite-Line, alignment, and Point Reference placement.
- Established direction authority remains stable during longitudinal pointer travel while compatible positional evidence is sought, and committed geometry is visible to inference in the same event.
- Preserved rapid consecutive Line commits with a transaction-owned, delayed/double-click-safe commit boundary.
- Added direction-aware Point Reference intersections and distinguished position-defining references from reference-only evidence.
- Browser verified that an active Parallel construction naturally acquires a compatible Perpendicular-derived Point Reference without sideways pointer movement.
- Unified transient and persistent semantic presentation paths for Midpoint and relation markers, while keeping persistence separate from live inference.

# Changelog

## Drawing — Stage 2 topology and solver readiness (accepted)

- Added one entity-definition boundary for persistent defining points, canonical solver
  variables, and entity-owned intrinsic equations, with topology and component/rank/DOF
  analysis consuming the shared metadata.
- Kept intrinsic equations distinct from persisted user Constraints and Dimensions, and
  retained the current Circle three-DOF and endpoint-plus-bulge Arc five-DOF models.
- Added semantic-point selection identity so a derived Arc-center hit no longer collapses
  into Arc-body selection while retaining the existing center Direct Manipulation target.
- Stage 2 was subsequently merged and browser-accepted; target Arc state was not part of that stage.

## Drawing — common Circular Support foundation (Stage 1 accepted)

- Added a representation-neutral resolved Circular Support contract for center, radius,
  and center identity; Circle now resolves through it, while current Arcs expose their
  derived support Circle without gaining persistent target-Arc state.
- Generalized the Circle-only solver scalar name and API to circular radius, and moved
  shared support-circle projection and radial-equation math behind neutral helpers.
- Kept current Arc endpoint-plus-bulge persistence, `arc-bulge` solver authority, finite
  directed-Arc behavior, Dimensions, and Direct Manipulation unchanged.
- Accepted Stage 1 after its automated foundation/regression/build validation and
  Mikael's real-browser verification of Circle and current-Arc creation, manipulation,
  endpoint-pivot, and circular Dimension behavior (Circle Ø; Arc R).

## V1.2 — TB + Wall Stabilization

- Added rectangular Wall authoring with W-A/W-B roles and shared TB-equivalent generation.
- Stabilized mixed multi-contributor panel composition, generated-profile reconciliation, projection lineage, and restore behavior.
- Completed per-connection tab control and release acceptance for the TB/Wall construction pipeline.

## Authority Step C

- Established `panelComposer` as the panel-composition authority and `FinalGeometry` as the downstream physical contract.
- Added mixed, single-tool, and legacy authority modes for production, restricted rollback, and oracle compatibility.

## V1.1

- Expanded SVG import/panel containment, Panel Manager, TB and S workflows, generated geometry, manufacturing compensation, preview, and export.

## Drawing — Stage 3 Arc representation cutover (accepted 2026-10-09)

- Replaced canonical Arc endpoint-plus-bulge state with persistent center, radius, endpoints, and CW/CCW orientation; finite geometry now resolves directly from that state.
- Added deterministic restore-boundary migration for legacy bulge Arcs, including stable persistent center points and legacy derived-center reference normalization.
- Added seven target Arc solver variables, two entity-owned radial equations, generic defining-point topology, and five-DOF rank coverage.
- Temporarily disabled Arc center, body/radius, and endpoint own-grip Direct Manipulation for Stage 4 rather than retaining the obsolete bulge runtime.

- Recorded Mikael's explicit Stage 3 approval on 2026-10-09 and the supplied Stage 3.6
  evidence: 24/24 Arc tests, 16/16 Chromium scenarios, 52/66 regression scripts with
  the same 14 known failures, and D1–D7, P1, R4 PASS; no new blocking regression reported.
- Synchronized canonical architecture and acceptance status across the central documents.
  Kept R1–R3 open and R5 Drawing Save/Reload unimplemented/outside Stage 3; preserved
  the endpoint-drag evidence discrepancy for Stage 4 verification. No code changed.
