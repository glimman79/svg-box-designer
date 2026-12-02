import { buildTopologyGraph, type Point, type SvgDocumentModel } from '../svgUtils';
import type { SvgSketchGeometry } from '../svgSketchGeometry';
import type { SvgEndpointRepair } from '../svgSketchRepair';
import type { DrawingSketchV2 } from './drawingTypes';
import type { CapturedData } from './projectState';

export function populateSvgSketch(sketch: DrawingSketchV2, geometry: SvgSketchGeometry) {
  if (!geometry.edges.length) throw new Error('No straight geometry was found in the SVG.');
  const contours = new Map(geometry.explicitContours?.flatMap((ids, index) => ids.map(id => [id, index] as const)));
  const pointIds = new Map<string, string>();
  function pointId({ x, y }: Point, contour: number | undefined) {
    const key = `${contour}:${x},${y}`;
    const existing = pointIds.get(key);
    if (existing) return existing;
    const id = `point-import-${pointIds.size + 1}`;
    pointIds.set(key, id);
    sketch.points[id] = { id, x, y };
    return id;
  }
  for (const { id, start, end } of geometry.edges) {
    const contour = contours.get(id);
    sketch.entities[id] = { id, type: 'line', startPointId: pointId(start, contour), endPointId: pointId(end, contour) };
    sketch.entityOrder.push(id);
  }
  sketch.svgImported = true;
  return sketch;
}

const reasons = {
  IsolatedSegment: 'Open line',
  OpenChain: 'Open contour',
  Branching: 'Branching contour',
  SelfIntersecting: 'Self-intersecting contour',
  ClosedLoop: 'Contour cannot form a safe panel boundary',
  Unknown: 'Invalid contour',
};

type ImportIssue = { memberIds: string[]; reason: string; gapMm?: number };
export type SvgSketchImportSummary = {
  sourceId: string;
  panelCount: number;
  holeCount: number;
  repairs: SvgEndpointRepair[];
  issues: ImportIssue[];
  message: string;
};

const formatMm = (value: number) => Number(value.toPrecision(10));
const formatPoint = ({ x, y }: Point) => `(${formatMm(x)}, ${formatMm(y)})`;

export function summarizeSvgSketchImport(geometry: SvgSketchGeometry,
  model: CapturedData<SvgDocumentModel>, sourceId: string): SvgSketchImportSummary {
  const repairs = geometry.repairs ?? [];
  const ambiguous = new Set(geometry.ambiguousMembers);
  const projected = new Set(model.edges.map(edge => edge.drawingEntityId));
  const omitted = new Map(geometry.edges.filter(edge => !projected.has(edge.id)).map(edge => [edge.id, edge]));
  const groups = (geometry.explicitContours ?? []).map(ids => ids.flatMap(id => {
    const edge = omitted.get(id);
    omitted.delete(id);
    return edge ? [edge] : [];
  }));
  groups.push([...omitted.values()]);
  const issues: ImportIssue[] = groups.flatMap(edges => buildTopologyGraph(edges, 0).chains.map(chain => ({
    memberIds: chain.segmentIds,
    reason: (chain.classification === 'OpenChain' || chain.classification === 'IsolatedSegment')
      && chain.segmentIds.some(id => ambiguous.has(id)) ? 'No unambiguous, safe endpoint repair' : reasons[chain.classification],
    ...(chain.classification === 'OpenChain' && { gapMm: chain.gapDistance }),
  })));
  const message = [
    `Automatic repairs: ${repairs.length}`,
    ...repairs.map((repair, index) => `Repair ${index + 1} closed a ${formatMm(repair.gapMm)} mm gap on a ${repair.memberIds.length}-edge contour. Endpoints ${formatPoint(repair.from[0])} and ${formatPoint(repair.from[1])} joined at ${formatPoint(repair.to)} mm.`),
    `Open or invalid figures: ${issues.length}`,
    ...issues.map((issue, index) => `Figure ${index + 1} · ${issue.reason}${issue.gapMm === undefined ? '' : ` (${formatMm(issue.gapMm)} mm gap)`}.`),
  ].join('\n');
  return { sourceId, panelCount: model.panels.length, holeCount: model.panels.reduce((total, panel) => total + panel.innerContours.length, 0),
    repairs, issues, message };
}
