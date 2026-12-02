import type { Point, SvgDocumentModel, SvgPanel } from '../svgUtils';
import type { SvgSketchGeometry } from '../svgSketchGeometry';
import type { DrawingSketchV2 } from './drawingTypes';
import type { CapturedData } from './projectState';

export function populateSvgSketch(sketch: DrawingSketchV2, geometry: SvgSketchGeometry) {
  if (!geometry.edges.length) throw new Error('No straight geometry was found in the SVG.');
  const pointIds = new Map<string, string>();
  function pointId({ x, y }: Point) {
    const key = `${x},${y}`;
    const existing = pointIds.get(key);
    if (existing) return existing;
    const id = `point-import-${pointIds.size + 1}`;
    pointIds.set(key, id);
    sketch.points[id] = { id, x, y };
    return id;
  }
  for (const { id, start, end } of geometry.edges) {
    sketch.entities[id] = { id, type: 'line', startPointId: pointId(start), endPointId: pointId(end) };
    sketch.entityOrder.push(id);
  }
  return sketch;
}

function panelMembership(panels: readonly CapturedData<SvgPanel>[], entityId: (edgeId: string) => string) {
  const contourKey = (ids: readonly string[]) => JSON.stringify(ids.map(entityId).sort());
  const keys = new Map(panels.map(panel => [panel.id, contourKey(panel.outerEdgeIds)]));
  return panels.map(panel => JSON.stringify([
    keys.get(panel.id),
    panel.innerEdgeIds.map(contourKey).sort(),
    panel.parentPanelId ? keys.get(panel.parentPanelId) : null,
  ])).sort();
}

export function validateSvgSketchPanels(geometry: SvgSketchGeometry, model: CapturedData<SvgDocumentModel>) {
  const expected = panelMembership(geometry.panels, id => id);
  const entities = new Map(model.edges.map(edge => [edge.id, edge.drawingEntityId!]));
  const actual = panelMembership(model.panels, id => entities.get(id)!);
  if (expected.length !== actual.length || expected.some((panel, index) => panel !== actual[index])) {
    const loops = geometry.importDiagnostics;
    const detail = loops?.touchingLoopsFound || loops?.overlappingLoopsFound ? ' Touching or overlapping contours were detected.' : '';
    const expectedEdges = new Set(geometry.panels.flatMap(panel => [...panel.outerEdgeIds, ...panel.innerEdgeIds.flat()]));
    const projectedEdges = new Set(entities.values());
    const missing = geometry.edges.find(edge => expectedEdges.has(edge.id) && !projectedEdges.has(edge.id));
    const location = missing ? ` Check the contour at ${missing.source}.` : '';
    throw new Error(`The SVG has closed contours that cannot transfer safely to Sketch panels.${detail}${location} Separate touching, overlapping or branching geometry and check the closed contours before retrying.`);
  }
}
