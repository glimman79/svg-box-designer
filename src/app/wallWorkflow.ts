import { newIdentityToken } from './constructionOperations';
import { getBucketEdgeAssignment, toEdgeAssignmentBucket } from './assignmentBuckets';
import { getNextConnectionLabel, parseConnectionLabel } from './connectionLabels';
import type { ConnectionGroup, ConnectionMap } from './connectionTypes';
import { complementaryWallRole, getWallAssignments, normalizeWallConnection } from './wallAuthoring';
import type { EdgeAssignmentRecord, SvgDocumentModel } from '../svgUtils';

export type ActiveWallGroup = ConnectionGroup;
export const buildWallWorkflowGroups = (connections: ConnectionMap, active: ActiveWallGroup | null,
  completed: ActiveWallGroup[], order: Record<string, number>) => {
  const finished = completed.map((group) => ({ id: group.groupId,
    labels: group.connectionIds.filter((id) => connections[id]?.prefix === 'W'), isActive: false,
    orderIndex: order[group.groupId] })).filter((group) => group.labels.length);
  if (!active?.isActive) return finished;
  const labels = active.connectionIds.filter((id) => connections[id]?.prefix === 'W');
  return labels.length ? [...finished, { id: active.groupId, labels, isActive: true, orderIndex: order[active.groupId] }] : finished;
};
const createWall = (id: string) => ({ id, prefix: 'W' as const, properties: { fingerWidthMm: 9, isFingerWidthManual: false } });
const following = (id: string) => { const parsed = parseConnectionLabel(id); return parsed ? `${parsed.prefix}${parsed.number + 1}` : null; };

export const startWallGroupWorkflow = (connections: ConnectionMap) => {
  const connectionId = getNextConnectionLabel('W', Object.keys(connections));
  return {
    connections: { ...connections, [connectionId]: createWall(connectionId) },
    selectedLabelId: connectionId,
    activeWallGroup: { groupId: newIdentityToken(), connectionIds: [connectionId], isActive: true } as ActiveWallGroup,
  };
};

/** The production Wall edge-click command. Tests use this same command rather than recreating UI behavior. */
export const assignWallEdge = (model: SvgDocumentModel, assignments: EdgeAssignmentRecord,
  connections: ConnectionMap, connectionId: string, edgeId: string) => {
  const authored = getWallAssignments(model, assignments, connectionId);
  if (authored.length >= 2) throw new Error(`${connectionId} is complete.`);
  const bucket = toEdgeAssignmentBucket(assignments[edgeId]) ?? {};
  if (bucket.edgeAssignment) throw new Error('This edge already has a TB assignment.');
  const role = authored.length === 0 ? 'A' : complementaryWallRole(authored[0].role);
  return normalizeWallConnection(model, {
    ...assignments,
    [edgeId]: { ...bucket, edgeAssignment: { connectionId, edgeRole: role } },
  }, connections, connectionId);
};

export const authorWallEdge = (model: SvgDocumentModel, assignments: EdgeAssignmentRecord,
  connections: ConnectionMap, group: ActiveWallGroup, connectionId: string, edgeId: string) => {
  const nextAssignments = assignWallEdge(model, assignments, connections, connectionId, edgeId);
  const complete = getWallAssignments(model, nextAssignments, connectionId).length === 2;
  if (!complete) return { assignments: nextAssignments, connections, activeWallGroup: group, selectedLabelId: connectionId };
  const candidate = following(connectionId)!;
  const nextId = connections[candidate] && !group.connectionIds.includes(candidate)
    ? getNextConnectionLabel('W', Object.keys(connections)) : candidate;
  const previous = connections[connectionId];
  const nextConnections = connections[nextId] || previous?.prefix !== 'W' ? connections : {
    ...connections, [nextId]: { id: nextId, prefix: 'W' as const, properties: { ...previous.properties } },
  };
  return {
    assignments: nextAssignments,
    connections: nextConnections,
    activeWallGroup: group.connectionIds.includes(nextId) ? group : { ...group, connectionIds: [...group.connectionIds, nextId] },
    selectedLabelId: nextId,
  };
};

export const finishWallGroupWithTrailingCleanup = (group: ActiveWallGroup, connections: ConnectionMap,
  assignments: EdgeAssignmentRecord) => {
  const trailing = group.connectionIds.at(-1);
  const empty = !!trailing && !connections[trailing]?.hasAuthoredParameters && !Object.values(assignments).some((bucket) => getBucketEdgeAssignment(bucket)?.connectionId === trailing);
  return {
    connections: empty ? Object.fromEntries(Object.entries(connections).filter(([id]) => id !== trailing)) as ConnectionMap : connections,
    activeWallGroup: { ...group, connectionIds: empty ? group.connectionIds.slice(0, -1) : group.connectionIds, isActive: false },
  };
};
