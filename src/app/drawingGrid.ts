export const DRAWING_ORIGIN = Object.freeze({ x: 0, y: 0 });

export type DrawingGridSpacing = 1 | 10 | 100;
export type DrawingGridHierarchy = { primarySpacing: DrawingGridSpacing; majorSpacing: 10 | 100 | null };

/** Selects one of the three supported model-space grid intervals. */
export const getDrawingGridSpacing = (visibleWidthMm: number): DrawingGridSpacing => {
  if (visibleWidthMm <= 240) return 1;
  if (visibleWidthMm >= 1800) return 100;
  return 10;
};

/** Defines the decimal visual hierarchy for each supported primary grid. */
export const getDrawingGridHierarchy = (primarySpacing: DrawingGridSpacing): DrawingGridHierarchy => ({
  primarySpacing,
  majorSpacing: primarySpacing === 100 ? null : primarySpacing * 10 as 10 | 100,
});


/** Chooses a readable coordinate interval without changing the primary grid mode. */
export const getAxisLabelInterval = (
  gridSpacing: DrawingGridSpacing,
  pixelsPerMm: number,
  minimumPixelSpacing = 56,
): number => {
  const preferredMultipliers = [1, 2, 5, 10, 20, 50, 100];
  return gridSpacing * (preferredMultipliers.find((multiple) => gridSpacing * multiple * pixelsPerMm >= minimumPixelSpacing) ?? 100);
};

/** Selects which model-coordinate values are visible; it does not position them. */
export const getVisibleAxisValues = (
  minimum: number,
  maximum: number,
  interval: number,
): number[] => {
  if (!(maximum > minimum) || !(interval > 0)) return [];
  const first = Math.ceil(minimum / interval) * interval;
  const values: number[] = [];
  for (let value = first; value <= maximum + interval * 1e-9; value += interval) {
    const normalizedValue = Math.abs(value) < interval * 1e-9 ? 0 : value;
    values.push(normalizedValue);
  }
  return values;
};

type ViewBox = { x: number; y: number; width: number; height: number };
type Anchor = { x: number; y: number };
const maxViewWidth = 8000;
const maxViewHeight = 6000;

const resizeAtPoint = <T extends ViewBox>(
  viewBox: T, { x, y }: Anchor, width: number, height: number,
): T => ({
  ...viewBox,
  x: x - width * ((x - viewBox.x) / viewBox.width),
  y: y - height * ((y - viewBox.y) / viewBox.height),
  width,
  height,
});

export const zoomViewBoxAtPoint = <T extends ViewBox>(
  viewBox: T,
  factor: number,
  anchor: Anchor,
): T => {
  const width = Math.min(maxViewWidth, Math.max(4, viewBox.width / factor));
  const height = Math.min(maxViewHeight, Math.max(3, viewBox.height / factor));
  return resizeAtPoint(viewBox, anchor, width, height);
};

/** BOX can Fit content beyond the wheel limits and retain its viewport aspect ratio. */
export const zoomViewBoxAtPointPreservingAspect = <T extends ViewBox>(
  viewBox: T, factor: number, anchor: Anchor, minimumWidth: number,
): T => {
  const zoomOutLimit = Math.min(1, Math.max(viewBox.width / maxViewWidth, viewBox.height / maxViewHeight));
  const zoomInLimit = Math.max(1, viewBox.width / minimumWidth);
  const zoom = Math.min(zoomInLimit, Math.max(zoomOutLimit, factor));
  return zoom === 1 ? viewBox : resizeAtPoint(viewBox, anchor, viewBox.width / zoom, viewBox.height / zoom);
};
