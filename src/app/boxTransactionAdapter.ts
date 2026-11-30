import type { GroupTool } from './connectionGroups';
import type { GlobalEditResult, GlobalProjectHistory } from './globalProjectHistory';
import { projectDataEqual } from './projectDataEqual';
import { retainEquivalentSnapshot } from './generatedGeometrySnapshot';
import { getBoxScope, IMPORTED_SOURCE, sameSketchRequired } from './boxSources';
import { createInitialBoxState } from './projectOwner';
import { boxStateFields, type BoxStateSource } from './projectState';

export type BoxTransactionResult = GlobalEditResult;

export function createBoxTransactionAdapter(owner: GlobalProjectHistory, renderEpoch?: number) {
  type ImportToken = ReturnType<typeof owner.beginBoxImport>;
  function transact(label: string, prepare: (before: BoxStateSource) => BoxStateSource, token?: ImportToken, boundary?: GroupTool | 'finish') {
    const current = () => (renderEpoch === undefined || renderEpoch === owner.getEpoch())
      && (renderEpoch === undefined || owner.getPublication().activeWorkspace === 'construction')
      && (!token || owner.isCurrentBoxImport(token));
    if (!current()) return { outcome: 'rejected' as const, error: new Error('Select the current source. ' + sameSketchRequired) };
    const action: Parameters<typeof owner.transact>[2] = tx => {
      const project = owner.getSnapshot();
      const scope = owner.getBoxScope();
      const before = token ? project.box : scope.box;
      const next = prepare(before);
      if (boundary === 'finish' && projectDataEqual(boxStateFields(next).data, boxStateFields(getBoxScope(project).box).data)) return 'noop';
      if (!boundary && next === before && (!token || scope.id === IMPORTED_SOURCE)) return 'noop';
      if (!next || Object.keys(before).some(key => !Object.hasOwn(next, key))) throw new TypeError('Incomplete BOX candidate');
      if (!token && before.svgModel.drawingSource) {
        tx.update(frame => ({ ...frame, boxSources: { ...frame.boxSources,
          sketches: { ...frame.boxSources!.sketches, [scope.id]: next } } }));
      } else {
        tx.update(frame => ({ ...frame, box: boxStateFields(next),
          ...(token && frame.boxSources && { boxSources: { ...frame.boxSources, selection: { id: IMPORTED_SOURCE } } }) }));
      }
      return 'accept';
    };
    if (boundary === 'finish') return owner.acceptConstructionDraft(label, action, current);
    if (boundary) return owner.beginConstructionDraft(boundary, action, current);
    return owner.transact('box', label, action, current);
  }
  function replaceSource(token: ImportToken, svgModel: BoxStateSource['svgModel'], panelManager: BoxStateSource['panelManager']) {
    return transact('Import SVG source', before => {
      const next = { ...createInitialBoxState(), svgModel, connections: before.connections, panelManager,
        constructionNeedsApply: undefined, appliedGeometryInputs: undefined, dependencyDiagnostics: undefined };
      if (svgModel.content !== before.svgModel.content) return next;
      next.generatedGeometrySnapshot = retainEquivalentSnapshot(before.generatedGeometrySnapshot, next.generatedGeometrySnapshot);
      if (projectDataEqual(boxStateFields(next).data, boxStateFields(before).data)) return before;
      return next;
    }, token);
  }
  return { transact, replaceSource,
    beginConstructionDraft: (tool: GroupTool, prepare: (before: BoxStateSource) => BoxStateSource) => transact(`Start ${tool} session`, prepare, undefined, tool),
    finishConstructionDraft: (label: string, prepare: (before: BoxStateSource) => BoxStateSource) => transact(label, prepare, undefined, 'finish'),
  };
}
