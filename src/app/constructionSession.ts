import { assignedConnectionIds } from './assignmentBuckets';
import { connectionGroups, constructionGroupField, type GroupTool } from './connectionGroups';
import type { BoxStateSource } from './projectState';
import { planSConnection } from './sGeometry';
import { validateTBGroupMembers } from './tbWorkflow';
import { validateWallConnection } from './wallAuthoring';

type Target = { tool: GroupTool; groupId?: string; connectionId?: string };

/** Resolve against this frame so continuations remain part of the original session. */
export function constructionMembers(box: BoxStateSource, target: Target, accepted: BoxStateSource) {
  const group = connectionGroups(box, target.tool).find(g => g.groupId === target.groupId);
  const members = new Set(group?.connectionIds ?? (target.connectionId ? [target.connectionId] : []));
  // Explicit Add creates a standalone definition, even inside a group session.
  for (const connection of Object.values(box.connections)) {
    if (connection.prefix === target.tool && !accepted.connections[connection.id]) members.add(connection.id);
  }
  return [...members];
}

export function finishConstructionSession(box: BoxStateSource, target: Target, accepted: BoxStateSource, validateOnly = false) {
  const { tool } = target;
  const group = connectionGroups(box, tool).find(g => g.groupId === target.groupId);
  const ids = group?.connectionIds ?? [];
  const assigned = new Set(Object.values(box.edgeAssignments).flatMap(assignedConnectionIds));
  let end = ids.length;
  while (group?.isActive && end > 0) {
    const id = ids[end - 1];
    if (assigned.has(id) || accepted.connections[id] || (tool !== 'TB' && box.connections[id]?.hasAuthoredParameters)) break;
    end--;
  }
  const trailing = ids.slice(end);
  const members = constructionMembers(box, target, accepted).filter(id => !trailing.includes(id));
  if (group?.isActive && end === 0 && members.length) throw new Error(`Complete the ${tool} group before finishing or applying.`);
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
  if (group?.isActive) {
    const finished = { ...group, connectionIds: ids.slice(0, end), isActive: false };
    next[constructionGroupField[tool]] = finished;
    const field = tool === 'TB' ? 'completedTBGroups' : tool === 'W' ? 'completedWallGroups' : 'completedSGroups';
    const groups = box[field] ?? [];
    next[field] = groups.some(g => g.groupId === group.groupId)
      ? groups.map(g => g.groupId === group.groupId ? finished : g) : [...groups, finished];
    if (trailing.length) {
      next.connections = { ...box.connections };
      for (const id of trailing) delete next.connections[id];
    }
  }
  return next;
}
