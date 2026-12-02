# SVG Box Designer — Project History

## BOX lifecycle and Drawing dependency checkpoint — November 2026

- **November 26, merged #654.** TB authoring moved into a discardable draft. Cancel and Escape preserve both global history stacks. Export is blocked while the draft is open. [PR #654](https://github.com/glimman79/svg-box-designer/pull/654)
- **November 27, merged #655.** The user confirmed the Drawing-to-BOX mismatch and recovery behavior. A supported coordinate edit preserves Panel Manager approval. When a connection fails, its definition and History identity survive with a diagnostic, and compatible output remains available on the canvas. Repair can regenerate the blocked output from the accepted input. [PR #655](https://github.com/glimman79/svg-box-designer/pull/655)
- **November 27, merged #656.** The user confirmed mixed TB and Wall construction and export. The fix preserved terminal-run lineage when mixed panel composition clipped a run at a corner. The composition bug predated #655. [PR #656](https://github.com/glimman79/svg-box-designer/pull/656)
- **November 30, merged #657.** The user browser-tested and accepted the shared TB/W/S lifecycle. New groups, standalone connections and reopened History operations use one source-bound owner draft. Apply previews, OK is the acceptance boundary, and Cancel or Escape discards the draft with exact Redo preservation. [PR #657](https://github.com/glimman79/svg-box-designer/pull/657)
- **December 1, merged #658.** All six user browser checks passed on 2026-12-01 at `89f5e46326301d055936346ba42fda764cc26dee`. OK evaluates the latest TB/W/S authoring and accepts matching geometry with its definitions in one transition. Apply remains optional preview. [PR #658](https://github.com/glimman79/svg-box-designer/pull/658)

- **December 1, merged #659.** All six user browser checks passed on 2026-12-01 at `b1f17358316b0a6f0ca0c8868eaaa6a77186ddfc`. Each TB/W/S session owns its fixed A/B membership and shared settings after OK. History restores group-specific hover and selection, including attributable geometry and labels, shared edits, and whole-operation deletion. [PR #659](https://github.com/glimman79/svg-box-designer/pull/659) · [Construction transaction contract](docs/BOX_CONSTRUCTION_TRANSACTIONS.md)

- **December 1, merged #660.** Whole-Sketch History hover works in Drawing and BOX. BOX Select also highlights the working Sketch on the canvas. All four user browser checks passed on 2026-12-01 at `365ab7f1b5ae33a62fb590b3bf7165a86e7b0690`. [PR #660](https://github.com/glimman79/svg-box-designer/pull/660)

- **December 2, merged #661 at `5be1ec58ab19551558be69cb4a08f578cafa0a40`.** Each straight SVG import adds one finished Sketch, its derived BOX source and one History entry. BOX wheel and button zoom-out use Drawing’s model-space caps. User acceptance is outstanding. The user reported a seven-rectangle file rejected by the header restriction, and zoom-out acceptance has yet to be reported. [PR #661](https://github.com/glimman79/svg-box-designer/pull/661)

- **SVG compatibility and repair follow-up, pending user browser acceptance.** The user approved automatic joins for safe endpoint gaps up to 0.1 mm, changing the earlier decision to leave them open. Ordinary headers import with detached parsing. Remaining incomplete straight contours stay in the Sketch and receive a temporary canvas warning. Valid panels continue through the existing BOX projection and review. [Import contract](docs/MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md#unified-svg-to-sketch-import)

## Historical user acceptance findings after merged PR #649 (2026-11-25)

The user tested the global History/canvas corrections. Source hover, direct Sketch activation, interleaved entry order, and persistent zoom/pan behaved as requested. Further testing uncovered that TB1/TB2 created during one TB authoring session appear as separate top-level History entries; reopening a completed TB session does not expose OK; and a Driving Dimension change to an existing Sketch invalidates Panel Manager broadly and hides existing TB/W output rather than recomputing compatible panel/edge relationships.

**Approved requirements at that checkpoint.**

The user also approved a consistent Escape-to-cancel-tool/selection contract, red error markers with codes on failed dependent History operations, and warnings for incomplete panel candidates in Panel Manager. Subsequent accepted fixes and remaining warnings are tracked in the checkpoint above and the roadmap. [UI contract](docs/GLOBAL_WORKSPACE_UI_SPECIFICATION.md#approved-correction-target--history-groups-diagnostics-ok-and-escape-2026-11-25) · [Dependency contract](docs/MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md#approved-update-target--sketch-to-box-dependency-continuity-and-panel-manager-diagnostics-2026-11-25).

## Stage C.2 PR 5 — Corrections after acceptance of #648

Hands-on use after acceptance exposed hidden constructions, source-local History and unexpected refitting. PR 5 keeps the per-Sketch authority from #648, projects each current approved result onto the same canvas and records operation creation when the project accepts the edit. Source selection and hover preserve the Undo and Redo stacks. At that checkpoint, manual acceptance of these corrections was pending.

## Stage C.2 PR 4 — First native Drawing panel source (2026-11-24)

The earlier transfer deferral ended for closed Line profiles. The project owner now publishes each affected Sketch’s BOX projection with its Drawing edit. Selecting a construction source preserves the imported SVG and each other Sketch’s authored work. This introduces source-scoped review before the planned Stage E dependency repair work. The user accepted the six PR #648 scenarios.

## Stage C.2 PR 3 — Review of the Sketch editor (2026-11-24)

PR #646 merged explicit creation, Finish and reopening of multiple Sketches on a shared grid. After reviewing its controls, the user approved moving New Sketch and Open to the rail, putting Finish in the existing inspector layout and using History and geometry as direct routes to an editor. PR 3 binds those routes to the lifetime introduced in #645. A color identifies each reference in neutral Drawing. Only an open Sketch receives CAD interaction. Implementation and automated checks are complete for this slice. User browser acceptance is pending. [UI contract](docs/GLOBAL_WORKSPACE_UI_SPECIFICATION.md#current-sketch-controls-stage-c2-pr-3)

## Stage C.2 PR 2 — Explicit finish before BOX (2026-11-23)

PR #643 established global edit history. The user verified reversible navigation after #644, and #645 merged one permanent operation per Sketch. On November 23 the user narrowed the November 20 switching rule so a deliberate switch cannot interrupt Sketch editing. Finish Sketch now preserves the definition and returns to neutral Drawing. A subsequent switch occupies one history step. Restoration can still open BOX without recording another switch. This PR implements and tests the new behavior. User browser acceptance is pending. [Runtime policy](docs/SKETCH_OPERATION_FOUNDATION.md#editing-context)

## Stage C.2 PR 1 — Sketch operation foundation (2026-11-20)

Drawing member edits now maintain the existing Sketch operation through the shared project owner. Populated V2 documents enter with one current baseline definition per ordered Sketch. The existing global timeline restores each operation together with its Sketch. [Sketch operation contract](docs/SKETCH_OPERATION_FOUNDATION.md)

## Stage C PR 8 — Navigation policy revision (2026-11-20)

The user verified Line Undo/Redo on merged #643 and revised the November 9 policy for deliberate Drawing/BOX switches. PR #644 merged and the user verified both directions of workspace navigation on the shared timeline. Earlier entries below describe the policy in effect at their dates. At that checkpoint, permanent Sketch operations and Drawing-to-BOX transfer were deferred. [Contract and manual acceptance](docs/GLOBAL_HISTORY_CUTOVER.md)

## Stage C PR 7 — Global execution cutover (2026-11-19, in review)

Following the accepted TB/W/S continuation and numeric-input checks for #642, this branch connects both transaction adapters to a persistent project timeline. Accepted source replacement and changed Geometry Apply now have independently reversible results. Review on 2026-11-20 identified that the branch's BOX-only Clear contradicted the approved project-wide requirement. The correction gives both workspaces the same confirmation, preserves the session on Cancel and starts a canonical empty project on Clear Without Saving. Save and Clear awaits native saving. The bottom History row continues to navigate workflow groups. Post-merge browser acceptance for the cutover is pending. [Decisions and evidence](docs/GLOBAL_HISTORY_CUTOVER.md).

## Stage C PR 6 — Construction authoring (2026-11-19, review pending)

Following #641, the review branch groups construction assignments and their automatic definitions in one transaction. Baseline Chromium testing also identified a separately authored S continuation that had no independent Undo. [Evidence, local history behavior and manual acceptance](docs/BOX_CONSTRUCTION_TRANSACTIONS.md).

## Stage C PR 5 — BOX source, Panel Manager and manufacturing (2026-11-18)

After #637–#640, BOX source replacement and Apply use the shared owner and the
one-action history lifecycle. PM now records its local step after generation and
composition succeed. The existing 10-step BOX history retains source-free snapshots
and shares frozen output on capture. [Implementation and verification](docs/BOX_TRANSACTION_ADAPTER.md).

## Stage C PR 4 — Drawing transaction adapter (2026-11-18)

Following #637–#639, the review branch uses the shared owner as the baseline for each
accepted Drawing edit. A one-action project transition can be inspected and released
while the existing local Drawing stack continues to own Undo/Redo. This keeps a local
restore or BOX edit from leaving a stale project cursor.
[Design and validation](docs/DRAWING_TRANSACTION_ADAPTER.md).

## Stage C PR 3 — Pure global history core (2026-11-18)

After merged #637/#638, this task branch adds complete immutable project frames and a
pure synchronous transaction/history mechanism. An outer logical action produces one
Undo transition; rejected children/exceptions roll back the entire action. Traversal
returns exact stored frames with a combined 30-transition limit, preserving generated
authority without replay. [Design and evidence](docs/GLOBAL_HISTORY_CORE.md).
Review/acceptance is pending. No runtime cutover, permanent operations or Stage C
completion is claimed; existing local histories, import behavior and CAD acceptance
remain unchanged.

## Stage C PR 2 — Shared project owner (2026-11-17)

Following PR #637’s lossless capture inventory, the task branch moves Drawing and all
BOX authorities into one application-level owner. Direct adapters replace the old React
fields; synchronous Drawing access and existing local histories remain. Complete stored
generated authority restores without replay, and the inert TB/S write-back effect is
removed while existing domain-derived automatic sizing stays unchanged. [Design and validation](docs/SHARED_PROJECT_OWNER.md) records compatibility
and lifecycle limits. Review/user acceptance is pending; global history and permanent
operations remain deferred. No earlier CAD acceptance or Roadmap status is changed.


## UI-3 — Existing BOX History becomes one shared region (2026-11-13)

The user's clarification supersedes any plan for an additional bottom timeline: reuse
the existing BOX History row, preserve its working workflow navigation and expose the same
region in Drawing. `App` now owns its stable presentation outside both workspace grids;
Drawing's old separate message row is removed. The original BOX buttons and handler remain.
Drawing shows an empty availability message, without inferred geometry or Undo operations.

Chromium checks cover the stable region/track and workspace instances, real PM/TB/W
navigation, retained tools/geometry/Redo and scroll context, plus all 18 requested layouts.
Ten new screenshots were opened and visually inspected. [UI-3 validation](docs/UI3_UNIFIED_CONSTRUCTION_HISTORY_VALIDATION.md) records all checks.
Implementation/browser checks are complete; user acceptance and separate merge remain pending.
Permanent operations, global Undo/Redo, native persistence, dependencies and UI-4 are deferred.
Existing UI-1/UI-2/UI-2.1/CAD evidence and A–G stage statuses are preserved.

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


## 1. Purpose and Scope

This document answers: what happened, why important architectural decisions were made, which regressions changed understanding, and how SVG Box Designer reached its current baseline.

It is selective history, not a commit diary or the current architecture specification. `PROJECT_MASTER.md` records current product and architecture truth, while `ROADMAP.md` owns agreed future direction, feature status, and open future design. `CHANGELOG.md` remains the completed-change record. Current implementation conflicts are resolved against the Master and code; future-direction conflicts are resolved against the Roadmap.

Status labels have the meanings defined in `ROADMAP.md`. Detailed B3.x reports and diagnostics are **[HISTORICAL]** evidence; their proposals do not automatically remain current.

## 2. Current Position at a Glance

- **Current accepted release:** v1.2 — TB + Wall Stabilization
- **Semantic version:** `1.2.0`
- **Locked commit:** `e787eb5b1f3ff530fbae9292d56ec4a1da0e2ba2`
- **Official release tag:** `v1.2.0`
- **Acceptance result:** B3.23 concluded that Wall was stable enough to leave stabilization.
- **Current development position:** substantial solver-backed 2D Drawing development followed v1.2. Profile, standalone Line, directional Window/Crossing selection, Circle Stage 1, and Arc Stage 1 are merged, browser-verified, and accepted; a shared ProjectDocument remains later cross-module work.

### September 2026 Profile tool identity migration

The continuing straight-segment authoring workflow was renamed from its legacy Line tool identity to Profile without changing behavior. Profile workflow state and delayed commit ownership were separated from reusable Line-segment geometry and generic document mutation. Persistent geometry remained Line-based, and the tool ID changed from `'line'` to `'profile'`, freeing the Line tool name for the future standalone one-segment workflow. The migration was merged in #544 and subsequently verified successfully and accepted by the user in the real browser.

### September 2026 standalone Line implementation and acceptance

The neutral straight-segment infrastructure prepared by the Profile migration was then reused for the separate standalone Line workflow. The implementation merged in #546: Line accepts P1 and P2, commits exactly one straight segment, and completes rather than continuing from P2; persistent activation starts each subsequent construction from a fresh independent P1. Profile remains the chained workflow. Both authoring paths create ordinary `DrawingLineEntity` / `type: 'line'` geometry without authoring-origin metadata, so downstream topology, Constraints, Dimensions, selection, and Direct Manipulation share the existing geometry systems. The user subsequently tested the implemented Line tool in the real browser, reported that it worked well, and accepted the milestone.

### September 2026 directional drag-box selection acceptance

Directional Drawing drag-box selection merged in PR #551 at main commit
`a91f794333d49935f3743116286f679fc025550a`. Left-to-right Window selection accepts only
strictly enclosed Lines, while right-to-left Crossing selection also accepts partly
contained, crossed, and boundary-touching Lines; the mode changes live with direction.
An ordinary box replaces selection and Ctrl toggles qualifying Lines through the common
selection system. The accepted scope is Line-only rather than independent point box
selection. Mikael tested the merged interaction in the real browser, reported “det
fungerar bra,” and accepted it.

### September 2026 equivalent-demand browser failure and policy correction

The browser trace after #518–#520 showed frame 345 correctly detecting and accepting compatible Parallel, Perpendicular, and Point Reference channels and presenting Parallel alone. The click then began a fresh chained segment at frame 346. Multiple Parallel references, a Perpendicular reference, and Point Reference produced essentially the same candidate point at about 8.4169 px, while Y alignment was about 4.6948 px and generic angular intent reported 45°. Because each semantic family was independently outside its 8 px acquisition threshold and the new segment intentionally had no hysteresis, alignment won with all direction channels null. Thus the first incorrect stage was candidate acquisition, before Line resolution or presentation: equivalent geometric evidence was still arbitrated as unrelated family candidates.

The same investigation found a distinct persistence cause. #518–#520 deliberately forwarded every accepted Parallel and Perpendicular ID to `appendEntityToActiveSketch`, which created both constraints in one transaction. Repeated authoring therefore produced multiple real persistent Perpendicular constraints and markers; rendering was accurately showing stored semantics. The policy was superseded: detection remains plural, but normalized unoriented direction demands are grouped before composition, presentation, and automatic persistence. A compatible alignment can admit a fresh equivalent direction group through the existing release band, avoiding a family-specific radius or winner rule. Deterministic representation selection prefers Parallel within an equivalent group, so the click persists Parallel only; a lone Perpendicular is unchanged. Existing documents are not rewritten.

### 2.10 Direction authority and viewport candidate correction (post-#524; pending browser acceptance)

Browser evidence after #524 proved that start incidence was not the governing distinction. The earliest incorrect direction stage was channel acquisition: `chooseParallel` and `choosePerpendicular` independently promoted equivalent observations, after which Line resolution, transient presentation, and minimal persistence each applied overlapping policy to the same pair. This made two geometrically redundant relations simultaneous authoring authorities even though persistence later discarded one.

The authority model now keeps raw detection plural but selects exactly one non-axis Line direction authority before endpoint composition. Equivalent Parallel and Perpendicular observations use Parallel as the deterministic authority representative; a lone Perpendicular remains fully functional. Hard Endpoint/Midpoint/finite-Line targets retain independent position ownership. The start-incident rejection and persistence-time equivalent-demand minimizer were superseded and removed rather than expanded.

The visibility investigation found a separate earliest error in candidate generation: Line direction candidates always used the full resolved sketch, but X/Y and point-reference candidates were created only from reference points inside `viewBox`. A visible Line could therefore introduce a competing positional construction that vanished solely because panning excluded its endpoint. Candidate membership now comes from the complete committed sketch; screen-space distance remains the acquisition measure. This gives manual restart and continuous authoring the same model and makes translated viewport states semantically invariant.

## 3. Timeline Summary

| Era | Problem | Decision/change | Result and current relevance |
|---|---|---|---|
| Foundation / v1.0 core | Imported SVG geometry needed reliable topology and a safe downstream pipeline. | Build panel/contour detection, generated geometry, FinalGeometry, and derived manufacturing stages. | Established the current authority separation. |
| v1.1 | Panel Manager/import workflows and containment needed stabilization. | Stabilize PM, holes/nested panels, TB/S side behavior, Finish cleanup, and fixtures. | Created the practical authoring baseline for later TB/W work. |
| TB stabilization | Legacy identity and whole-panel outputs obscured ownership and mixed composition. | Migrate to native TB, edge-local profiles, relationships, panelComposer, and fail-closed authority. | Produced reusable physical-ownership architecture. |
| Mixed authority | More than one tool needed to contribute safely to a panel. | Register contributors, distinguish `REPLACES`/`REFERENCES`, compose generically, and gate authority atomically. | Enabled supported mixed TB/W/S panels without tool priority. |
| Wall introduction | W needed TB-compatible physical behavior with its own workflow and safe orientation. | Define W authoring, inherit unambiguous TB panel-role evidence, and reuse the finger-joint generator under native W identity. | Delivered rectangular Wall while preserving TB behavior. |
| Reconciliation | Composition could change final segments while generator metadata still described pre-composition projections. | Add explicit projection lineage and generic post-composition reconciliation before packaging. | Preserved semantic authority across supported mixed topologies. |
| Tab regression | Shared W/TB UI work accidentally shared setting behavior. | Restore each connection's independent width and test coexistence/isolation. | Locked the lesson that shared UI does not imply shared setting ownership. |
| v1.2 / B3.23 | Wall required product-level stabilization and acceptance. | Validate authoring, geometry, composition, reconciliation, manufacturing, history, and per-connection controls. | v1.2 became the locked TB + Wall baseline. |
| Post-v1.2 Drawing | Drawing needed durable topology and semantic, editable geometry rather than display-only SVG. | Add SketchPoints, solver-backed dimensions/constraints, inference, Direct Manipulation, Drawing History, and shared marker derivation. | Drawing is implemented and active; later Line work separated direction, position, evidence, and commit ownership. |

## 4. Foundation and v1.0 Core

### 4.1 Import and topology foundation

**Problem:** User SVGs contain separate contours, holes, nested panels, open chains, and other topology that cannot be treated as unrelated paths.

**Decision/change:** The importer developed explicit edges, closed panel contours, inner contours, containment, and topology diagnostics. Panel Manager supplied per-panel thickness and a gate before construction workflows.

**Result:** Imported/resolved geometry became a useful stable base for Box / Construction. It also provides reusable topology concepts for future shared geometry, although it is not a parametric sketch model.

**Why it matters:** Future Drawing and Puzzle should extend shared document identity around this foundation rather than rewrite working import and panel containment.

### 4.2 GeneratedGeometryItem and FinalGeometry separation

**Problem:** Tool-specific applied geometry and downstream compensation risked multiple geometry models and destructive mutation.

**Decision/change:** Native `GeneratedGeometryItem[]` became the generated runtime representation. FinalGeometry became the tool-neutral resolved 2D handoff; ManufacturingGeometry became a fresh derived working copy.

**Result:** Preview/export and manufacturing no longer need to understand TB/W/S workflow history to obtain final contours.

**Why it matters:** FinalGeometry remains downstream 2D authority, while generated metadata and manufacturing workspaces cannot become competing geometry sources.

### 4.3 Manufacturing pipeline formation

**Problem:** Profile, clearance, and kerf compensation needed predictable ordering without mutating design intent.

**Decision/change:** Manufacturing processing was ordered as Profile Offset → Tap Clearance → Slot Clearance → Kerf, with preview and manufacturing export consuming the derived result.

**Result:** Design geometry and temporary manufacturing compensation have separate ownership.

**Why it matters:** New tools must join the common FinalGeometry/manufacturing handoff rather than create tool-specific physical pipelines.

## 5. v1.1

**[HISTORICAL]** v1.1 stabilized the practical PM/importer workflow:

- panel/hole containment and panels nested inside holes;
- simplified Panel Manager interaction;
- unified TB and S side-panel handling;
- removal of duplicate basic/diagnostic UI;
- cleaner tool labels and corrected TB label identity;
- Finish cleanup;
- import fixtures and regression tests.

**Problem:** The early interface and geometry classification needed a reliable baseline before broader connection work.

**Result:** v1.1 established stable imported panels and authoring workflow behavior on which TB authority and Wall were later built.

**Why it matters:** Panel/hole containment and Finish behavior are not temporary B3 experiments; they are inherited baseline capabilities.

## 6. TB Stabilization and Authority Evolution

### 6.1 Native TB identity migration

**Problem:** Historical E terminology and compatibility types obscured TB's production identity.

**Decision/change:** Production IDs, connections, geometry, diagnostics, and parsing migrated to native `TB`; legacy E connection and AppliedE compatibility paths were removed in stages.

**Result:** TB became a clear native tool/contributor rather than an alias layered over the old domain.

**Why it matters:** New family variants should extend TB identity without reintroducing a parallel legacy engine.

### 6.2 Edge-local generated profile ownership

**Problem:** Whole-panel generated carriers could show changed contours but could not reliably say which operation owned each replaced source edge or profile segment.

**Decision/change:** Generator-authored edge-local profiles, taps, projections, and stable lineage were introduced. TB corner and terminal behavior was corrected around local source edges.

**Result:** Relationships could express physical ownership per source edge, and contributor output could be composed without one tool editing another's whole panel.

**Why it matters:** Edge-local provenance underpins `REPLACES`, reconciliation, Profile Offset, Tap Clearance, and future contributor extensibility.

### 6.3 panelComposer

**Problem:** Multiple edge contributors needed one coherent panel boundary, including valid intersections at adjacent supports.

**Decision/change:** `panelComposer` assembled unchanged source traversals and registered replacement contributions into a complete candidate with deterministic junctions and segment lineage. Tolerance/idempotence work stabilized repeated packaging and corner resolution.

**Result:** Physical boundary composition moved to a contributor-neutral owner.

**Why it matters:** Contributor-specific downstream patching is no longer the acceptable model; new panel tools must adapt to the generic contract.

### 6.4 Single-tool authority

**Problem:** A composed candidate could not become production authority until it was proven equivalent to the legacy generator output and safe downstream.

**Decision/change:** Shadow composition and differential diagnostics first produced non-authoritative candidates. Proven single-tool panels were then promoted behind authority selection.

**Result:** Migration was evidence-driven and fail-closed instead of a wholesale rewrite.

**Why it matters:** Future authority changes should follow the same shadow/proof/promotion discipline and preserve locked output.

### 6.5 Mixed authority and relationship semantics

**Problem:** TB and S could affect different edges of one panel, but coarse mixed-tool rejection and whole-panel carriers prevented safe composition.

**Decision/change:** Contributor registration was generalized; relationship indexing distinguished:

- `REPLACES` — exclusive ownership of a physical source edge;
- `REFERENCES` — dependency without replacement ownership;
- `CREATES` — ownership of new physical features such as slot cutouts.

S-B `REFERENCES` was deliberately fixed to the original imported/source edge. Same-edge multiple replacements remained conflicts with no tool priority.

**Result:** Valid mixed cohorts could compose, while contradictory ownership failed closed.

**Why it matters:** These semantics prevent accidental last-writer wins and allow future contributors to share authority infrastructure.

### 6.6 Restore-safe, project-atomic authority

**Problem:** Partial promotion, silent legacy fallback, or recomposition during restore could change historical project meaning.

**Decision/change:** Authority selection became project-atomic and fail-closed. Snapshots recorded the selected composition model, and restore reinstated stored generated output without reselection. Legacy projects migrate only on fresh Apply.

**Result:** A failed candidate cannot install partial geometry, and an old snapshot does not silently acquire new runtime behavior.

**Why it matters:** Future ProjectDocument migrations must preserve this historical-meaning rule.

## 7. Wall Introduction and Stabilization

### 7.1 Architecture analysis and role contract

**Problem:** Early Wall discussions risked inventing an independent corner restriction or deriving roles from incidental geometry. A visible mouse-hole symptom required a physical explanation.

**Decision/change:** Wall analysis concluded that local same-role corner combinations were not themselves the governing restriction. A complete W connection instead required one A and one B on distinct panels and inherited orientation from unambiguous, complete TB panel-role evidence.

**Result:** Ambiguous evidence fails closed; absent or non-distinguishing evidence does not justify arbitrary role rewriting.

**Why it matters:** The current rectangular mouse-hole prevention is a locked orientation/terminal result, not permission to ban arbitrary corner combinations or infer future assembly angles from paths.

### 7.2 W authoring workflow

**Problem:** Wall needed a real production session flow rather than placeholder labels: selection order, complementary roles, connection completion, auto-progression, Finish, and History all had to agree.

**Decision/change:** Native W connection/group authoring was introduced. Completing a W pair auto-created the next placeholder; Finish removed an unused trailing connection. Session progression, role normalization, Apply validation, and History integration were corrected through focused diagnostics.

**Result:** W became a usable grouped workflow rather than a geometry-only experiment.

**Why it matters:** Future variants must preserve group isolation and browser session behavior, not only output paths.

### 7.3 Shared TB-equivalent physical generation

**Problem:** A separate Wall generator would risk geometry drift and duplicate solved TB behavior.

**Decision/change:** W retained native identity but became an adapter over the proven shared finger-joint generation path. Differential fixtures established exact TB/W physical equivalence after identity normalization.

**Result:** W inherited established terminal/tap behavior, including rectangular mouse-hole prevention, without erasing W semantics.

**Why it matters:** TB/W should remain tool families that share infrastructure; angle-aware work should not fork unrelated permanent engines.

### 7.4 Downstream stabilization

**Problem:** Real browser sequences exposed carrier identity, orientation, and downstream differences not fully reproduced by isolated fixtures.

**Decision/change:** Production-path captures and differential diagnostics traced authored state through generation, authority, FinalGeometry, manufacturing, and restore. Multi-contributor carrier identity, W profile authority, and same-role orientation were corrected at their owning stages.

**Result:** Supported W-only and mixed TB/W states reached the common authority/manufacturing pipeline consistently.

**Why it matters:** Browser failures must be reproduced through production state; fixture-only speculative fixes are unsafe.

## 8. Reconciliation and Projection Lineage

### 8.1 The post-composition seam

**Problem:** Composition could correctly move, reverse, split, or eliminate final segments at contributor junctions while generator-authored profiles still referred to original projections. Downstream Profile Offset or Tap Clearance could then see stale or missing semantic targets.

**Decision/change:** The architecture separated immutable generator metadata from derived post-composition mapping. Reconciliation was assigned to a generic stage after composition and before authority packaging—not to generators, tool adapters, manufacturing, or FinalGeometry guessing.

**Result:** Physical geometry and semantic lineage acquired distinct owners.

**Why it matters:** Contributors remain isolated, and mixed behavior can be repaired generically without changing stable physical contours.

### 8.2 Projection lifecycle and nonphysical lineage

**Problem:** Some terminal inverse-pair projections are meaningful generator lineage but do not survive as physical final segments. Treating them as silently missing looked like corruption.

**Decision/change:** Projection lifecycle tracing identified these cases and recorded explicit nonphysical disposition instead of fabricating geometry or dropping identity without explanation.

**Result:** Reconciliation can distinguish preserved/remapped/reversed physical projections, zero-length semantics, and supported deliberately nonphysical terminal lineage.

**Why it matters:** A semantic record need not be a physical contour segment, but its disposition must be explicit and validated.

### 8.3 Generic reconciliation implementation

**Problem:** Tool-specific fixes would not scale from TB/W to mixed TB/W/S or future contributors.

**Decision/change:** A pure contributor-neutral reconciliation service mapped profile projections to composed candidate segments using stable panel/source-edge/operation/profile/element/projection identity, orientation, and coverage evidence.

**Result:** Missing, conflicting, or ambiguous mappings became blocking diagnostics. Split/coalesced states could be represented but remained blocked where current consumers lacked support.

**Why it matters:** v1.2 claims supported composition topologies, not every theoretical split/coalesced case.

### 8.4 Authority and packaging integration

**Problem:** A correct standalone reconciliation service would not protect production unless authority selection required it and packaging carried its result.

**Decision/change:** Reconciliation was wired into the authority → packaging pipeline. Only reconciled candidates could become composed authority; downstream diagnostics ran against the complete project candidate set.

**Result:** Semantic completeness became part of project-atomic authority selection rather than an optional diagnostic.

**Why it matters:** Future tools cannot bypass reconciliation merely because their physical candidate looks visually correct.

## 9. Important Regressions and Fixes

### 9.1 Mixed clearance projection remapping

**Problem:** Mixed composition exposed clearance projections whose final target or orientation no longer matched generator-stage metadata.

**Fix:** Projection matching/remapping and lifecycle traces were corrected before the generic reconciliation integration.

**Lasting lesson:** Metadata/authority defects should be fixed at the generic mapping seam without changing already-correct physical geometry.

### 9.2 Multi-contributor carrier collision

**Problem:** Combined TB/W generated carriers could collide in identity/discovery, producing browser-versus-test divergence downstream.

**Fix:** Carrier identity/discovery was corrected, and diagnostics were expanded to inspect complete production batches.

**Lasting lesson:** Multi-contributor authority must be validated project-atomically; isolated carriers do not prove a real browser Apply sequence.

### 9.3 Wall role, orientation, and session regressions

**Problem:** Wall initially showed incorrect orientation, incomplete-placeholder Apply behavior, and session/history progression defects.

**Fix:** The owning stages were separated: authoring normalized roles, validation ignored only the legitimate active trailing placeholder, shared generation produced TB-equivalent geometry, and History captured W group state.

**Lasting lesson:** Similar visual failures may originate at different layers; diagnose the first incorrect stage.

### 9.4 Per-connection Tab regression and restoration

**Problem:** During W Tab-control parity, shared control/synchronization behavior caused connection widths to act as though they had shared ownership. This contradicted the requirement that distinct TB/W connections and finished groups keep independent values.

**Decision/fix:** W retained the same compact control behavior as TB, but each connection's `fingerWidthMm` and manual state were restored as independent properties. Regression coverage established that different widths coexist and later edits do not change completed groups.

**Result:** v1.2 shipped with per-connection Tab/finger width restored.

**Why it still matters:** **Shared UI implementation does NOT imply shared setting ownership.** TB and W may share a control or geometry implementation while every connection retains its own value.

## 10. v1.2 Release

### 10.1 Accepted scope

**[HISTORICAL][ACCEPTED / LOCKED at release]** v1.2 retained stable TB and accepted rectangular Wall/W stabilization, including:

- Wall A/B normalization and mouse-hole prevention/orientation;
- shared TB/W finger-joint semantics and supported mixed composition;
- fail-closed same-edge replacement ownership;
- generic post-composition reconciliation and explicit nonphysical projection lineage for supported topologies;
- per-connection TB/W Tab widths and finished-group isolation;
- W compact thickness/Tab control parity;
- supported FinalGeometry/manufacturing behavior;
- History, Undo/Redo, workflow state, and snapshot compatibility.

### 10.2 B3.23 acceptance

**Problem:** Technical implementation alone did not establish that Wall could leave stabilization.

**Decision:** B3.23 evaluated the accumulated authoring, geometry, authority, reconciliation, downstream, per-connection, and workflow evidence and accepted Wall as stable enough to leave stabilization.

**Result:** Commit `e787eb5b1f3ff530fbae9292d56ec4a1da0e2ba2` became the locked v1.2 baseline, with official tag `v1.2.0`.

**Why it matters:** Future work begins from this compatibility boundary. It must not reopen solved rectangular TB/W architecture solely because another design appears cleaner.

### 10.3 Known release limitations

- S remained incomplete beyond its current planar behavior.
- Reconciliation did not claim every theoretical split/coalesced topology.
- J (Joint) and P (Pattern) remained future-facing rather than implemented tool libraries.
- No parametric Drawing, Puzzle generator, assembly-angle model, ProjectDocument, or static 3D assembly preview existed.

## 11. Post-v1.2 2D Drawing Development Era

This era is post-release development; it does not rename the v1.2 Box baseline or assert a later release.

### 11.1 Topology, dimensions, and solver authority

**Problem:** Early Lines with embedded endpoint coordinates could not express shared connectivity or durable semantic references. Dimensions and dragging risked becoming destructive coordinate edits.

**Decision/change:** Drawing introduced `DrawingSketchPoint` identity and Lines referencing point IDs, stable ordering, schema migration, typed dimensions, equation/Jacobian component solving, rank/degree-of-freedom analysis, and solver verification. Driving and Reference roles separated intent from derived measurement; Point-to-Point/Origin, Point-to-Line, Line-to-Line distance, and Line-to-Line angle support grew incrementally.

**Result:** Direct Manipulation was routed through the component solver, allowing connected and constrained geometry to propagate rather than bypassing constraints. Solver null-space projection also enabled semantic Line states (`FREE`, `CONSTRAINED`, `FULLY_LOCKED`) instead of inferring state from superficial constraint counts.

**Why it matters:** SketchPoint topology and solver results, not endpoint mutation or paint state, are Drawing authority.

### 11.2 Inference became semantic architecture

**Problem:** A snap winner had initially served too many roles: cursor position, connectivity, semantic relation, and guide rendering. Improving one inference could erase another or leave stale display state.

**Decision/change:** Line authoring evolved toward separate position, topology, semantics, and presentation channels, with Ctrl as a raw-override layer. Endpoint, finite-Line, X/Y, H/V, angular, Parallel, Perpendicular, Midpoint, and point-derived 90-degree references were added/refined. Accepted automatic relations commit with Line creation in one Drawing History transaction.

**Result:** H/V became first-class, exclusive axis intent. Parallel gained a normalized direction equation and paired markers. Perpendicular gained a normalized dot-product equation and presentation at shared points or infinite-support intersections, including separated support gaps and dynamically flipping marker sides. Coincidence gained Point→Point and Point→support-Line variants, the latter preserving slide freedom.

**Why it matters:** One effective position is compatible with more than one semantic truth. Priority is for incompatible positional alternatives; compatible semantics must survive together.

### 11.3 Floating Constraints workflow

**Problem:** Manual constraint creation needed predictable target selection without turning selection or panel UI state into geometry edits.

**Decision/change:** A movable, non-modal Constraints panel was added with a centralized applicability authority. The catalog deliberately exposes future entries as disabled while enabling only implemented/applicable Midpoint, Coincidence, Parallelism, Perpendicular, Horizontal, and Vertical choices. Panel-open selection accumulates without Direct Manipulation; apply clears targets but keeps the panel open; Esc closes and restores Select behavior.

**Result:** Visible catalog scope is no longer confused with implemented constraint scope, and UI-only OK/Esc behavior does not pollute History.

### 11.4 Midpoint and the shared-presentation lesson

**Problem:** Several Midpoint preview attempts passed render/state tests yet failed the visible browser interaction. Preview was too closely coupled to cursor-local state, accepted snap and preview state became desynchronized, and the existence of SVG nodes did not prove visible placement.

**Decision/change:** Automatic Midpoint was retained as a first-class Point+Line semantic constraint, while its transient preview was changed to reuse the already-working persistent Midpoint marker placement/layout authority.

**Result:** Browser testing accepted automatic Midpoint snap, visible transient `—□—`, and stable placement across the click: the same layout is transient before commit and persistent afterward, with styling rather than geometry changing.

**Lasting lesson:** Where practical, the same semantic relation must derive the same marker/support geometry for transient and persistent states. Preview and persistent markers must not be unrelated visual implementations. Browser acceptance is authoritative; render output alone does not prove user-visible behavior.

### 11.5 Parallel preview success and coexistence failure

**Partial success:** Parallel transient `II` was derived using the persistent Parallel marker layout principle. Browser testing confirms that automatic Parallel and its preview work while Parallel remains active alone.

**Failed/partial coexistence fix:** Investigation found branches in `resolveLineEffectivePoint` that populated one of `parallelLineId` and `perpendicularLineId` while clearing the other. Changes allowed both IDs to coexist and revalidated both semantics against final effective geometry. Automated tests reported coexistence, and the Parallel preview work succeeded.

**Browser result:** When a live authored Line has active Parallel and is moved until compatible Perpendicular becomes valid, Perpendicular activates but Parallel itself stops functioning; the Parallel preview disappears because its semantic relation was lost. This is not a preview-only defect.

**Architectural lesson:** **metadata coexistence != live geometric coexistence.** Synthetic states carrying both IDs cannot prove that the pointer-move resolver computed one geometry satisfying both. The next investigation must trace whether a positional Perpendicular winner first changes effective geometry and only then causes a legitimate Parallel truth-check to reject the old relation. That is a hypothesis, not yet proven. Compatibility may need to participate before or during effective-point resolution, while genuinely incompatible reference directions still require arbitration.

**Compatibility-before-priority completion (pending browser acceptance):** A production-path regression subsequently reproduced the missing case: a point-reference construction could win the singular position before compatible Parallel and Perpendicular channels were resolved, bending the authored endpoint away from their shared direction and causing final truth validation to discard both Line relations. Parallel candidates now carry their actual reference endpoints, and Line effective-point resolution compares nondegenerate reference directions before soft positional priority. Compatible requests project the pointer once onto their common unoriented direction; incompatible requests, exact point/finite-Line authorities, H/V, and Ctrl retain their existing arbitration. This is implemented and regression-covered, but is not browser-accepted or locked.

**Global Line acceptance completion (pending browser acceptance):** The pair-specific common-direction gate was replaced by Line-specific geometric direction demands. The position-composition pass can combine an acquired semantic direction with a point-reference construction support without inspecting a named inference pair, freezes one endpoint, and only then derives all true Parallel/Perpendicular semantics from actual target-Line geometry. A production-path regression covers Parallel acquired with Point Reference as positional winner and no acquired Perpendicular through presentation, click, and persistent constraint creation. Automated tests pass; real-browser acceptance remains outstanding.

**Hard-position semantic-authority correction (pending browser acceptance):** A later Endpoint diagnostic showed why a hard positional winner must never be interpreted as the semantic allow-list: Endpoint correctly froze topology and coordinates while independent direction channels remained acquired. The remaining hard-position branch still contained obsolete family-specific semantic preselection (including Midpoint-only Parallel handling), even though final acceptance subsequently revalidated channels. That preselection was consolidated away. All positional branches now hand one frozen endpoint to the same normalized direction-demand evaluator, which retains each acquired Parallel/Perpendicular demand true of the authored vector and rejects each false demand independently. Continuous-chain regressions establish that the preceding Line remains discoverable through its shared endpoint and may supply Perpendicular while an older Line supplies Parallel in a 90°/90° chain. Equivalent direction demands are normalized for geometry without turning point-reference construction presentation into an extra persistent constraint. Automated tests are not browser acceptance; the reported real interaction remains pending user verification.

**Frame 457→458 acquisition correction (pending browser acceptance):** Browser diagnostics then proved the next first failure was earlier than Line acceptance. Frame 457 carried Parallel, Perpendicular, Point Reference, and Y-alignment channels and resolved compatible direction semantics. On frame 458, Y-alignment entered its acquire window while the two direction projections were about 12.13 px from the pointer—beyond their 11 px release thresholds. `chooseParallel` and `choosePerpendicular` consequently released both channels before Line resolution, leaving an alignment-only result even though the raw candidates still existed. This was not alignment arbitration explicitly clearing direction channels and could not be repaired downstream. Acquisition now normalizes retained direction and alignment candidates into direction/coordinate requirements: a direction beyond its independent release radius survives as a non-positional acquired channel only when those requirements have one valid forward composition. The alignment can still own `snap.type`; incompatible combinations still release. This is a general requirement-composition rule, not a Parallel+Y-alignment exception.

**Frame 405/406 presentation correction (pending browser acceptance):** A later browser trace established a different first incorrect stage. Acquisition already contained Parallel and Perpendicular, compatible direction composition was used, and final semantic truth contained both reference IDs, but transient presentation called the same equivalent-demand representative selector used by minimal persistence. It therefore hid Perpendicular as redundant even though redundancy was only a storage decision. Live presentation now projects every accepted semantic relation; the transaction-scoped persistent selector still omits a redundant Perpendicular when Parallel represents the same stored degree of freedom. This is relation-plural rather than a named pair rule: geometric equivalence remains available for compatibility and persistence but cannot erase semantic identity or live feedback. Parallel remains a ray/direction authority with pointer-controlled length, not a unique point. Automated coverage is not browser acceptance.

**Manual-restart/continuation equivalence audit (pending browser acceptance):** A production-path A/B comparison used the same committed geometry, start SketchPoint, and pointer for both a manual Line restart and automatic continuation. It found no difference through raw candidates, acquired channels, effective geometry, semantic truth, transient presentation, or minimal persistence for either of the next two Lines. Point Reference was also topology-derived in both paths. The audit did uncover a dormant legacy resolver input and branch: the workspace looked up the previous chained Line's axis constraint, and a later fallback could convert Perpendicular-to-that-Line into H/V. Ordinary production snaps with acquired direction channels resolve earlier, so this branch was not proven to cause the reported browser behavior and no such root-cause claim is made. The history-dependent branch and input were nevertheless removed so legacy/non-production snap shapes cannot create a distinct chained inference mode. Continuation still reuses the committed endpoint SketchPoint and retains previous-Line identity solely as workflow metadata. Automated tests do not establish browser acceptance; a browser trace is still required to locate any actual divergent stage in the reported interaction.

**Start-topology acquisition correction (pending browser acceptance):** The next production-path reproduction proved that ordinary Perpendicular candidate generation considered every committed Line, including the immediately incident Line at the current new Line's `startPointId`. It acquired that candidate independently before direction grouping; grouping then correctly found it geometrically equivalent to an acquired Parallel against another Line, but incorrectly promoted both to live authoring authorities. Candidate generation now annotates incidence from stable SketchPoint topology, and channel acquisition rejects only an equivalent start-incident Perpendicular when a non-start Parallel has already supplied that direction. First-corner Perpendicular remains valid without Parallel, and non-start/free-end target Perpendicular remains compatible with Parallel. The rejected relation is absent before semantic finalization and presentation, and diagnostics report its reference identity and rejection reason. This applies equally to continuation and manual restart because no chain-history identity participates. Automated coverage is not browser acceptance.

**Selected-authority handoff correction (pending browser acceptance):** Frames 344–348 established that acquisition had already selected Parallel as the sole non-axis direction authority while Endpoint correctly owned position, but `lineResolution` then reconstructed semantic truth from acquired channel shapes. That was a second, overlapping authority-selection mechanism: the selected authority metadata itself was not the validation input, so losing the channel representation also lost Parallel before presentation and persistence. Direction authority now carries stable reference-Line geometry into resolution. The single final-geometry check tests the exact Endpoint/Midpoint/finite-Line result against that selected authority, accepts only the selected relation when compatible, and reports an explicit incompatibility reason otherwise. The hard position is never projected or moved. The obsolete plural-channel semantic rediscovery in `acceptedDirectionalRelationsAt` was removed; presentation and persistence consume the resulting accepted interaction. Automated coverage includes the acquire→Endpoint→topology reuse→Parallel commit production path and is not browser acceptance.

### 11.6 Browser acceptance boundary during the investigation

Unit, solver, state, and render-level tests remain necessary. They are not sufficient for inference acquire/release sequences, transient visibility, Direct Manipulation, selection arbitration, or cursor behavior. A contrary browser result keeps the behavior unresolved.

This section records the acceptance boundary at that stage. It was later superseded by the direction-authority, transaction-ownership, same-event visibility, and Point Reference work in sections 11.7–11.10. Midpoint's shared transient/persistent placement remained browser-accepted throughout; automated evidence continued to be treated as insufficient when a browser trace disagreed.

### 11.7 Candidate lifetime replaced by established construction authority (post-#526)

Real-browser frames 269–270 isolated the first incorrect transition: Parallel was valid at about 0.685 px, then `chooseParallel` discarded it at about 12.886 px because the old 11 px release band governed both discovery and authority lifetime. That erased `directionAuthority`, accepted semantics, and presentation before position search could complete.

The old lifecycle combined `chooseParallel`/`choosePerpendicular`, `previousSnap` channel hysteresis, alignment-only `composableDemandGroups`/`composableReference`, `retainCompatibleDirection`, and a later Line-tool common-direction pass. These were overlapping attempts to retain or rediscover direction. They were replaced with one snap-engine lifecycle: acquire a candidate inside tolerance, establish a stable construction ray, track it independently of candidate distance, explicitly supersede/release it, and let the existing generic position arbitration continue. Final resolution now consumes that single authority only for projection and truth validation. Presentation and persistence do not arbitrate again.

The active authority's direction is fed back into ordinary committed-point alignment construction, so reference-Line endpoints participate through the existing transient reference mechanism. No synthetic SketchPoint or presentation geometry is persisted. Automated production-path coverage reproduces travel beyond the legacy release band and then reaches an exact compatible Endpoint; real browser acceptance remains pending.

### 11.8 Accepted-click transaction ownership and tighter acquisition

The production boundary regression reproduced a deterministic rapid-chain loss: each accepted endpoint was frozen but scheduled 220 ms later for native double-click disambiguation. A subsequent click cleared and replaced the prior timeout while the old interaction was still active, so the accepted segment never persisted and the newer point was resolved against the wrong start. The clear-and-replace scheduler policy was removed rather than covered with a retention fallback.

One pending transaction now owns its accepted callback. A same-tool primary click flushes that owner synchronously before placement resolution, establishing endpoint topology and the next generic Line interaction; explicit cancellation still clears it. Timer identity checks prevent stale callbacks from committing into later state. Manual and continued starts share `initializeNewLineAt`, and inert `previousChainedLineId` workflow metadata was removed from inference state.

As a separate refinement after the transaction regressions passed, direction acquisition changed from 8 px to 5 px and Point Reference from 8 px to 6 px. Endpoint (9 px), Midpoint (8 px), finite Line and X/Y alignment (8 px), all release bands, and established direction lifetime were deliberately unchanged. Boundary regressions cover both sides of each changed threshold and Parallel/Perpendicular tracking well outside acquisition distance.

### 11.9 Same-event committed-geometry visibility

The transaction-ownership fix exposed the first concrete manual/continuation divergence. Flushing a pending segment updated `documentRef` synchronously, but `resolvePlacement` still collected candidates from `resolvedLines` captured by the preceding React render. A rapid continuation click therefore started with the correct fresh interaction and SketchPoint ID but could not see the segment just committed in that same browser event; a later render made it appear, explaining why movement could seem required. Manual restart naturally ran after that render and saw the complete geometry.

Candidate collection now resolves active-sketch Lines from the current committed transaction snapshot on every placement. The continuation still clears spatial snap state and uses the generic initializer; no chain identity or inference state is introduced. A production-boundary A/B regression freezes one pointer sequence and compares candidates, authorities, effective points, accepted semantics, and transient presentation frame by frame against a manual start, while preserving delayed-commit ownership. No acquisition or release tolerance changed in this correction. Automated verification is not browser acceptance.

### 11.10 Direction-aware Point References and final browser acceptance (post-#533)

After commit ownership and same-event visibility made manual and rapid chained interactions structurally equivalent, the remaining investigation focused on the geometry of Point Reference supports under an established direction. Candidate construction was changed to intersect a normal-to-incident-Line support with the active construction ray. That allowed pointer travel along the intended construction to expose the useful intersection rather than requiring proximity to the raw infinite support.

The final distinction was positional authority. A support parallel/coincident with the established construction, or otherwise unable to supply a unique valid forward intersection, could still be legitimate reference evidence but could not locate the endpoint. Such candidates were classified as reference-only and excluded from positional ownership. A later support with a valid intersection was therefore free to own position. This was a general geometric rule, not a special case for continuation or the preceding Line.

Browser verification accepted the required result: with Parallel active, natural movement along the construction acquired the compatible Perpendicular-derived Point Reference at the useful intersection without sideways movement. This closed the manual-versus-chain investigation while preserving the invariant that every continuation is a fresh Line interaction carrying only committed geometry and shared SketchPoint topology.

### 11.11 Accepted Drawing snap tuning (#548–#549)

#548 tuned positional Drawing snap hysteresis: Endpoint and Midpoint capture/release became 7/9 CSS px, while finite Line, alignment, and Point Reference became 5/7 CSS px. #549 then replaced unbounded Parallel/Perpendicular retention with finite 5/7 CSS px capture/release based on the existing lateral client-space candidate distance. Leaving the 7 px corridor releases transient direction authority and stale semantic evidence without imposing a cooldown or blocking same-frame fresh acquisition; movement along the valid construction direction does not itself cause release.

Real-browser validation accepted the resulting positional snap feel and the finite Parallel/Perpendicular release. The work refined capture and release within the existing compatibility-before-priority authority model; it did not change snap priority, candidate geometry, topology, persistence, H/V arbitration, Ctrl bypass, or the Profile/Line authoring structure.

### 11.12 Global Drawing Presentation Standard

**Problem:** Accepted presentation values were implemented chiefly through Line-named CSS and distributed relation-specific rules, inviting future geometry to duplicate or reinterpret colors, widths, previews, and support graphics. At that stage of Circle development, its authoring preview was visible and live while the committed Circle existed and was selectable but lacked a normal semantic constraint-state class and was normally invisible.

**Decision/change:** `PROJECT_MASTER.md` became the normative Drawing Presentation Standard. Shared semantics now flow from entity-specific mobility or relation truth through semantic presentation classification into global roles, then geometry-specific SVG primitives. Committed curve states, temporary overrides, Authoring Preview, Inference, support geometry, Constraints, Dimensions, Points, overlays, precedence, and unresolved future decisions are explicitly separated. Line is the current accepted reference, not the owner. That documentation decision made no production fix; the Circle presentation integration and browser acceptance recorded in 11.13 followed later.

**Result:** Future geometry must consume global roles where semantics match, preserve category-specific glyphs where they do not, and explicitly resolve the tracked Arc/reference, construction geometry, Radius/Diameter, and token-coupling questions rather than inventing styles.

### 11.13 Circle Stage 1 browser acceptance

The initial semantic Circle implementation established a persistent Circle with a referenced center `SketchPoint`, scalar radius, two-stage center/radius authoring, persistence, History, selection, hit testing, deletion cleanup, and directional box selection. Follow-up work corrected normal committed-Circle presentation, integrated the center into the derived entity-defining persistent-point role, and made persistent SketchPoints global positional snap candidates so shared topology is reused across Line, Profile, and Circle.

Circle P1 then gained exact Point-on-Curve acquisition against true existing Circle geometry alongside point, Midpoint, finite-Line, Alignment, and free placement. P2 remained a non-persistent radius-defining control and gained circumference-driven acquisition of existing persistent points, persisting the global `COINCIDENT` / `point-curve` relation without fixing the point's angle. Circle joined the shared geometry-authoring cursor policy and global Ctrl bypass. Center Direct Manipulation moves the persistent center SketchPoint, while circumference/body Direct Manipulation changes the persistent radius about the free-case fixed center with no-jump radial grabbing through shared constraint machinery. Final real-browser verification accepted the complete Stage 1 behavior and presentation. Arc, Radius/Diameter Dimension and Constraint, Concentricity, and Tangency remained unimplemented at that milestone.

### 11.14 Arc Stage 1 implementation and browser acceptance

Arc development established endpoint-first three-point authoring (Start → End → Form
Point), canonical endpoint references plus bulge persistence, finite-Arc selection and
Window/Crossing semantics, Point-on-Arc foundations, topology, deletion, History, and
shared presentation. The authoring reference line and full support Circle remained
transient. Center Direct Manipulation translated the whole Arc, while endpoint Direct
Manipulation evolved to make the pointer-driven endpoint authoritative and select the
remaining circular form through a shared solver-level geometric least-change objective.
That endpoint behavior is reversible and event-rate independent and retains no
persistent form anchor.

The first Arc body manipulation treated the endpoints as fixed and changed bulge/form.
Although useful during development, that was not the accepted radius interaction. PR
#570 (`7930cd08c315e8adc2533130e89aef9dea257399`) replaced it with radial radius Direct
Manipulation: the derived drag-start center and endpoint angles stay fixed in the free
case, both existing endpoint SketchPoints move radially, and bulge/signed sweep remains
unchanged. Hard constraints still project those ideal targets through the shared solver.
The user tested the final merged behavior in the real browser, reported “det fungerar
bra,” and accepted Arc Stage 1.

Immediately beforehand, PR #569 (`d4ac81a76004c8af6338b8ea5b1431e99cdcaece`)
removed dead Circle/Arc helper APIs as targeted maintenance; it introduced no product
capability. Radius/Diameter Dimension, Radius/Diameter Constraint, Concentricity, and
Tangency remain unimplemented, with Radius/Diameter Dimension next in the roadmap.

### 11.15 Accepted Circle, Arc, and circular-Dimension foundation

Circular-size Dimensions added persistent Circle diameter (Ø) and Arc radius (R) forms
through the existing Dimension solver, value-editing, and annotation-placement paths.
Ordinary Dimensions also gained supported Circle/Arc semantic-point acquisition,
including the persistent Circle center and Arc endpoints plus the derived Arc center. A
follow-up fixed annotation drag cleanup so passive pointer movement cannot displace a
committed Dimension after completion, cancellation, lost capture, or tool exit.

Constrained Arc Direct Manipulation was refined through browser feedback: endpoint drag
now holds the opposite endpoint as an exact transient pivot and continues across the
full feasible branch, while center and body/radius grips retain their distinct meanings.
Circle body drag was finally restored to an exact fixed-center radius interaction, even
when Dimensions or Constraints restrict available motion. The resulting Circle Stage 1,
Arc Stage 1, curve semantic-point Dimensions, circular-size Dimensions, mobility states,
and annotation lifecycle are browser-accepted. Radius/Diameter Constraint,
Concentricity, and Tangency remain planned and unimplemented.

### 11.16 Circle checkpoint closed; Arc representation reopened

After circular Dimensions, Constraints gained one Radius / Diameter operation that reuses
`CIRCULAR_SIZE` (Circle Ø, Arc R), including preselection/live selection, batching,
deduplication, and partial coverage. Dimension double-click editing was corrected; common
semantic-point inference then added Circle-center and derived Arc-center alignment parity.
The current Arc model gained durable persistent-point ↔ derived-center `COINCIDENT` /
`point-derived-point`, and generic persistent-point Direct Manipulation moved to the
constraint-aware geometric-intent solver so partial X/Y freedoms remain usable.

A real browser/video observation showed an existing manual Circle-center point-point
Coincidence visibly separate during Line drag and jump back on later Circle manipulation.
Source investigation did not prove a root cause. A production-layer diagnostic regression
now covers the real Constraints command, stored relation, pointer ownership, finite
Line-body and endpoint candidates, History commit, Circle center and circumference
gestures, shared-topology control, and ordinary point-point control; all preserve the
relation. The same browser workflow is currently confirmed working. The incident remains
historical evidence—currently not reproducible, with no claimed incident-specific fix.

That evidence closes the accepted Circle checkpoint. Arc Stage 1 behavior remains
historically accepted, but its endpoint-plus-bulge/derived-center representation is no
longer treated as irrevocable future architecture. The next task is Arc common-architecture
reassessment, including derived versus persistent center options, before semantic-center
selection parity, final manual Arc-center Constraints Coincidence, Concentricity, or
Tangency work.

### 11.17 Arc product-contract documentation correction

The preceding documentation sync correctly reopened the Arc's internal representation,
but incorrectly left the impression that required Arc user behavior was also undecided.
The user had already established that behavior as binding: common Drawing infrastructure
where mathematically possible; persistent P1/P2 endpoints and authoring-only P3; a usable
semantic center with feature-owned selection; durable Line-endpoint-to-center authoring
and manual Coincidence; distinct center, endpoint-pivot, and body/radius grip meanings
under hard solver authority; shared Dimensions/Constraints; and preservation through
History, persistence, reload, manipulation, deletion, and cleanup.

This documentation-only correction records that contract without changing implementation
or choosing derived versus persistent center storage. Center-selection ownership and the
manual Constraints Coincidence workflow remain known gaps. The next task is only the
internal architecture comparison; Concentricity and Tangency remain separately planned
and unimplemented. The accepted Circle checkpoint remains closed, including its shared
topology and persistent point-point Coincidence behavior; the earlier break/jump remains
not reproducible with no proven root cause.

### 11.18 Locked Arc contract and repository-access authority

The user confirmed that standalone Arc creation is P1 start, P2 end, and P3
form/curvature, with center and radius calculated automatically and no later
direction/sweep step. P1/P2 remain persistent semantic endpoints; P3 remains an
authoring-only control. Endpoint dragging keeps the opposite endpoint as the exact
stationary pivot, while the accepted center and body/radius grips retain their meanings
and suitable manipulation can enlarge or shrink the Arc. Hard Constraints and driving
Dimensions may restrict motion but do not reinterpret a grip.

Circle and Arc were explicitly placed in one shared circular-geometry family. Future
hard Concentricity must work across stored or derived centers, and future Tangency must
respect finite-Arc contact and extent; both remain planned and unimplemented. The next
Arc architecture analysis still owns the choice among current bulge/derived-center
storage, a persistent center, or another justified representation. No implementation or
representation decision was made by this documentation update.

The user also permanently established repository authority: conversational ChatGPT is
strictly read-only, while Codex is the sole assistant authorized to change the
repository, and only under Mikael Glimvert's explicit scope-specific approval. Merge
requires separate approval. Connector capability, urgency, small scope, and
documentation-only work do not create exceptions.

### 11.19 Circle/Arc representation architecture locked

The representation analysis concluded with a locked semantic and mathematical target:
Circle and Arc share Circular Support (persistent semantic center and radius), while Arc
adds persistent P1/P2 and CW/CCW orientation. Orientation is the only stored branch state;
sweep and minor/semicircle/major classification are derived. Two intrinsic radial
defining equations reduce the target Arc's seven continuous coordinates to five generic
geometric DOF and remain distinct from user Constraints.

The decision also locked representation-independent whole-directed-Arc endpoint
continuation, drag-start-absolute manipulation, fixed-radius semicircle projection, and
persistent center identity. Common Concentricity and support-circle Tangency with finite
Arc validation remain future architecture tests. This was documentation-only: production
continues to use endpoint-plus-bulge with derived center/radius until a separately
approved implementation and deterministic legacy migration. Earlier sections correctly
record that the choice was open at those historical moments; this entry closes it.

### 11.20 Circle/Arc implementation staging locked

Before production migration began, the implementation process was locked into seven
independently traceable stages (Stage 0 through Stage 6), with repository documentation
carrying baseline, PR, merged commit, temporary-regression, and acceptance status between
separate Codex threads. Stage 3's canonical Arc cutover and Stage 4's target-native Direct
Manipulation may merge separately under a narrow, explicitly documented intermediate-
regression policy; old bulge runtime authority may not be retained or restored merely to
mask that interval. Clean-as-you-go and time-bounded shim metadata apply throughout.

This was documentation-only. All stages initially remained **NOT STARTED**; no production
or test code, Drawing behavior, solver behavior, or Arc runtime representation changed.

### 11.21 Common Circular Support foundation accepted

Stage 1 established a representation-neutral Circular Support resolver with center,
radius, explicit persistent-or-derived center identity, shared support-circle geometry,
neutral radial equation math, and circular-radius solver capability. Circle now uses
that foundation for resolution, circular sizing, and radial Point-on-Curve solving.
Current Arc deliberately remains endpoint + endpoint + bulge, with its center and radius
derived through the same support boundary; no target Arc persistence or parallel runtime
was introduced.

The merged implementation and regression/build suite passed automated validation.
Mikael then accepted it in the real browser after verifying Circle creation, center
sharing, center/body manipulation, and Ø Dimension behavior, together with current-Arc
creation, center/body and exact opposite-pivot endpoint manipulation, and R Dimension
behavior. Stage 1 is therefore **ACCEPTED**; Stage 2 remains **NOT STARTED**, and the
locked target Arc migration remains future work.

### 11.22 Stage 3 accepted and Stage 4 preparation (2026-10-09)

The canonical Arc cutover replaced endpoint-plus-bulge runtime authority with persistent
centerPointId, scalar radius, startPointId, endPointId, and CW/CCW orientation. Two
intrinsic radial equations provide five geometric DOF from seven continuous variables;
legacy data migrates at restore. Accepted main is
`efc436cca13e4c74717510742d3d97bdfff556fb` (stabilization PR #611).

Mikael explicitly approved Stage 3 on 2026-10-09, reporting correct P1 → P2 → P3 authoring,
P1/P2 dragging with the opposite endpoint as pivot, working Dimensions and Constraints,
and Line snap to Arc center/P1/P2. The supplied Stage 3.6 verification reports 24/24 Arc
tests PASS, 16/16 Chromium scenarios PASS, 52/66 regression scripts PASS with the same
14 previously known failures, and D1–D7, P1, R4 PASS. No new blocking Stage 3 regression
was identified. These are supplied acceptance evidence, not checks rerun by this
subsequent documentation task.

The accepted-main factories nevertheless disable Arc own-grip center, body, and endpoint
dragging. This differs from the reported endpoint behavior; both facts are preserved.
Stage 4 must reconcile the browser interaction path and prove target-native endpoint
pivot behavior. R1–R3 remain open (definitions unavailable here). R5, actual Drawing
Save/Reload, remains unimplemented and outside Stage 3; restore tests are not that feature.

Stage 4 is NOT STARTED / READY TO IMPLEMENT. Its requirements are direct body radius
drag about a fixed center, rigid center/P1/P2 translation preserving free-case form, and
exact opposite-endpoint pivot dragging. Shared topology, constraints, exact feasibility,
finite domain, orientation, whole-Arc continuation, and drag-start-absolute behavior
remain locked. Preview/commit, Escape/cancel, Undo/Redo, pointer priority, zoom, offsets,
and Circle/Line regressions require browser acceptance. This preparation implemented
none of Stage 4. Stages 0–2 remain ACCEPTED and Stages 5–6 NOT STARTED.

HIGH reasoning effort is recommended for solver/topology/Constraints/Direct Manipulation.
ChatGPT remains the read-only architecture reviewer; scoped authorized Codex work may
create PRs, and only Mikael separately approves merge. Merged implementation alone is
not acceptance. Earlier historical stage descriptions remain evidence of their time.

### 11.23 Stage 4 merged; Coincidence follow-up pending acceptance

PR #613 restored canonical Arc grips and merged as
`830221e55a2216e57a728976c530d716ae7b923c`. Stage 4 remains NOT ACCEPTED.
The subsequent 4.2 investigation reproduced a first-drag Coincidence break in Chromium
and traced it to geometric-intent component selection: the Line's start component
was included while the other endpoint's Coincidence component could be omitted.
The generic fix collects every addressed component; it preserves independent point
identities, point-on-curve sliding, and Arc grip semantics.
[Detailed evidence and remaining issues](docs/DRAWING_COINCIDENCE_DRAG_4_2.md) distinguish
automated checks from pending manual acceptance. Tangential-drag empty Undo steps
remain tracked; Stage 5/6 were not implemented at that checkpoint (Stage 5 completion
is recorded in §11.25 below).

### 11.24 Stage 4 accepted after manual browser tests

Mikael confirms Stage 4 acceptance, including Stage 4.2 Coincidence and Stage 4.3
performance, on verified main `4135cd2d8e13a8fb21902a672367438c8b7657f1`. The earlier
pending-acceptance entries describe their historical checkpoints. PR #613 restored
canonical grips; #614 closed all addressed hard-equation components; #615 preserved
completed objective tiers during nonlinear trial projection, reducing repeated rejected
corrections without changing tolerances or Arc semantics. Detailed numerical and
Chromium evidence remains in the two Stage 4 reports; acceptance comes from Mikael’s
manual tests, not those automated checks. No detailed new manual test matrix or timing
measurements were supplied with this acceptance.

R1–R3, absent Drawing Save/Reload (R5), the same 14 baseline script failures and
tangential Arc body drag empty Undo steps remain open. Performance evidence does not
guarantee every browser update below 16 ms or large-sketch performance. Stage 5 and
Stage 6 were **NOT STARTED** at that checkpoint; later Stage 5 completion is recorded
below. That documentation sync did not complete Stage 6.

### 11.25 Stage 5 semantic cleanup and obsolete Arc compatibility removal

Following accepted Stage 4, Stage 5.1 removed verified unused helpers, an empty
component-coupling hook, unused Arc drag metadata, and a marker compatibility alias
(PR #617, merged `85525162dcd11f41758f8ad753c727c9a87c7510`). Stage 5.2 removed unused
body-routing helpers and the obsolete Arc-center DOM route while preserving persistent
point ownership and canonical grips (PR #618, merged
`1ed88e97999699aee6db71844519030bf37c6c9d`).

Stage 5.3A then removed obsolete derived Arc-center reference types, Coincidence and
solver/authoring paths, and legacy bulge-Arc conversion (PR #619, merged
`8b8f9fade47c15bfeade70471c002f87813a42e5`). The pre-launch compatibility decision
intentionally rejects obsolete Arc formats rather than migrating or rebinding them.
This supersedes the restore contract introduced in Stage 3 without changing canonical
center/radius/P1/P2/orientation, two intrinsic radial equations, or five Arc DOF.
Current point-based Dimension producers use persistent IDs; generic semantic-point
discovery/selection, independent Line migration, and annotation/projection geometry remain.

The user's Stage 5 documentation/workflow brief confirmed 5.1, 5.2, and 5.3A
**ACCEPTED**, plus 5.3B **ACCEPTED — audit only**. That scoped audit found no further
justified obsolete Arc-specific legacy infrastructure; it required no code changes,
implementation commit, or PR. PR #620 then synchronized the accepted substages and
workflow rules, merged as `153ccdc3184ec30183baef63206c7c7577428593`.

Stage 5.4 followed in [PR #621](https://github.com/glimman79/svg-box-designer/pull/621),
merged as `5d7f53d2b355e7d00fcf4d6e01446fa13068c9aa`. It removed
`solveDrawingConstrainedVariableIntent`, `DrawingVariableIntent`,
`minimizeDrawingVariableObjective`, and `DrawingSoftVariableObjective`, with their
test-only calls and no compatibility wrappers. The active geometric-intent solver,
component/variable solving, hierarchy, hard verification, tolerances, continuation,
canonical Circle/Arc model, shared topology, and persistent point identities were preserved.

#621 records TypeScript/build PASS, 49/56 Drawing/CAD scripts PASS with the same seven
failures on baseline and implementation, and Chromium Arc 23/23 and Coincidence 10/10
PASS on both. These are prior implementation results, not tests rerun by this sync.
The user's final Stage 5 brief confirms successful manual browser testing after merge
and Stage 5.4 **ACCEPTED**. Earlier reports and PR bodies retain their original
pre-acceptance checkpoints.

The Stage 5 documentation audit therefore recorded **Stage 5 — ACCEPTED / COMPLETE**,
with all five substages accepted. **Stage 6 — NOT STARTED** was then the next separate
regression/acceptance stage; that documentation PR did not begin it. The existing
Save/Reload scope question was carried forward in the Roadmap without a new decision.

At that checkpoint, seven failures remained unresolved: `drawing-primary-mousedown`,
`drawing-box-selection`, `drawing-alignment-snap`, `drawing-angular-reference`,
`drawing-line-authority`, `drawing-live-direction-coexistence`, and
`drawing-endpoint-direction-inference`. Earlier broader 14-script results also included
d2 scripts; no fixes to those historical failures were claimed at that checkpoint. Tangential Arc body drag
empty Undo steps and R1–R3 remain open; R5 Drawing Save/Reload remains unimplemented.
Existing restore/normalization and independent Line migration coverage do not establish
a user-facing Save/Reload capability. Stage 5 acceptance does not resolve unrelated
defects or automatically assign their implementation to Stage 6.

### 11.26 Stage 6 final acceptance and regression maintenance

Following accepted Stages 0–5, regression maintenance proceeded in three merged,
test-only PRs. No production code changed:

| PR | Maintenance and recorded result | Merged commit |
| --- | --- | --- |
| [#623](https://github.com/glimman79/svg-box-designer/pull/623) | Corrected seven originally failing Drawing/CAD scripts; Drawing/CAD reached 56/56 PASS. | `db1dd025f338d62b88b1faac31958daa4498652e` |
| [#624](https://github.com/glimman79/svg-box-designer/pull/624) | Corrected seven originally failing d2 scripts; d2 reached 12/12 PASS. | `c2d6a008e2f0bac8448e1abca06f802a992e5515` |
| [#625](https://github.com/glimman79/svg-box-designer/pull/625) | Corrected ten currently reproduced failing scripts across eleven test files; complete inventory 136/136 PASS, Drawing/CAD 56/56 PASS, d2 12/12 PASS, production build PASS. | `845da96dddc65b896c18682e089541ea7f9a4d5a` |

The exact ten-script list from the original Stage 6 analysis was unavailable. #625
independently reproduced ten failures on verified baseline
`c2d6a008e2f0bac8448e1abca06f802a992e5515`; it does not establish identity with that
unavailable original list. The 136/136 result is the final inventory after maintenance,
not continuous success throughout Stage 6. Earlier failure counts remain historical
evidence. These PR results were not rerun by the documentation closure.

**Stage 6: ACCEPTED** by the user on verified closure baseline
`845da96dddc65b896c18682e089541ea7f9a4d5a`. The user performed and reported browser
testing of Circle and Arc, Constraints, Dimensions, Direct Manipulation and Undo/Redo,
with no observable functional problems. Codex did not independently execute the browser
acceptance matrix. No individual browser case outcomes, H01–H36 results, screenshots,
logs or timings are inferred from the user's overall acceptance. The full acceptance
evidence table is maintained in the [Roadmap](ROADMAP.md#circlearc-implementation-stages-and-status).

The Arc empty/blind Undo edge case remains **DEFERRED — accepted known limitation**:
a numerically negligible or no-op Arc drag may create an invisible Undo step. The user
has not observed a practical problem during normal browser testing; the defect is not
fixed. Save/Reload verification and implementation are explicitly deferred:
**OUT OF SCOPE — not required for Stage 6 acceptance**. R5 remains unimplemented;
Save/Reload is neither tested nor accepted by this closure, and restore/normalization
coverage is not proof of that capability. This decision supersedes the Stage 5
Save/Reload scope question without changing persistence.

R1 (absolute tolerance at very small radii), R2 (retain-last-valid at invalid drag
completion), and R3 (model/Circle minimum-radius consistency) retain their prior evidence
and open status for future assessment. Prior performance limitations also remain.
Stages 0–5 were previously accepted; Stage 6 closes the Circular Support migration,
not the entire application's feature set. This formal closure changes documentation
only; solver, geometry, Circle/Arc behavior, drag handling, History and Undo/Redo remain
unchanged.

### 11.27 Connected product architecture decision (2026-11-03)

**APPROVED FUTURE DIRECTION — NOT IMPLEMENTED.** The user approved a connected product
with the then-approved optional primary workflow **3D Modeling → 2D Drawing → BOX or Puzzle**
(sequence refined by §11.35 to include Unfold). BOX
and Puzzle are parallel destinations; users may start in Drawing and need not use all
modules. The full decision is preserved in
[Product Architecture Vision](docs/PRODUCT_ARCHITECTURE_VISION.md); the
[Roadmap](ROADMAP.md#4-connected-product-development) records proposed A–G product stages,
all NOT STARTED, separate from closed Circle/Arc Stages 0–6.

Simple 3D Modeling is based on editable 2D profiles plus extrusion, including surfaces
from open profiles and optional thickness for solids. It adds a separate module beyond
the earlier static Construction-preview plan, without turning that preview into a
completed modeler or selecting a kernel/topology/rendering architecture. Exploded View
and Flatten to 2D are distinct; curved-surface flattening needs separate design.

**Superseded recommendation:** retain separate Undo/Redo histories per workspace. The
historical [Drawing Dimension analysis §16](docs/DRAWING_DIMENSION_ARCHITECTURE_ANALYSIS.md#16-history--undo--redo)
recommended Drawing-owned snapshots rather than extending Construction history. The
user explicitly rejected independent histories as the long-term direction. The approved
target recorded at that date was **one global project history**, including module
switches, within 10–30 steps with **30 as the design target**. **Superseded 2026-11-09:**
ordinary module navigation creates no Undo steps and preserves Redo; the limit is 30
committed project edits. See [§11.29](#1129-stage-b-history-product-decision-revision-2026-11-09).
The original report remains historical evidence.

Source inspection on freshly verified GitHub main
`958e19609023984d10707a60f4a10c66ce6e0bd8` confirms separate Drawing snapshots (100 Undo
entries; component-owned and lost on workspace unmount) and Construction snapshots (10;
retained in `App`). Drawing's document remains in `App`; neither history restores a
global project/active-module timeline. These are source findings, not new browser tests.
The user also reports Drawing Undo/Redo action-coverage problems: open for investigation,
not resolved and not a rewrite of earlier acceptance. The accepted deferred Arc
empty/blind Undo issue remains separate and unfixed.

> **Classification superseded — 2026-11-04:** The action-coverage issue classification
> in the preceding paragraph was inaccurate. The user clarified that no current Drawing
> Undo/Redo functional defect was found or confirmed during their testing. See
> [§11.28](#1128-drawing-undoredo-classification-correction-2026-11-04).
> The original record is retained; the separate deferred Arc limitation is unchanged.

The future global panel must support double-click navigation to the represented
module/object settings without automatically discarding later work. This differs from
chronological Undo/Redo and requires identifiable operations and persistent references.
Cross-module dependencies separately support source corrections and controlled
downstream regeneration; history alone cannot preserve downstream authoring after a
source edit. Reference lifetime, stale/deleted objects and conflict rules remain open.

The user approved a consistently ordered global toolbar: Open, Save, Export, Clear,
Fit to screen, Undo, Redo. Open offers Open Project and Import SVG; SVG always targets
BOX. Native Save/Open must preserve the editable multi-module project and relationships;
Export remains a distinct output. Clear is confirmed and whole-project; Fit uses active
geometry. Current conditional controls, Construction Clear/export, fixed Drawing Fit,
disabled Save and model restore helpers do not already satisfy these requirements.
At that checkpoint, native format, history persistence, selection/viewport/active-module
persistence, transactions, dependencies and detailed 3D/Puzzle design remained unresolved.
The Clear and execution-history persistence boundaries are superseded by §11.29;
descriptive journal serialization remains open.

This decision updates documentation only. It preserves existing Puzzle roadmap
commitments, Construction authority/pipeline, canonical Circle/Arc geometry, Constraints,
Dimensions, solver and manipulation semantics, transaction behavior, accepted Stages 0–6
and their recorded tests/acceptance. It does not start application implementation or
claim a fix, a new release, new regression results or new browser acceptance.

### 11.28 Drawing Undo/Redo classification correction (2026-11-04)

PR #627 incorrectly classified Drawing Undo/Redo action coverage as an outstanding
user-reported functional issue. Following the user's clarification, current authoritative
documentation now states that no current functional defect was found or confirmed during
their Drawing Undo/Redo testing. This is a classification correction, not a functional
fix or a claim of exhaustive testing; §11.27 remains the original historical record.

Source inspection was repeated at verified GitHub `main`
`8630f40d31c7c7e71cab3d7cce7ac6673648c4b9` (merged #627). Drawing still uses snapshot
history owned by `DrawingWorkspace`, lost when it unmounts during workspace switching;
the Drawing document remains in `App`. Construction has separate history in `App`.
Neither is a global project history. These are architectural limitations for Stage B
analysis and migration while preserving existing working behavior, not evidence of a
functional defect within Drawing.

The accepted deferred Arc empty/blind Undo limitation is unchanged and unfixed. Accepted
Circle/Arc Stages 0–6, their verification and acceptance records, the approved global
history requirements and A–G stage structure/statuses remain intact. This correction
changes documentation only; no application code, tests, configuration or functionality
changed, and no new application test or browser verification is claimed.

### 11.29 Stage B history product-decision revision (2026-11-09)

> **Later 2026-11-09 clarification:** bounded/session journal and optional journal
> persistence statements below describe the earlier revision. They are superseded
> **as construction history** by §11.30. Navigation/Clear/Open decisions remain valid.

**APPROVED FUTURE PRODUCT DECISIONS — NOT IMPLEMENTED.** PR #629's Stage B analysis is
revised on its existing branch. The snapshot-based hybrid recommendation remains: one
project owner, exact complete immutable before/after outcomes, stable object identity and
semantic operation metadata. The complete Stage B architecture/interfaces remain under
review; no Stage C implementation or merge is authorized.

- The shared capacity is 30 committed project-editing transitions. Ordinary module
  switching and panel double-click are UI navigation, consume no steps, leave the cursor
  unchanged and preserve Redo. Only a new committed edit after Undo abandons Redo.
- Undo/Redo restore the affected edit's complete project state and automatically open
  its associated module; obsolete snapshot active tabs have no restoration authority.
- Double-click selects/reveals the referenced object's current state/settings by stable
  lifetime-qualified identity, never rewinds or resurrects deleted objects. Subsequent
  editing is a normal transaction; retained summaries can navigate after snapshot expiry.
- Clear is permanent and project-wide, never Undoable: Save and Clear / Clear Without
  Saving / Cancel. Save must complete successfully before clearing, including first-save
  destination selection. Failed/cancelled saves preserve project/history. Reset all module
  states and Undo/Redo to an empty session; clearing itself never deletes/overwrites a
  saved file. Session gates reject delayed operations that could repopulate old data.
- Native Open restores full editable content/dependencies as a new baseline with empty
  Undo/Redo, without prior snapshots. Pending work from the previous runtime session is
  invalidated. Journal quota/presentation/serialization and disk UI preferences remain
  separate decisions, alongside detailed store, interruption and lifecycle design.

This explicitly supersedes §11.27's module-switch entries and 10–30 design range,
the original Stage B D1/D2 reveal exception and D5 undoable-Clear recommendation, and
the earlier unresolved native execution-history policy. Current vision, Master,
Architecture, roadmap and notices are synchronized; historical CAD/acceptance records,
deferred issues and A–G status labels remain intact. Documentation only: no application
source, tests, configuration or Stage C implementation changed.

### 11.30 Stage B permanent parametric construction-history revision (2026-11-09)

> Historical checkpoint: its separate async source/result transaction recommendation
> below is **superseded by §11.31**. Permanent construction history and Option A remain.

**APPROVED FUTURE REQUIREMENTS — NOT IMPLEMENTED.** Existing PR #629 continues from
reviewed head `9a685aaf4cbfc9bb39f698ccceda7e68225f09cc`, with remote main freshly
verified at `97469bd8274edae335254188dc8805f1141dc874`. The new uploaded requirements
separate global 30-transition Undo/Redo from permanent, project-owned editable
construction operations inspired by a parametric CAD timeline.

- Create a 30 mm Line: one operation/one Undo step. Edits to 50 then 70 mm update the
  same operation with a new Undo step each time; snapshots restore parameters, geometry,
  identities and dependency outcomes consistently. Operations survive Undo eviction and
  persist with native projects, without arbitrary 100/250-entry journal quotas.
- The prior bounded semantic/session-journal proposal is explicitly superseded as
  construction history. An optional descriptive event journal is not an approved
  requirement. Existing §11.29 navigation, permanent Clear and fresh Open Undo remain.
- Approved Option A retains valid source edits, updates compatible branches, preserves
  failed/blocked definitions/parameters/refs and unaffected authored work, and exposes
  diagnostics for repair/removal. No guessed ref substitution or silent dependent loss.
  Suppression/deletion detect impacts and are Undoable. Invalid/stale manufacturing
  artifacts cannot silently export; independent output needs explicit scope/validation.
- The technical proposal distinguishes operation/entity/transaction identity, canonical
  parameter bindings and evaluated artifacts; mixed-outcome snapshots and explicit async
  result transactions use a single guarded publication boundary, without generator
  replay on Undo/Redo. This remains a proposal, not implemented functionality.
- Recommend a separately scoped C.2 persistent-operation foundation after C global
  ownership/Undo, before D complete editable persistence and E's tracking/regeneration,
  warning/error, repair and downstream management. Exact operation catalog/grouping,
  legacy migration, scheduling, dependent UX and export-scope policy remain under review.

Documentation only. No source, tests, configuration, Stage C/E implementation, merge or
replacement PR. Existing A–G statuses, Circle/Arc Stages 0–6, Drawing tool/solver semantics,
BOX stored authority/pipeline, regression evidence and deferred/open issues are preserved.
Stop for user/ChatGPT architecture review after updating existing PR #629.

### 11.31 Stage B global Undo/Redo tape-recorder revision (2026-11-09)

**APPROVED FUTURE BEHAVIOR; TECHNICAL PROPOSAL FOR REVIEW — NOT IMPLEMENTED.** Continue
existing open PR #629 from reviewed head `84e62f3ec44f31cae6060076dbfd6023b9f9070a`;
fresh remote main/base/merge-base is `97469bd8274edae335254188dc8805f1141dc874`.
Branch `docs/stage-b-global-project-history` and clean working tree were verified before
editing. The final uploaded brief authorizes documentation and push to this PR only.

- One completed state-changing user action creates one tape transition, including
  creation, editing, deletion and **all** automatic solver/dependency effects even if
  asynchronous. One gesture is one action; previews/invalid/cancelled/no-op input add
  none. Undo/Redo restores exact identities and coherent geometry/statuses. Combined
  past/future capacity remains 30; navigation is free and preserves Redo.
- The prior source/stale commit followed by a separately Undoable regeneration commit
  is explicitly **superseded**, not relabelled. Stage B compares completion-before-
  publication, a pending logical action, and concurrent immutable evaluation graphs.
- **Recommended, awaiting review:** one pending tape position with serialized edit
  admission; detached staging and one immutable finalization. Pending Undo suspends
  and invalidates attempts; unfinished Redo resumes captured source/inputs/IDs; sealed
  Redo restores exact outcomes. Completion never adds a step or switches modules.
  Further edit requests are visibly unaccepted while busy, not silently queued/merged.
  This authoring-latency tradeoff needs review; concurrent accepted editing requires
  the more complex alternative, not an implicit change to the 30-action requirement.
- Option A keeps valid source edits, compatible results and failed/blocked definitions,
  refs/diagnostics and unrelated authored work in the same action. Pending Save waits
  or cancels; settled failed records can be saved for repair. Pending Export blocks;
  settled export requires full manufacturing validation. Clear/Open invalidate old work.
- C reserves admit/finalize/suspend/resume/abandon and lifecycle guards with immediate
  sealing for synchronous edits. Proposed C.2 provides real persistent operation
  definitions/bindings/identities. D saves current editable state, never executable tape
  or jobs. E alone supplies evaluator/scheduler, feature mapping and reference repair.
- Added final tape-recorder acceptance cases covering pending interleavings, rapid
  requests, module switching, out-of-order jobs, retention, Save/Open/Clear and export.
  Remaining review issues include admission UX, determinism/version retention and
  measured time/worker/memory budgets; approved behavior is not reopened.

Documentation only: no application code, tests, configuration or C/C.2/D/E implementation.
Existing CAD/acceptance evidence, separate permanent construction history, A–G statuses,
Circle/Arc closure, Drawing semantics and BOX stored authority remain unchanged. Push
to existing PR #629 and stop for architecture review; no new PR or merge.

### 11.32 Global Workspace UI specification (2026-11-10)

Recorded the approved seven-region workspace contract in
[Global Workspace UI Specification](docs/GLOBAL_WORKSPACE_UI_SPECIFICATION.md): shared
bottom permanent construction history, module-specific left tools, top module navigation,
project commands and global Undo/Redo, canvas-only Fit, and relevant contextual canvas
Apply/Finish Group. Canvas-only Fit supersedes the earlier future top-bar placement;
functionality and accepted tool/transaction semantics remain protected.

UI-1 shell → UI-2 contextual controls → UI-3 timeline shell → UI-4 operation integration
is proposed, not implemented. UI-4 requires C/proposed C.2 and E foundations, with D for
native saved history. Existing workflow-group History is not the required operation model.
Stage B's separate persistent operations and 30-action Undo tape, Option A, native Open/
Save/Clear contracts, all A–G statuses and accepted CAD/historical evidence are preserved.
No application source, tests, configuration or generated artifacts changed; no new
application test or browser acceptance result is claimed.

### 11.33 UI-1 shared workspace shell implementation (2026-11-10)

Implemented the first approved UI slice from main `7b8fe036d7454017647a9c3e2f2972c23679bfeb`.
Shared navigation, project-command and Undo/Redo regions now serve both mounted module
shells. Drawing Dimension/Constraints launchers join the module's left tools. Navigation
preserves local history, documents and unfinished tools; hidden Drawing ignores keyboard
and activation events. Import/Export/Clear retain BOX ownership and existing semantics;
Open/Save and Puzzle remain unavailable. Existing Fit/Apply/Finish Group and bottom
workflow History retain their behavior. No geometry/solver/persistence/transaction code
was changed. UI-2/UI-3/UI-4 and A–G statuses remain unchanged.

[Validation](docs/UI1_SHARED_WORKSPACE_SHELL_VALIDATION.md) records passing component,
CAD regression and Chromium checks. This implementation awaits user review/acceptance;
previous accepted CAD evidence and deferred Arc limitations are unchanged.

### 11.34 UI-2 contextual canvas controls implementation (2026-11-11)

Started from verified GitHub main `664863fa0733f0d5169637cbc9e02482896ad759` (UI-1, #631).
Removed the redundant BOX top-bar Fit and the global Apply/Finish placement. Reused the
existing canvas Fit and BOX tool overlay; a sticky row keeps relevant actions accessible
without adding another popup or gesture-driven positioning. PM keeps its separate actions;
TB/W/S use geometry Apply and their active group's Finish; Manufacturing uses Apply only.
Select/placeholders expose neither. The original command/validation handlers and Undo
boundaries remain unchanged, including PM's dialog-on-Undo and geometry Apply's existing
acceptance behavior. Inactive shells preserve unfinished module state.

[UI-2 validation](docs/UI2_CONTEXTUAL_CANVAS_CONTROLS_VALIDATION.md) records successful
build/tests, 76 regression commands, UI-1 and focused UI-2 Chromium acceptance, Arc and
Coincidence browser regressions, and both layouts at three desktop sizes. Implementation
awaits user review/acceptance; UI-1 status, accepted CAD evidence, deferred limitations,
UI-3/UI-4 and A–G statuses are preserved. No automatic merge.

### 11.35 Multi-Sketch, Unfold and selective BOX export decision (2026-11-17)

**APPROVED TARGET — NOT IMPLEMENTED.** The documentation branch starts from freshly
verified GitHub main `99550ece086ab5c88d6380d594288a7af62f74aa`, the merged PR #635
commit. That PR establishes shared History presentation, not permanent operations;
its existing browser evidence and pending user acceptance remain unchanged.

The [scoped architecture specification](docs/MULTI_SKETCH_UNFOLD_BOX_ARCHITECTURE.md) records the new decisions:
explicit New Sketch / Finish Sketch with multiple independent visible Sketches and one
editable context; reopening updates the same Sketch; one permanent history entry per
Sketch, with editable member geometry, Dimensions and Constraints inside it. This refines
§§11.30–11.31 and supersedes their primitive-level top-level operation examples, while
preserving stable-definition edits, existing local Undo and the future 30-action tape.

The 3D-derived route is now **3D Modeling → Unfold → 2D Drawing → BOX / Construction**;
direct **2D Drawing → BOX / Construction** remains supported. A distinct Unfold module
refines §11.27's flattening intent and must preserve panel identity, thickness, material,
orientation, source provenance and validity through downstream manufacturing/export where
applicable. Multi-plane Sketches, arbitrary construction planes, suitable panel-face
attachment and valid closed-profile extrusion are future 3D requirements. Puzzle and the
separate deferred static preview remain planned.

BOX input should recognize relevant visible geometry, without a mandatory source-Sketch
selector. Export separately allows one or multiple eligible Sketch groups, preventing
unselected inclusion and invalid/stale manufacturing output. These decisions avoid
conflating visibility, contour eligibility, group identity and validated output.

Migration/compatibility, inclusion/overlap/visibility/update rules, 3D/Unfold technical
design, metadata schema, direct 2D edit effects on 3D, all Sketch/panel/workflow/output
group mappings and export packaging remain open. B–E contracts must account for these
before schema/adapter freeze; a distinct Unfold delivery slice is proposed for review,
without renumbering A–G or changing statuses. Historical evidence is preserved with
supersession notices. This is documentation only: no new functionality, test or browser
acceptance claim; accepted CAD invariants and Circle/Arc stages remain unchanged.

## 12. Superseded or Temporary Material

### 12.1 Historical reports and diagnostics

**[HISTORICAL]** B3.x architecture reports, browser/test differential analyses, reduction fixtures, runtime captures, and shadow/oracle paths explain investigations and provide evidence. They do not override `PROJECT_MASTER.md` or prove that every proposed design was implemented.

Retired examples—such as early independent Wall corner restrictions—must not be revived as current truth after later analysis superseded them.

### 12.2 Legacy and debug paths

Legacy/single-tool authority modes, raw generator carriers, shadow composition, and runtime diagnostic schemas served rollback, equivalence, migration, and debugging purposes. Their historical existence does not make them preferred new architecture. Remove or change compatibility paths only through explicit migration work with restore and regression evidence.

### 12.3 Documentation audit outcome

The stale early-product README and overlapping root Architecture document were corrected in the September 2026 documentation audit. Detailed B3 and Drawing investigation reports remain intentionally historical or diagnostic; `docs/README.md` classifies them so their evidence is preserved without presenting old hypotheses as current authority.

### 12.4 Documentation governance consolidation

Central documentation was consolidated around `ROADMAP.md` as future-direction and feature-status authority, `PROJECT_MASTER.md` as current-state authority, and the new `REGLER_FOR_CHATT_MED_CHATGPT.md` collaboration rules with a systematic post-acceptance synchronization cycle. Product terminology was clarified at milestone level: the chained tool historically named Line is the Profile foundation, J means Joint, P means Pattern, and historical P1 was not carried forward as a product identity.

## 13. Historical Development Position

v1.2 remains the locked Box / Construction baseline. TB and rectangular W are accepted; current S is implemented but incomplete. Drawing is now substantially implemented post-v1.2. Current implementation truth is summarized in `PROJECT_MASTER.md` and code; future status and direction for Puzzle, Joint, Pattern, assembly angles, angle-aware variants, static 3D Preview, and a shared ProjectDocument are classified in `ROADMAP.md`. The 2026-11-03 decision in §11.27 extends that direction with simple 3D Modeling, global history, native project persistence and cross-module dependencies; none is implemented by this documentation update.

PM.1 analyzed the source and designed the governance structure. PM.2 created `PROJECT_MASTER.md` and this history so future sessions can distinguish implemented, locked, planned, conceptual, debt, and historical material.

The later Line sequence resolved the reported natural-acquisition path: established direction remains independent of positional search, and non-positional Point Reference supports cannot mask a useful intersection. Shared versioned ProjectDocument/document identity remains future cross-module architecture; it must eventually wrap useful Drawing and v1.2 models rather than rewrite either.

## 14. Release History Index

| Release | Locked commit | Official tag | Summary | Current relevance |
|---|---|---|---|---|
| v1.0 core | Not recorded here | Not recorded here | Import/topology and generated/final/manufacturing pipeline foundation. | Historical architecture foundation; consult release documents for exact release identity. |
| v1.1 | `5392cbe` (release commit visible in repository history) | Not recorded here | PM/import containment, UI/workflow, TB/S, Finish, and fixture stabilization. | Stable predecessor to authority and Wall work. |
| v1.2 | `e787eb5b1f3ff530fbae9292d56ec4a1da0e2ba2` | `v1.2.0` | TB + Wall Stabilization; reconciliation, projection lineage, per-connection widths, and B3.23 acceptance. | Current accepted and locked baseline. Local PM.1 tag verification was unavailable. |
