import { buildTopologyGraph, hasUsableStraightContour, IMPORT_REPAIR_CANDIDATE_TOLERANCE_MM, linesIntersect,
  type Point, type SvgEdge, type TopologyNode } from './svgUtils';

export type SvgEndpointRepair = {
  memberIds: string[];
  gapMm: number;
  from: [Point, Point];
  to: Point;
};

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const withinTolerance = (a: Point, b: Point) => {
  // Decimal input and unit conversion can put an exact boundary a few ulps
  // above 0.1. Cap the comparison allowance for large coordinate origins.
  const scale = Math.max(1, Math.abs(a.x), Math.abs(a.y), Math.abs(b.x), Math.abs(b.y));
  return distance(a, b) <= IMPORT_REPAIR_CANDIDATE_TOLERANCE_MM + Math.min(1e-9, 2 * Number.EPSILON * scale);
};

type Gap = { a: TopologyNode; b: TopologyNode; to: Point };

export function repairEndpointGaps(edges: SvgEdge[], explicitContours: string[][]) {
  const explicitIds = new Set(explicitContours.flat());
  const explicit = edges.filter(edge => explicitIds.has(edge.id));
  const loose = edges.filter(edge => !explicitIds.has(edge.id));
  const graph = buildTopologyGraph(loose, 0);
  const invalid = new Set(graph.chains.filter(chain => chain.classification === 'SelfIntersecting'
    || chain.classification === 'Branching').flatMap(chain => chain.segmentIds));
  const otherVertices = explicit.flatMap(edge => [edge.start, edge.end]);
  const partners = new Map(graph.nodes.filter(node => node.degree === 1).map(node => [node,
    graph.nodes.filter(other => other !== node && withinTolerance(node.point, other.point))]));
  const ambiguous = new Set<string>();
  const gaps: Gap[] = [];
  const proposed = new Map<string, Point>();
  for (const [a, nearby] of partners) {
    if (!nearby.some(node => node.degree === 1)) continue;
    const [b] = nearby;
    if (nearby.length !== 1 || partners.get(b)?.length !== 1
      || otherVertices.some(point => withinTolerance(a.point, point) || withinTolerance(b.point, point))) {
      for (const id of a.connectedSegmentIds) ambiguous.add(id);
      continue;
    }
    if (proposed.has(a.id)) continue;
    const to = { x: a.point.x + (b.point.x - a.point.x) / 2, y: a.point.y + (b.point.y - a.point.y) / 2 };
    gaps.push({ a, b, to });
    proposed.set(a.id, to);
    proposed.set(b.id, to);
  }

  const placed = graph.segments.map(edge => ({ id: edge.id, source: edge.sourceElementId,
    start: proposed.get(edge.startNodeId) ?? edge.start, end: proposed.get(edge.endNodeId) ?? edge.end }));
  const placedById = new Map(placed.map(edge => [edge.id, edge]));
  const segmentById = new Map(graph.segments.map(edge => [edge.id, edge]));
  const gapByMember = new Map<string, Gap[]>();
  for (const gap of gaps) {
    for (const id of new Set([...gap.a.connectedSegmentIds, ...gap.b.connectedSegmentIds])) {
      gapByMember.set(id, [...(gapByMember.get(id) ?? []), gap]);
    }
  }
  const repaired = new Map<string, SvgEdge>();
  const repairs: SvgEndpointRepair[] = [];
  if (gaps.length) {
    const candidateGraph = buildTopologyGraph(placed, 0);
    const nodes = new Map(candidateGraph.nodes.map(node => [node.id, node.point]));
    const originalAndProposed = [...edges, ...placed];
    for (const chain of candidateGraph.chains) {
      const members = new Set(chain.segmentIds);
      const joins = new Set(chain.segmentIds.flatMap(id => gapByMember.get(id) ?? []));
      if (!joins.size) continue;
      const changed = chain.segmentIds.filter(id => gapByMember.has(id));
      const usable = chain.classification === 'ClosedLoop'
        && !chain.segmentIds.some(id => invalid.has(id))
        && hasUsableStraightContour(chain.nodeIds.slice(0, -1).map(id => nodes.get(id)!))
        && changed.every(id => {
          const before = segmentById.get(id)!, after = placedById.get(id)!;
          return distance(before.start, after.start) + distance(before.end, after.end) < before.length / 2;
        });
      const crossesOtherGeometry = usable && changed.some(id => {
        const edge = placedById.get(id)!;
        return originalAndProposed.some(other => !members.has(other.id) && linesIntersect(edge, other, 0));
      });
      if (!usable || crossesOtherGeometry) {
        for (const id of members) ambiguous.add(id);
        continue;
      }
      const memberIds = [...members].sort();
      for (const { a, b, to } of joins) {
        repairs.push({ memberIds, gapMm: distance(a.point, b.point), from: [a.point, b.point], to });
      }
      for (const id of changed) repaired.set(id, placedById.get(id)!);
    }
  }

  return { edges: edges.map(edge => repaired.get(edge.id) ?? edge), repairs, ambiguousMembers: [...ambiguous] };
}
