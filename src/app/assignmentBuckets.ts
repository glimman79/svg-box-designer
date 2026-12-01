import type { EdgeAssignment, EdgeAssignmentBucket } from '../svgUtils';
import { hasConnectionLabelPrefix } from './connectionLabels';

export const isEdgeAssignmentBucket = (assignment: EdgeAssignment | EdgeAssignmentBucket | undefined): assignment is EdgeAssignmentBucket => (
  !!assignment && ('edgeAssignment' in assignment || 'slotAssignments' in assignment)
);

export const toEdgeAssignmentBucket = (assignment: EdgeAssignment | EdgeAssignmentBucket | undefined): EdgeAssignmentBucket | undefined => {
  if (!assignment) {
    return undefined;
  }

  if (isEdgeAssignmentBucket(assignment)) {
    return assignment;
  }

  if (hasConnectionLabelPrefix(assignment.connectionId, 'TB', 'W')) {
    return { edgeAssignment: assignment };
  }

  if (hasConnectionLabelPrefix(assignment.connectionId, 'S')) {
    return { slotAssignments: [assignment] };
  }

  return { edgeAssignment: assignment };
};

export const getBucketEdgeAssignment = (assignment: EdgeAssignment | EdgeAssignmentBucket | undefined) => (
  toEdgeAssignmentBucket(assignment)?.edgeAssignment
);

export const getBucketSlotAssignments = (assignment: EdgeAssignment | EdgeAssignmentBucket | undefined) => (
  toEdgeAssignmentBucket(assignment)?.slotAssignments ?? []
);

export function assignedConnectionIds(assignment: EdgeAssignment | EdgeAssignmentBucket | undefined) {
  const bucket = toEdgeAssignmentBucket(assignment);
  return [bucket?.edgeAssignment?.connectionId, ...(bucket?.slotAssignments ?? []).map(slot => slot.connectionId)]
    .filter((id): id is string => Boolean(id));
}

/** Project an assignment bucket by semantic connection identity. */
export function filterAssignmentMembers(assignment: EdgeAssignment | EdgeAssignmentBucket, keep: (id: string) => boolean) {
  const bucket = toEdgeAssignmentBucket(assignment);
  if (!bucket) return undefined;
  const edgeAssignment = bucket.edgeAssignment && keep(bucket.edgeAssignment.connectionId) ? bucket.edgeAssignment : undefined;
  const slots = bucket.slotAssignments;
  const slotAssignments = slots?.filter(slot => keep(slot.connectionId));
  if (!edgeAssignment && !slotAssignments?.length) return undefined;
  if (edgeAssignment === bucket.edgeAssignment && slotAssignments?.length === slots?.length) return bucket;
  return { ...(edgeAssignment && { edgeAssignment }), ...(slotAssignments?.length && { slotAssignments }) };
}
