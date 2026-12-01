import { historyConstructionTarget, type ConstructionTarget, type GroupTool } from './connectionGroups';
import { removeConstructionOperation } from './constructionSession';
import type { GlobalEditResult, GlobalProjectHistory } from './globalProjectHistory';
import { projectDataEqual } from './projectDataEqual';
import { getBoxScope, sameSketchRequired } from './boxSources';
import { boxStateFields, type BoxStateSource } from './projectState';

export type BoxTransactionResult = GlobalEditResult;

export function createBoxTransactionAdapter(owner: GlobalProjectHistory, renderEpoch?: number) {
  function transact(label: string, prepare: (before: BoxStateSource) => BoxStateSource, boundary?: GroupTool | 'finish' | 'delete', target?: ConstructionTarget) {
    const current = () => (renderEpoch === undefined || renderEpoch === owner.getEpoch())
      && (renderEpoch === undefined || owner.getPublication().activeWorkspace === 'construction');
    if (!current()) return { outcome: 'rejected' as const, error: new Error('Select the current source. ' + sameSketchRequired) };
    const action: Parameters<typeof owner.transact>[2] = tx => {
      const project = owner.getSnapshot();
      const scope = boundary === 'delete' ? getBoxScope(project) : owner.getBoxScope();
      const before = scope.box;
      const next = prepare(before);
      if (boundary === 'finish' && projectDataEqual(boxStateFields(next).data, boxStateFields(getBoxScope(project).box).data)) return 'noop';
      if (!boundary && next === before) return 'noop';
      if (!next || Object.keys(before).some(key => !Object.hasOwn(next, key))) throw new TypeError('Incomplete BOX candidate');
      if (before.svgModel.drawingSource) {
        tx.update(frame => ({ ...frame, boxSources: { ...frame.boxSources,
          sketches: { ...frame.boxSources!.sketches, [scope.id]: next } } }));
      } else {
        tx.update(frame => ({ ...frame, box: boxStateFields(next) }));
      }
      return 'accept';
    };
    if (boundary === 'finish') return owner.acceptConstructionDraft(label, action, current);
    if (boundary === 'delete') return owner.commitConstructionDeletion(action, current);
    if (boundary) return owner.beginConstructionDraft(boundary, action, current, target);
    return owner.transact('box', label, action, current);
  }
  function deleteConstructionOperation(entryId: string, evaluate: (box: BoxStateSource) => BoxStateSource) {
    return transact('Delete construction operation', before => {
      const project = owner.getSnapshot();
      const entry = project.chronology?.find(entry => entry.id === entryId);
      const target = entry && entry.kind !== 'sketch' && historyConstructionTarget(entry);
      if (!target || !entry || entry.sourceId !== getBoxScope(project).id) {
        throw new Error('Select the construction operation in History before deleting it.');
      }
      const candidate = removeConstructionOperation(before, target);
      try {
        return evaluate(candidate);
      } catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        throw new Error(`Cannot delete this operation while keeping the remaining construction valid. Repair the source or remaining operations and retry. ${reason}`);
      }
    }, 'delete');
  }
  return { transact, deleteConstructionOperation,
    beginConstructionDraft: (tool: GroupTool, prepare: (before: BoxStateSource) => BoxStateSource, target?: ConstructionTarget) => transact(`Start ${tool} session`, prepare, tool, target),
    finishConstructionDraft: (label: string, prepare: (before: BoxStateSource) => BoxStateSource) => transact(label, prepare, 'finish'),
  };
}
