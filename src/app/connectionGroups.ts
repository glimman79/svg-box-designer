import type { BoxChronologyEntry } from './constructionOperations';
import type { BoxProjectData } from './projectState';

export const constructionGroupField = { TB: 'activeTBGroup', W: 'activeWallGroup', S: 'activeSGroup' } as const;
export const completedGroupField = { TB: 'completedTBGroups', W: 'completedWallGroups', S: 'completedSGroups' } as const;
export type GroupTool = keyof typeof constructionGroupField;

export function connectionGroups(box: BoxProjectData, tool: GroupTool) {
  const completed = box[completedGroupField[tool]] ?? [];
  const current = box[constructionGroupField[tool]];
  return current ? [...completed.filter(group => group.groupId !== current.groupId), current] : completed;
}

export type ConstructionTarget = { tool: GroupTool; groupId?: string; connectionId?: string };

export function isGroupTool(kind: string): kind is GroupTool {
  return kind === 'TB' || kind === 'W' || kind === 'S';
}

export function constructionMembers(box: BoxProjectData, target: ConstructionTarget): string[] {
  const ids = target.groupId
    ? connectionGroups(box, target.tool).find(group => group.groupId === target.groupId)?.connectionIds ?? []
    : target.connectionId ? [target.connectionId] : [];
  return ids.filter(id => box.connections[id]?.prefix === target.tool);
}

export function historyConstructionTarget(entry: BoxChronologyEntry): ConstructionTarget | null {
  return isGroupTool(entry.kind) ? { tool: entry.kind, groupId: entry.groupId, connectionId: entry.connectionId } : null;
}
