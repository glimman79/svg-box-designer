import { resolveDrawingArc } from './drawingArcGeometry.js';

export type WorkspaceId = 'drawing' | 'puzzle' | 'construction';

export type SupportedWorkspace = Exclude<WorkspaceId, 'puzzle'>;

export const DEFAULT_WORKSPACE: SupportedWorkspace = 'construction';

export const selectWorkspace = (current: SupportedWorkspace, requested: WorkspaceId): SupportedWorkspace => (
  requested === 'drawing' || requested === 'construction' ? requested : current
);

export type SketchId = string;

/** A reusable point in Drawing model space, measured in the document unit. */
export type DrawingPoint = Readonly<{ x: number; y: number }>;

export type DrawingSketchPoint = Readonly<{ id: string; x: number; y: number }>;

export type DrawingLineEntity = Readonly<{
  id: string;
  type: 'line';
  startPointId: string;
  endPointId: string;
}>;
export type DrawingCircleEntity = Readonly<{
  id: string;
  type: 'circle';
  centerPointId: string;
  radius: number;
}>;
export type DrawingArcEntity = Readonly<{
  id: string;
  type: 'arc';
  centerPointId: string;
  radius: number;
  startPointId: string;
  endPointId: string;
  orientation: 'CCW' | 'CW';
}>;
export type DrawingLineEntityV1 = Readonly<{ id: string; type: 'line'; start: DrawingPoint; end: DrawingPoint }>;

/** Non-persistent geometry resolved from a line's point references. */
export type ResolvedDrawingLine = DrawingLineEntity & Readonly<{ start: DrawingPoint; end: DrawingPoint }>;
export type ResolvedDrawingCircle = DrawingCircleEntity & Readonly<{ center: DrawingPoint }>;
export type ResolvedDrawingArc = DrawingArcEntity & Readonly<{
  start: DrawingPoint; end: DrawingPoint; center: DrawingPoint; radius: number;
  startAngle: number; signedSweep: number; endAngle: number;
}>;

export type DrawingEntity = DrawingLineEntity | DrawingCircleEntity | DrawingArcEntity;

export type DrawingGeometryReference =
  | Readonly<{ kind: 'entity'; entityId: string }>
  | Readonly<{ kind: 'point'; entityId: string; point: 'start' | 'end' }>
  | Readonly<{ kind: 'sketchPoint'; pointId: string }>
  | Readonly<{ kind: 'datum'; datum: 'ORIGIN' | 'X_AXIS' | 'Y_AXIS' }>;
export type DrawingPointReference = Exclude<DrawingGeometryReference, { kind: 'entity' }>;
export type DrawingEntityReference = Extract<DrawingGeometryReference, { kind: 'entity' }>;
export type DrawingDimensionKind = 'ALIGNED_DISTANCE' | 'HORIZONTAL_DISTANCE' | 'VERTICAL_DISTANCE' | 'POINT_TO_LINE_DISTANCE' | 'LINE_TO_LINE_DISTANCE' | 'LINE_TO_LINE_ANGLE' | 'CIRCULAR_SIZE';
export type DrawingAngleSector = Readonly<{ sideA: -1 | 1; sideB: -1 | 1 }>;
export type DrawingDimensionRole = 'driving' | 'reference';
export type DrawingParallelConstraint = Readonly<{
  id: string;
  kind: 'PARALLEL';
  /** Canonical unordered Line pair: references[0].entityId is lexically first. */
  references: readonly [DrawingEntityReference, DrawingEntityReference];
}>;
export type DrawingPerpendicularConstraint = Readonly<{
  id: string;
  kind: 'PERPENDICULAR';
  /** Canonical unordered Line pair: references[0].entityId is lexically first. */
  references: readonly [DrawingEntityReference, DrawingEntityReference];
}>;
export type DrawingAxisConstraint = Readonly<{
  id: string;
  kind: 'HORIZONTAL' | 'VERTICAL';
  /** Stable semantic Line identity; coordinates remain owned by its SketchPoints. */
  references: readonly [DrawingEntityReference];
}>;
export type DrawingPointCoincidentConstraint = Readonly<{
  id: string;
  kind: 'COINCIDENT';
  variant: 'point-point';
  /** Canonical unordered pair of distinct stable SketchPoint identities. */
  references: readonly [Readonly<{ kind: 'sketchPoint'; pointId: string }>, Readonly<{ kind: 'sketchPoint'; pointId: string }>];
}>;
export type DrawingPointOnLinearSupportConstraint = Readonly<{
  id: string;
  kind: 'COINCIDENT';
  variant: 'point-linear-support';
  /** A point and a stable semantic linear edge; the edge's parent is irrelevant. */
  references: readonly [Readonly<{ kind: 'sketchPoint'; pointId: string }>, DrawingEntityReference];
}>;
export type DrawingPointOnCurveConstraint = Readonly<{
  id: string;
  kind: 'COINCIDENT';
  variant: 'point-curve';
  /** A stable SketchPoint constrained to a semantic curve entity. */
  references: readonly [Readonly<{ kind: 'sketchPoint'; pointId: string }>, DrawingEntityReference];
}>;
export type DrawingMidpointConstraint = Readonly<{
  id: string;
  kind: 'MIDPOINT';
  /** The existing SketchPoint constrained to the midpoint of the semantic Line. */
  references: readonly [Readonly<{ kind: 'sketchPoint'; pointId: string }>, DrawingEntityReference];
}>;
export type DrawingCoincidentConstraint = DrawingPointCoincidentConstraint | DrawingPointOnLinearSupportConstraint | DrawingPointOnCurveConstraint;
export type DrawingGeometricConstraint = DrawingParallelConstraint | DrawingPerpendicularConstraint | DrawingAxisConstraint | DrawingCoincidentConstraint | DrawingMidpointConstraint;
type DrawingDimensionBase = Readonly<{
  id: string;
  /** Persistent solver semantics. Reference dimensions contribute no constraint equation. */
  role: DrawingDimensionRole;
  /** Authoritative future target for driving dimensions; ignored for reference display. */
  value: number;
  placement: Readonly<{ kind: 'linear'; offset: number } | { kind: 'angular'; anchor: DrawingPoint; radius: number; offset: number } | { kind: 'radial'; anchor: DrawingPoint }>;
}>;
export type DrawingDimension =
  | (DrawingDimensionBase & Readonly<{
    kind: Exclude<DrawingDimensionKind, 'POINT_TO_LINE_DISTANCE' | 'LINE_TO_LINE_DISTANCE' | 'LINE_TO_LINE_ANGLE' | 'CIRCULAR_SIZE'>;
    references: readonly [DrawingPointReference, DrawingPointReference];
  }>)
  | (DrawingDimensionBase & Readonly<{
    kind: 'POINT_TO_LINE_DISTANCE';
    /**
     * Retained for schema compatibility with existing documents. Point-to-Line
     * movement ownership is derived from topology and is not controlled by this
     * historical record of selection order.
     */
    references: readonly [DrawingPointReference, DrawingEntityReference];
    movementPreference: 'point' | 'line';
  }>)
  | (DrawingDimensionBase & Readonly<{
    kind: 'LINE_TO_LINE_DISTANCE';
    /** Canonical unordered pair: references[0].entityId is lexically first. */
    references: readonly [DrawingEntityReference, DrawingEntityReference];
    /** Side of canonical Line B relative to canonical Line A's stable normal. */
    signedSide: -1 | 1;
  }>)
  | (DrawingDimensionBase & Readonly<{
    kind: 'LINE_TO_LINE_ANGLE';
    /** Canonical unordered pair: references[0].entityId is lexically first. */
    references: readonly [DrawingEntityReference, DrawingEntityReference];
    /** Signed half-plane membership relative to the canonical directed supports. */
    angleSector: DrawingAngleSector;
  }>)
  | (DrawingDimensionBase & Readonly<{
    kind: 'CIRCULAR_SIZE';
    mode: 'radius' | 'diameter';
    references: readonly [DrawingEntityReference];
  }>);

export type DrawingSketchV1 = {
  id: SketchId;
  name: string;
  entities: Record<string, DrawingLineEntityV1>;
  entityOrder: string[];
};

export type DrawingDocumentV1 = {
  schemaVersion: 1;
  unit: 'mm';
  sketches: Record<SketchId, DrawingSketchV1>;
  sketchOrder: SketchId[];
  activeSketchId: SketchId;
};

export type DrawingSketchV2 = Omit<DrawingSketchV1, 'entities'> & {
  svgImported?: true;
  points: Record<string, DrawingSketchPoint>;
  /** Entity values are a discriminated union; the intersection preserves the
   * historical Line lookup surface for Line-only algorithms during staged
   * geometry generalization. Shared entity dispatch must use DrawingEntity. */
  entities: Record<string, DrawingEntity> & Record<string, DrawingLineEntity>;
  dimensions: Record<string, DrawingDimension>;
  dimensionOrder: string[];
  geometricConstraints: Record<string, DrawingGeometricConstraint>;
  geometricConstraintOrder: string[];
};
export type DrawingDocumentV2 = Omit<DrawingDocumentV1, 'schemaVersion' | 'sketches'> & {
  schemaVersion: 2;
  sketches: Record<SketchId, DrawingSketchV2>;
};
/** Project storage admits zero Sketches. CAD algorithms receive a populated, targeted V2 view. */
export type ProjectDrawingDocument = Omit<DrawingDocumentV2, 'activeSketchId'> & {
  activeSketchId: SketchId | null;
};

export const createEmptyDrawingDocument = (): ProjectDrawingDocument => ({
  schemaVersion: 2, unit: 'mm', sketches: {}, sketchOrder: [], activeSketchId: null,
});

export const createEmptySketch = (id: SketchId, name: string): DrawingSketchV2 => ({
  id, name, points: {}, entities: {}, entityOrder: [], dimensions: {}, dimensionOrder: [],
  geometricConstraints: {}, geometricConstraintOrder: [],
});

/** Runtime input also accepts historical schema-v2 coordinate-embedded lines. */
export type DrawingDocument = DrawingDocumentV1 | DrawingDocumentV2;

export const DEFAULT_SKETCH_ID: SketchId = 'sketch-1';

export const createDrawingDocumentV1 = (): DrawingDocumentV1 => ({
  schemaVersion: 1,
  unit: 'mm',
  sketches: {
    [DEFAULT_SKETCH_ID]: {
      id: DEFAULT_SKETCH_ID,
      name: 'Sketch 1',
      entities: {},
      entityOrder: [],
    },
  },
  sketchOrder: [DEFAULT_SKETCH_ID],
  activeSketchId: DEFAULT_SKETCH_ID,
});

/** Explicit V1 migration. Restored dimensions with missing entities fail closed. */
export const migrateDrawingDocument = (document: DrawingDocument): DrawingDocumentV2 => {
  if (document.schemaVersion === 2) return {
    ...document,
    sketches: Object.fromEntries(Object.entries(document.sketches).map(([id, sourceSketch]) => {
      const legacySketch = sourceSketch as unknown as Omit<DrawingSketchV2, 'entities' | 'points'> & { points?: Record<string, DrawingSketchPoint>; entities: Record<string, DrawingEntity | DrawingLineEntityV1> };
      const points: Record<string, DrawingSketchPoint> = { ...(legacySketch.points ?? {}) };
      const entities = Object.fromEntries(Object.entries(legacySketch.entities).flatMap(([entityId, entity]): readonly (readonly [string, DrawingEntity])[] => {
        if (entity.type === 'circle') return Number.isFinite(entity.radius) && entity.radius > DRAWING_MODEL_SPACE_TOLERANCE
          && Number.isFinite(points[entity.centerPointId]?.x) && Number.isFinite(points[entity.centerPointId]?.y) ? [[entityId, entity] as const] : [];
        if (entity.type === 'arc') {
          return resolveDrawingArc(entity, points[entity.centerPointId], points[entity.startPointId], points[entity.endPointId])
            ? [[entityId, entity]] : [];
        }
        if ('startPointId' in entity) return [[entityId, entity] as const];
        // Legacy documents contain no authoritative connectivity metadata. Each endpoint
        // therefore receives a deterministic, independent identity; equal coordinates are not merged.
        const startPointId = `legacy:${entity.id}:start`, endPointId = `legacy:${entity.id}:end`;
        points[startPointId] = { id: startPointId, ...entity.start };
        points[endPointId] = { id: endPointId, ...entity.end };
        return [[entityId, { id: entity.id, type: 'line', startPointId, endPointId } satisfies DrawingLineEntity] as const];
      })) as Record<string, DrawingEntity>;
      const sketch = { ...legacySketch, points, entities,
        geometricConstraints: legacySketch.geometricConstraints ?? {},
        geometricConstraintOrder: legacySketch.geometricConstraintOrder ?? [],
      } as DrawingSketchV2;
      // D2.5a3 migration: legacy schema-v2 dimensions without a role become driving.
      // An explicitly persisted reference role is retained and is never reclassified here.
      const dimensions = Object.fromEntries(Object.entries(sketch.dimensions).filter(([, dimension]) => {
        if (!Number.isFinite(dimension.value) || dimension.value < 0) return false;
        if (dimension.kind === 'CIRCULAR_SIZE') {
          const reference = dimension.references.length === 1 ? dimension.references[0] : undefined, entity = reference?.kind === 'entity' ? (sketch.entities as unknown as Record<string, DrawingEntity>)[reference.entityId] : null;
          return Boolean(entity && (entity.type === 'circle' && dimension.mode === 'diameter' || entity.type === 'arc' && dimension.mode === 'radius')
            && dimension.placement.kind === 'radial' && Number.isFinite(dimension.placement.anchor.x) && Number.isFinite(dimension.placement.anchor.y));
        }
        return dimension.references.every((reference) => reference.kind === 'datum' ? reference.datum === 'ORIGIN' : reference.kind === 'sketchPoint' ? Boolean(sketch.points[reference.pointId]) : reference.kind === 'entity' || reference.kind === 'point'
          ? Boolean(sketch.entities[reference.entityId]) : false);
      }).map(([dimensionId, dimension]) => [
          dimensionId,
          { ...dimension, role: (dimension.role === 'reference' ? 'reference' : 'driving') as DrawingDimensionRole },
        ]));
      const acceptedAxisLines = new Set<string>(), acceptedPairs = new Set<string>();
      const geometricConstraints = Object.fromEntries(Object.entries(sketch.geometricConstraints).filter(([, constraint]) => {
        if (constraint.kind === 'MIDPOINT') {
          if (constraint.references.length !== 2 || constraint.references[0].kind !== 'sketchPoint' || constraint.references[1].kind !== 'entity') return false;
          const pointId = constraint.references[0].pointId, line = sketch.entities[constraint.references[1].entityId];
          const a = line?.type === 'line' && sketch.points[line.startPointId], b = line?.type === 'line' && sketch.points[line.endPointId];
          if (!sketch.points[pointId] || line?.type !== 'line' || !a || !b || pointId === line.startPointId || pointId === line.endPointId || Math.hypot(b.x - a.x, b.y - a.y) <= DRAWING_MODEL_SPACE_TOLERANCE) return false;
          const key = `MIDPOINT:${pointId}:${line.id}`;
          if (acceptedPairs.has(key)) return false;
          acceptedPairs.add(key); return true;
        }
        if (constraint.kind === 'COINCIDENT') {
          const variant = constraint.variant ?? 'point-point';
          if (!['point-point', 'point-linear-support', 'point-curve'].includes(variant)) return false;
          if (constraint.references.length !== 2 || constraint.references[0].kind !== 'sketchPoint' || !sketch.points[constraint.references[0].pointId]) return false;
          const second = constraint.references[1];
          if (variant === 'point-linear-support') {
            if (second.kind !== 'entity' || sketch.entities[second.entityId]?.type !== 'line') return false;
            const edge = sketch.entities[second.entityId] as DrawingLineEntity, a = sketch.points[edge.startPointId], b = sketch.points[edge.endPointId];
            if (!a || !b || Math.hypot(b.x - a.x, b.y - a.y) <= DRAWING_MODEL_SPACE_TOLERANCE) return false;
          } else if (variant === 'point-curve') {
            if (second.kind !== 'entity' || !['circle', 'arc'].includes((sketch.entities as unknown as Record<string, DrawingEntity>)[second.entityId]?.type ?? '')) return false;
          } else if (second.kind !== 'sketchPoint' || !sketch.points[second.pointId] || constraint.references[0].pointId === second.pointId) return false;
          const key = variant === 'point-linear-support'
            ? `COINCIDENT:${constraint.references[0].pointId}:support:${(second as DrawingEntityReference).entityId}`
            : variant === 'point-curve'
              ? `COINCIDENT:${constraint.references[0].pointId}:curve:${(second as DrawingEntityReference).entityId}`
            : `COINCIDENT:${[constraint.references[0].pointId, (second as { pointId: string }).pointId].sort().join(':')}`;
          if (acceptedPairs.has(key)) return false;
          acceptedPairs.add(key); return true;
        }
        if (!(constraint.kind === 'PARALLEL' || constraint.kind === 'PERPENDICULAR' || constraint.kind === 'HORIZONTAL' || constraint.kind === 'VERTICAL')
          || constraint.references.length !== (constraint.kind === 'PARALLEL' || constraint.kind === 'PERPENDICULAR' ? 2 : 1)
          || constraint.references.some(({ entityId }) => !sketch.entities[entityId])) return false;
        if (constraint.kind === 'PARALLEL' || constraint.kind === 'PERPENDICULAR') {
          const ids = constraint.references.map(({ entityId }) => entityId).sort();
          if (ids[0] === ids[1]) return false;
          const key = `${constraint.kind}:${ids[0]}:${ids[1]}`;
          if (acceptedPairs.has(key)) return false;
          acceptedPairs.add(key);
          return true;
        }
        const lineId = constraint.references[0].entityId;
        // A restored Line cannot safely carry duplicate or opposing axis intent.
        if (acceptedAxisLines.has(lineId)) return false;
        acceptedAxisLines.add(lineId);
        return true;
      }).map(([constraintId, constraint]) => constraint.kind === 'PERPENDICULAR'
        ? [constraintId, { ...constraint, references: [...constraint.references].sort((a, b) => a.entityId.localeCompare(b.entityId)) }]
        : constraint.kind === 'COINCIDENT' && constraint.variant !== 'point-linear-support' && constraint.variant !== 'point-curve'
          ? [constraintId, { ...constraint, variant: 'point-point', references: [...constraint.references].sort((a, b) =>
            (a as { pointId: string }).pointId.localeCompare((b as { pointId: string }).pointId)) }]
        : [constraintId, constraint]));
      return [id, { ...sketch, entityOrder: sketch.entityOrder.filter((entityId) => Boolean(entities[entityId])), dimensions, dimensionOrder: sketch.dimensionOrder.filter((dimensionId) => Boolean(dimensions[dimensionId])), geometricConstraints,
        geometricConstraintOrder: sketch.geometricConstraintOrder.filter((constraintId) => Boolean(geometricConstraints[constraintId])) }];
    })),
  };
  return { ...document, schemaVersion: 2, sketches: Object.fromEntries(Object.entries(document.sketches).map(([id, sketch]) => {
    const points: Record<string, DrawingSketchPoint> = {};
    const entities = Object.fromEntries(Object.entries(sketch.entities).map(([entityId, entity]) => {
      const startPointId = `legacy:${entity.id}:start`, endPointId = `legacy:${entity.id}:end`;
      points[startPointId] = { id: startPointId, ...entity.start };
      points[endPointId] = { id: endPointId, ...entity.end };
      return [entityId, { id: entity.id, type: 'line', startPointId, endPointId } satisfies DrawingLineEntity];
    }));
    return [id, { ...sketch, points, entities, dimensions: {}, dimensionOrder: [], geometricConstraints: {}, geometricConstraintOrder: [] }];
  })) };
};

export const createDrawingDocumentV2 = (): DrawingDocumentV2 => migrateDrawingDocument(createDrawingDocumentV1());
/** Shared model-space tolerance for Drawing geometric truth and degeneracy checks. */
export const DRAWING_MODEL_SPACE_TOLERANCE = 1e-9;
