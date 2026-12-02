import { analyzeStraightSvgContours, applyAffineMatrixToPoint, getPanelFigureBounds, identityMatrix,
  multiplyAffineMatrices, readSvgDocument, type AffineMatrix, type Point, type RawImportedGeometry,
  type SvgDocumentModel, type SvgEdge } from './svgUtils';

export type SvgSketchGeometry = Pick<SvgDocumentModel, 'edges' | 'panels' | 'importDiagnostics'>;

const numberPattern = String.raw`[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?`;
const lengthPattern = new RegExp(`^(${numberPattern})([a-zA-Z%]*)$`);
const mmPerPx = 25.4 / 96;
const unitInMm: Readonly<Record<string, number>> = {
  mm: 1, cm: 10, Q: 0.25, in: 25.4, pt: 25.4 / 72, pc: 25.4 / 6, px: mmPerPx,
};
const numberSeparator = /^(?:\s+|\s*,\s*)$/;
const length = (input: string, context: string) => {
  const match = input.trim().match(lengthPattern);
  if (!match || !Number.isFinite(Number(match[1])) || (match[2] && !Object.hasOwn(unitInMm, match[2]))) {
    throw new Error(`${context} has an unsupported length. Use a number or an absolute SVG unit such as mm or px.`);
  }
  return { value: Number(match[1]), unit: match[2] };
};

function numberList(input: string, context: string) {
  const values: number[] = [];
  let end = 0;
  for (const match of input.matchAll(new RegExp(numberPattern, 'g'))) {
    const gap = input.slice(end, match.index);
    if ((values.length ? !numberSeparator.test(gap) : Boolean(gap.trim())) || !Number.isFinite(Number(match[0]))) {
      throw new Error(`${context} contains an invalid number list.`);
    }
    values.push(Number(match[0]));
    end = match.index + match[0].length;
  }
  if (input.slice(end).trim()) throw new Error(`${context} contains an invalid number list.`);
  return values;
}

const translate = (x: number, y: number): AffineMatrix => ({ ...identityMatrix, e: x, f: y });
const scale = (x: number, y: number): AffineMatrix => ({ ...identityMatrix, a: x, d: y });
const radians = (degrees: number) => degrees * Math.PI / 180;
const compose = multiplyAffineMatrices;

function checkedTransform(matrix: AffineMatrix, context: string) {
  const determinant = matrix.a * matrix.d - matrix.b * matrix.c;
  if (!Object.values(matrix).every(Number.isFinite) || !Number.isFinite(determinant) || determinant === 0) {
    throw new Error(`${context} has a transform that collapses or exceeds the supported coordinate range.`);
  }
  return matrix;
}

function transformMatrix(name: string, values: number[], context: string): AffineMatrix {
  const [a, b, c, d, e, f] = values;
  switch (name) {
    case 'matrix': if (values.length === 6) return { a, b, c, d, e, f }; break;
    case 'translate': if (values.length === 1 || values.length === 2) return translate(a, b ?? 0); break;
    case 'scale': if (values.length === 1 || values.length === 2) return scale(a, b ?? a); break;
    case 'rotate':
      if (values.length === 1 || values.length === 3) {
        const quarter = ((a % 360) + 360) % 360 / 90;
        const sin = a % 90 === 0 ? [0, 1, 0, -1][quarter] : Math.sin(radians(a));
        const cos = a % 90 === 0 ? [1, 0, -1, 0][quarter] : Math.cos(radians(a));
        const rotation = { a: cos, b: sin, c: -sin, d: cos, e: 0, f: 0 };
        return values.length === 1 ? rotation : compose(translate(b, c), compose(rotation, translate(-b, -c)));
      }
      break;
    case 'skewX': if (values.length === 1 && Math.abs(a % 180) !== 90) return { ...identityMatrix, c: Math.tan(radians(a)) }; break;
    case 'skewY': if (values.length === 1 && Math.abs(a % 180) !== 90) return { ...identityMatrix, b: Math.tan(radians(a)) }; break;
  }
  throw new Error(`${context} has an invalid or unsupported ${name} transform.`);
}

function readTransform(element: Element, context: string) {
  const input = element.getAttribute('transform') ?? '';
  let matrix = identityMatrix, end = 0;
  for (const match of input.matchAll(/([A-Za-z]+)\s*\(([^()]*)\)/g)) {
    const gap = input.slice(end, match.index);
    if (gap.trim() && (end === 0 || gap.trim() !== ',')) throw new Error(`${context} has an invalid transform list.`);
    matrix = compose(matrix, transformMatrix(match[1], numberList(match[2], context), context));
    end = match.index + match[0].length;
  }
  if (input.slice(end).trim()) throw new Error(`${context} has an invalid transform list.`);
  return matrix;
}

function readViewport(root: Element) {
  const read = (attribute: string) => {
    const input = root.getAttribute(attribute);
    return input === null ? null : length(input, `SVG ${attribute}`);
  };
  const width = read('width'), height = read('height');
  if ([width, height].some(dimension => dimension && !(dimension.value > 0))) {
    throw new Error('SVG width and height must be positive.');
  }
  const physical = Boolean(width?.unit || height?.unit);
  if (physical && [width, height].some(dimension => dimension && !dimension.unit)) {
    throw new Error('SVG width and height mix absolute units with unitless CAD values. Specify both dimensions in absolute units or both in millimetre-valued numbers.');
  }
  const mmPerViewportUnit = physical ? mmPerPx : 1;
  const toUserUnits = ({ value, unit }: ReturnType<typeof length>) => unit ? value * unitInMm[unit] / mmPerViewportUnit : value;
  const viewBox = root.getAttribute('viewBox');
  let mapping = identityMatrix;
  if (viewBox !== null) {
    const values = numberList(viewBox, 'SVG viewBox');
    const [x, y, w, h] = values;
    if (values.length !== 4 || !(w > 0 && h > 0)) throw new Error('SVG viewBox must contain four numbers with positive width and height.');
    const ratio = (root.getAttribute('preserveAspectRatio') ?? 'xMidYMid meet').trim().match(
      /^(none|x(Min|Mid|Max)Y(Min|Mid|Max))(?:\s+(meet|slice))?$/,
    );
    if (!ratio || (ratio[1] !== 'none' && ratio[4] === 'slice')) {
      throw new Error('Unsupported SVG viewBox alignment. Use preserveAspectRatio="none" or a meet alignment without cropping.');
    }
    if (width || height) {
      // One explicit dimension and the intrinsic viewBox ratio establish the viewport.
      const viewportWidth = width ? toUserUnits(width) : toUserUnits(height!) * (w / h);
      const viewportHeight = height ? toUserUnits(height) : toUserUnits(width!) * (h / w);
      const sx = viewportWidth / w, sy = viewportHeight / h;
      if (ratio[1] === 'none') {
        mapping = compose(scale(sx, sy), translate(-x, -y));
      } else {
        const s = Math.min(sx, sy);
        const alignment: Record<string, number> = { Min: 0, Mid: 0.5, Max: 1 };
        mapping = compose(translate((viewportWidth - w * s) * alignment[ratio[2]],
          (viewportHeight - h * s) * alignment[ratio[3]]), compose(scale(s, s), translate(-x, -y)));
      }
    }
  }
  const matrix = checkedTransform(compose(scale(mmPerViewportUnit, mmPerViewportUnit),
    compose(readTransform(root, 'SVG root'), mapping)), 'SVG root');
  return { matrix, toUserUnits };
}

type Subpath = { points: Point[]; closed: boolean };
const equalPoints = (a: Point, b: Point) => a.x === b.x && a.y === b.y;

function readPath(element: Element, context: string): Subpath[] {
  const input = element.getAttribute('d') ?? '';
  const tokens: string[] = [];
  const isCommand = (token: string) => /^[A-Za-z]$/.test(token);
  const invalid = () => new Error(`${context} contains malformed path data. Check command arguments and separators.`);
  let end = 0;
  for (const match of input.matchAll(new RegExp(`${numberPattern}|[A-Za-z]`, 'g'))) {
    const token = match[0], previous = tokens.at(-1), gap = input.slice(end, match.index);
    if (gap.trim() && (gap.trim() !== ',' || !previous || isCommand(previous) || isCommand(token))) throw invalid();
    tokens.push(token);
    end = match.index + token.length;
  }
  if (input.slice(end).trim()) throw invalid();
  const subpaths: Subpath[] = [];
  let index = 0, command = '', current: Point = { x: 0, y: 0 }, points: Point[] = [];
  const readNumber = () => {
    const value = Number(tokens[index++]);
    if (!Number.isFinite(value)) throw invalid();
    return value;
  };
  const flush = (closed: boolean) => {
    if (points.length > 1) subpaths.push({ points, closed });
    points = [];
  };
  while (index < tokens.length) {
    if (isCommand(tokens[index])) command = tokens[index++];
    if (!/^[MLHVZ]$/i.test(command)) {
      if (!command) throw invalid();
      throw new Error(`${context} uses unsupported path command "${command}". Use straight M, L, H, V and Z commands.`);
    }
    const kind = command.toUpperCase(), relative = command !== kind;
    if (kind === 'M') {
      flush(false);
      current = { x: readNumber() + (relative ? current.x : 0), y: readNumber() + (relative ? current.y : 0) };
      points = [current];
      command = relative ? 'l' : 'L';
    } else {
      if (!points.length) {
        if (index === 1) throw invalid();
        points = [current];
      }
      if (kind === 'Z') {
        current = points[0];
        flush(true);
        command = '';
      } else {
        current = {
          x: kind === 'V' ? current.x : readNumber() + (relative ? current.x : 0),
          y: kind === 'H' ? current.y : readNumber() + (relative ? current.y : 0),
        };
        points.push(current);
      }
    }
  }
  flush(false);
  return subpaths;
}

const geometryStyles = ['transform-box', 'transform-origin', 'translate', 'rotate', 'scale', 'display', 'visibility',
  'clip', 'clip-path', 'mask', 'mask-image', 'filter', 'offset-path', 'overflow', 'animation', 'transition', 'zoom'];
const paintProperty = /^(?:fill(?:-opacity|-rule)?|stroke(?:-[a-z-]+)?|opacity|color|paint-order|vector-effect|shape-rendering|color-interpolation|enable-background|isolation|pointer-events)$/;

function validatePresentation(element: Element, context: string) {
  for (const declaration of (element.getAttribute('style') ?? '').split(';')) {
    if (declaration.trim() && !paintProperty.test(declaration.split(':', 1)[0].trim())) {
      throw new Error(`${context} uses unsupported CSS. Apply geometry and transforms directly in SVG attributes.`);
    }
  }
  for (const attribute of geometryStyles) {
    const value = element.getAttribute(attribute)?.trim();
    if (attribute === 'display' && value === 'none') throw new Error(`${context} is hidden. Remove or show it before importing.`);
    if (value && value !== 'none' && !(attribute === 'display' && value === 'inline')
      && !(attribute === 'visibility' && value === 'visible')) {
      throw new Error(`${context} uses unsupported ${attribute}. Flatten the SVG to visible, unclipped straight geometry.`);
    }
  }
}

export function parseSvgSketchGeometry(svgText: string): SvgSketchGeometry {
  const document = readSvgDocument(svgText);
  if (document.doctype || Array.from(document.childNodes).some(node => node.nodeType === 7)) {
    throw new Error('SVG document types and processing instructions are unsupported. Export a standalone SVG with inline geometry.');
  }
  const root = document.documentElement;
  const { matrix, toUserUnits } = readViewport(root);
  validatePresentation(root, 'SVG root');
  const edges: SvgEdge[] = [];
  const geometry: RawImportedGeometry = { contours: [], looseEdges: [] };
  let index = 0;
  function readElement(element: Element, parent: AffineMatrix) {
    const name = element.localName, context = `<${name}> element ${++index}`;
    if (element.namespaceURI && element.namespaceURI !== 'http://www.w3.org/2000/svg') {
      throw new Error(`${context} is outside the SVG namespace.`);
    }
    if (['title', 'desc', 'metadata'].includes(name) || (name === 'defs' && !element.children.length)) return;
    validatePresentation(element, context);
    const transform = checkedTransform(compose(parent, readTransform(element, context)), context);
    if (name === 'g') {
      for (const child of element.children) readElement(child, transform);
      return;
    }
    if (element.children.length && Array.from(element.children).some(child => !['title', 'desc', 'metadata'].includes(child.localName))) {
      throw new Error(`${context} contains unsupported child elements. Flatten it to standalone straight geometry.`);
    }
    const coordinate = (attribute: string) => {
      const value = element.getAttribute(attribute);
      return value === null ? 0 : toUserUnits(length(value, `${context} ${attribute}`));
    };
    let subpaths: Subpath[];
    switch (name) {
      case 'line':
        subpaths = [{ points: [{ x: coordinate('x1'), y: coordinate('y1') }, { x: coordinate('x2'), y: coordinate('y2') }], closed: false }];
        break;
      case 'rect': {
        if (coordinate('rx') || coordinate('ry')) throw new Error(`${context} has rounded corners. Use a straight-corner rectangle.`);
        const x = coordinate('x'), y = coordinate('y'), w = coordinate('width'), h = coordinate('height');
        if (!(w > 0 && h > 0)) throw new Error(`${context} needs positive width and height.`);
        subpaths = [{ points: [{ x, y }, { x: x + w, y }, { x: x + w, y: y + h }, { x, y: y + h }], closed: true }];
        break;
      }
      case 'polygon':
      case 'polyline': {
        const values = numberList(element.getAttribute('points') ?? '', `${context} points`);
        if (values.length < (name === 'polygon' ? 6 : 4) || values.length % 2) throw new Error(`${context} needs complete coordinate pairs.`);
        const points: Point[] = [];
        for (let i = 0; i < values.length; i += 2) points.push({ x: values[i], y: values[i + 1] });
        subpaths = [{ points, closed: name === 'polygon' }];
        break;
      }
      case 'path': subpaths = readPath(element, context); break;
      default: throw new Error(`${context} is unsupported. Export lines, straight rectangles, polygons, polylines or M/L/H/V/Z paths.`);
    }
    for (const { points, closed } of subpaths) {
      const vertices: Point[] = [];
      for (const [i, point] of points.entries()) {
        const next = applyAffineMatrixToPoint(transform, point);
        if (!Number.isFinite(next.x) || !Number.isFinite(next.y)) throw new Error(`${context} exceeds the supported coordinate range.`);
        if (!vertices.length || !equalPoints(vertices[vertices.length - 1], next)) {
          vertices.push(next);
        } else if (!equalPoints(points[i - 1], point)) {
          throw new Error(`${context} has a segment that collapses at the transformed coordinate precision.`);
        }
      }
      if (closed && vertices.length > 1 && equalPoints(vertices[0], vertices[vertices.length - 1])) vertices.pop();
      const bounds = closed ? getPanelFigureBounds(vertices) : undefined;
      const pathEdges: SvgEdge[] = [];
      const count = closed && vertices.length > 1 ? vertices.length : vertices.length - 1;
      for (let i = 0; i < count; i++) {
        const edge = { id: `line-import-${edges.length + 1}`, source: context, start: vertices[i], end: vertices[(i + 1) % vertices.length] };
        if (!Number.isFinite(Math.hypot(edge.end.x - edge.start.x, edge.end.y - edge.start.y))) {
          throw new Error(`${context} exceeds the supported coordinate range.`);
        }
        edges.push(edge);
        pathEdges.push(edge);
      }
      if (closed && vertices.length >= 3) {
        geometry.contours.push({ source: context, contour: vertices, bounds, edgeIds: pathEdges.map(edge => edge.id) });
      } else {
        geometry.looseEdges.push(...pathEdges);
      }
    }
  }
  for (const element of root.children) readElement(element, matrix);
  if (!edges.length) throw new Error('No straight geometry was found in the SVG. Export at least one nonzero line segment.');
  return { edges, ...analyzeStraightSvgContours(geometry, edges) };
}
