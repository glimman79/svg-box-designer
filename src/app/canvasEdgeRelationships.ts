export { collectSourceEdgeAuthoringClaims } from './authoringRelationships';
import { auditGeneratedGeometryRelationships, buildGeometryRelationshipIndex } from './geometryRelationships';
import type { GeometryRelationship, GeometryRelationshipIndex, SourceRelationshipView } from './geometryRelationships';
import type { FinalGeometry } from './finalGeometry';
import type { ManufacturingGeometry } from './manufacturingGeometry';
import type { ConnectionMap } from './connectionTypes';
import type { GeneratedGeometryItem } from './generatedGeometryTypes';

/** Stable UI key. Edge ids are local to a panel and must never be used alone. */
export const sourceEdgeRelationshipKey = (panelId: string, sourceEdgeId: string) => `${panelId}\u0000${sourceEdgeId}`;

export type CanvasEdgeRelationshipState = Readonly<{
  index: GeometryRelationshipIndex;
  bySource: ReadonlyMap<string, SourceRelationshipView>;
}>;

/** Generic, immutable canvas projection of the canonical relationship index. */
export const deriveCanvasEdgeRelationshipState = (relationships: ReadonlyArray<GeometryRelationship>): CanvasEdgeRelationshipState => {
  const index = buildGeometryRelationshipIndex(relationships);
  return Object.freeze({
    index,
    bySource: new Map(index.sources.map((view) => [sourceEdgeRelationshipKey(view.source.panelId, view.source.sourceEdgeId), view])),
  });
};

export const deriveGeneratedCanvasEdgeRelationshipState = (items: ReadonlyArray<GeneratedGeometryItem>): CanvasEdgeRelationshipState => {
  const audited = auditGeneratedGeometryRelationships(items);
  const state = deriveCanvasEdgeRelationshipState(audited.relationships);
  return Object.freeze({ ...state, index: buildGeometryRelationshipIndex(audited.relationships, audited.diagnostics) });
};

/** Select retained composed segments and slot features using generator provenance. */
export function constructionHighlightPaths(final: FinalGeometry, preview: ManufacturingGeometry,
  items: ReadonlyArray<GeneratedGeometryItem>, connections: ConnectionMap, members: ReadonlySet<string>) {
  const operationIds = new Set([...members].map(id => `operation:${connections[id].prefix}:${id}`));
  const profiles = new Set(final.generatedProfiles
    .filter(profile => operationIds.has(profile.operationId)).map(profile => profile.id));
  const featureIds = new Set(items.filter(item => item.kind === 'SLOT_PATH' && operationIds.has(item.operationId))
    .map(item => item.id.replace(/^generated:/, 'final-')));
  return [
    ...final.contours.flatMap(contour => {
      const points = contour.points;
      const segmentIds = contour.segmentProfileIds;
      if (!points || segmentIds?.length !== points.length) return [];
      // Manufacturing offsets can change segment topology. Use the existing composed
      // design segments, whose profile identities remain aligned with their points.
      const d = segmentIds.map((id, i) => {
        if (!id || !profiles.has(id)) return '';
        const start = points[i], end = points[(i + 1) % points.length];
        return `M ${start.x} ${start.y} L ${end.x} ${end.y}`;
      }).filter(Boolean).join(' ');
      return d ? [{ id: contour.id, d }] : [];
    }),
    ...preview.contours.flatMap(contour => featureIds.has(contour.id) && contour.pathD
      ? [{ id: contour.id, d: contour.pathD }] : []),
  ];
}
