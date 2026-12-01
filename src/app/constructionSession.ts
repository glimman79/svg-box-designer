import { assignedConnectionIds, filterAssignmentMembers } from './assignmentBuckets';
import { completedGroupField, connectionGroups, constructionGroupField, constructionMembers, type ConstructionTarget } from './connectionGroups';
import { projectDataEqual } from './projectDataEqual';
import type { BoxStateSource } from './projectState';
import { planSConnection } from './sGeometry';
import { validateTBGroupMembers } from './tbWorkflow';
import { validateWallConnection } from './wallAuthoring';

export function finishConstructionSession(box: BoxStateSource, target: ConstructionTarget, accepted: BoxStateSource, validateOnly = false) {
  const { tool } = target;
  const group = connectionGroups(box, tool).find(g => g.groupId === target.groupId);
  const ids = group?.connectionIds ?? [];
  const assigned = new Set(Object.values(box.edgeAssignments).flatMap(assignedConnectionIds));
  const authoring = group?.isActive && !constructionMembers(accepted, target).length;
  let end = ids.length;
  while (authoring && end > 0) {
    const id = ids[end - 1];
    if (assigned.has(id) || box.connections[id]?.explicitlyAdded || accepted.connections[id] || (tool !== 'TB' && box.connections[id]?.hasAuthoredParameters)) break;
    end--;
  }
  const trailing = ids.slice(end);
  const members = constructionMembers(box, target).filter(id => !trailing.includes(id));
  if (tool === 'TB') validateTBGroupMembers(members, box.connections, box.edgeAssignments, box.svgModel);
  if (!members.length) throw new Error(`Complete a ${tool} connection before finishing or applying.`);
  for (const id of members) {
    const connection = box.connections[id];
    if (connection?.prefix !== tool) throw new Error('Select a current construction connection.');
    if (tool === 'W') validateWallConnection(box.svgModel, box.edgeAssignments, box.connections, id);
    if (connection.prefix === 'S' && !planSConnection(box.svgModel, box.edgeAssignments, connection, box.panelManager)) {
      throw new Error(`${id} must have exactly one S-A edge and one S-B edge.`);
    }
  }
  if (validateOnly) return box;

  const next = { ...box, assignmentTargetConnectionId: null, displayConnectionId: null, selectedEdgeId: null };
  if (authoring && group) {
    const finished = { ...group, connectionIds: ids.slice(0, end), isActive: false };
    next[constructionGroupField[tool]] = finished;
    const field = completedGroupField[tool];
    const groups = box[field] ?? [];
    next[field] = groups.some(g => g.groupId === group.groupId)
      ? groups.map(g => g.groupId === group.groupId ? finished : g) : [...groups, finished];
    const explicitlyAdded = members.filter(id => box.connections[id].explicitlyAdded);
    if (trailing.length || explicitlyAdded.length) {
      next.connections = { ...box.connections };
      for (const id of trailing) delete next.connections[id];
      for (const id of explicitlyAdded) {
        const { explicitlyAdded: _draftOnly, ...connection } = box.connections[id];
        next.connections[id] = connection;
      }
    }
  }
  return next;
}

function memberAssignments(box: BoxStateSource, keep: (id: string) => boolean) {
  return Object.fromEntries(Object.entries(box.edgeAssignments).flatMap(([edgeId, assignment]) => {
    const filtered = filterAssignmentMembers(assignment, keep);
    return filtered ? [[edgeId, filtered]] : [];
  }));
}

export const fixedMembershipMessage = 'Accepted construction membership is fixed. Delete the History operation and create a new group to change its pairs.';

/** Protect the accepted target even when a caller invokes the owner directly. */
export function validateConstructionDraft(accepted: BoxStateSource, candidate: BoxStateSource,
  target: ConstructionTarget, finishing = false) {
  const original = constructionMembers(accepted, target);
  const next = constructionMembers(candidate, target);
  const allowed = new Set(original.length ? original : next);
  const targetGroup = (box: BoxStateSource) => connectionGroups(box, target.tool).find(group => group.groupId === target.groupId);
  const group = targetGroup(candidate);
  if (!original.length) {
    if (!group || !next.length || group.isActive === finishing || next.length !== group.connectionIds.length || allowed.size !== next.length) {
      throw new Error('A new construction session must own one group of pairs.');
    }
    if (next.some(id => accepted.connections[id])) throw new Error(fixedMembershipMessage);
  }
  if (original.length && !projectDataEqual(targetGroup(accepted), group)) {
    throw new Error(fixedMembershipMessage);
  }
  if (original.length && (!projectDataEqual(original, next)
    || !projectDataEqual(memberAssignments(accepted, id => allowed.has(id)), memberAssignments(candidate, id => allowed.has(id))))) {
    throw new Error(fixedMembershipMessage);
  }
  if (!projectDataEqual(memberAssignments(accepted, id => !allowed.has(id)), memberAssignments(candidate, id => !allowed.has(id)))
    || !projectDataEqual(Object.fromEntries(Object.entries(accepted.connections).filter(([id]) => !allowed.has(id))),
      Object.fromEntries(Object.entries(candidate.connections).filter(([id]) => !allowed.has(id))))) {
    throw new Error('Construction changes must stay within the open History operation.');
  }
  if (original.length > 1) {
    const properties = (box: BoxStateSource, id: string) => box.connections[id].properties as Record<string, unknown>;
    const keys = new Set(original.flatMap(id => [...Object.keys(properties(accepted, id)), ...Object.keys(properties(candidate, id))]));
    for (const key of keys) {
      const values = original.map(id => properties(candidate, id)[key]);
      if (original.some((id, i) => properties(accepted, id)[key] !== values[i]) && values.some(value => value !== values[0])) {
        throw new Error('Edit shared parameters for the whole construction group.');
      }
    }
  }
  for (const tool of Object.keys(constructionGroupField) as Array<keyof typeof constructionGroupField>) {
    const otherGroups = (box: BoxStateSource) => connectionGroups(box, tool)
      .filter(group => tool !== target.tool || group.groupId !== target.groupId);
    if (!projectDataEqual(otherGroups(accepted), otherGroups(candidate))) throw new Error(fixedMembershipMessage);
  }
}

export function removeConstructionOperation(box: BoxStateSource, target: ConstructionTarget): BoxStateSource {
  const ids = new Set(constructionMembers(box, target));
  if (!ids.size) throw new Error('Select an existing construction operation in History.');
  const sharedMember = connectionGroups(box, target.tool).some(group => group.groupId !== target.groupId
    && group.connectionIds.some(id => ids.has(id)));
  if (sharedMember) throw new Error('Cannot delete this operation because another group owns one of its pairs. Review the saved group definitions.');
  const completed = completedGroupField[target.tool];
  const current = constructionGroupField[target.tool];
  const workflowGroupOrder = { ...box.workflowGroupOrder };
  if (target.groupId) delete workflowGroupOrder[target.groupId];
  return { ...box, workflowGroupOrder,
    ...(target.groupId && {
      [completed]: (box[completed] ?? []).filter(group => group.groupId !== target.groupId),
      [current]: box[current]?.groupId === target.groupId ? null : box[current],
    }),
    connections: Object.fromEntries(Object.entries(box.connections).filter(([id]) => !ids.has(id))),
    edgeAssignments: memberAssignments(box, id => !ids.has(id)),
    assignmentTargetConnectionId: null, displayConnectionId: null, selectedEdgeId: null,
  };
}
