import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const ts = require('typescript');
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

class TestElement {
  constructor(tagName, attributes = {}, parentElement = null) {
    this.tagName = tagName;
    this.attributes = Object.entries(attributes).map(([name, value]) => ({ name, value }));
    this.parentElement = parentElement;
    this.children = [];
  }
  get localName() { return this.tagName; }
  get nodeType() { return 1; }
  get childNodes() { return this.children; }
  get namespaceURI() { return this.getAttribute('xmlns'); }
  getAttribute(name) {
    return this.attributes.find((attribute) => attribute.name === name)?.value ?? null;
  }
  removeAttribute(name) {
    this.attributes = this.attributes.filter((attribute) => attribute.name !== name);
  }
  remove() {
    if (this.parentElement) this.parentElement.children = this.parentElement.children.filter((child) => child !== this);
  }
  get innerHTML() {
    return this.children.map((child) => child.outerHTML).join('');
  }
  get outerHTML() {
    const attrs = this.attributes.map(({ name, value }) => ` ${name}="${value}"`).join('');
    return `<${this.tagName}${attrs}>${this.innerHTML}</${this.tagName}>`;
  }
  querySelector(selector) {
    return this.querySelectorAll(selector)[0] ?? null;
  }
  querySelectorAll(selector) {
    const tags = selector.split(',').map((tag) => tag.trim().toLowerCase());
    const results = [];
    const visit = (element) => {
      element.children.forEach((child) => {
        if (tags.includes(child.tagName.toLowerCase())) results.push(child);
        visit(child);
      });
    };
    visit(this);
    return results;
  }
}

class TestDocument extends TestElement {
  get nodeType() { return 9; }
  get documentElement() { return this.children[0]; }}

const parseAttributes = (source) => Object.fromEntries(
  [...source.matchAll(/([:\w-]+)\s*=\s*"([^"]*)"/g)].map((match) => [match[1], match[2]]),
);

class TestDOMParser {
  parseFromString(svgText) {
    const document = new TestDocument('#document');
    const stack = [document];
    for (const match of svgText.matchAll(/<\/?[\w:.-]+[^>]*>/g)) {
      const token = match[0];
      if (token.startsWith('</')) {
        stack.pop();
        continue;
      }
      const [, tagName = '', attributeText = ''] = token.match(/^<([\w:.-]+)([^>]*)\/?\s*>$/) ?? [];
      if (!tagName || token.startsWith('<?') || token.startsWith('<!')) continue;
      const element = new TestElement(tagName, parseAttributes(attributeText), stack.at(-1));
      stack.at(-1).children.push(element);
      if (!token.endsWith('/>')) stack.push(element);
    }
    return document;
  }
}

class TestXMLSerializer {
  serializeToString(element) {
    return element.outerHTML;
  }
}

const contourModuleCache = new Map();
const loadSrcModule = (relativePath) => {
  const absolutePath = resolve(root, relativePath);
  if (contourModuleCache.has(absolutePath)) return contourModuleCache.get(absolutePath).exports;
  const source = readFileSync(absolutePath, 'utf8');
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const loadedModule = { exports: {} };
  contourModuleCache.set(absolutePath, loadedModule);
  const baseDir = dirname(absolutePath);
  const localRequire = (id) => {
    if (id.startsWith('./') || id.startsWith('../')) {
      const resolvedPath = resolve(baseDir, id.replace(/\.js$/, ''));
      if (resolvedPath.startsWith(resolve(root, 'src'))) {
        return loadSrcModule(`${resolvedPath.slice(resolve(root).length + 1)}.ts`);
      }
    }
    return require(id);
  };
  vm.runInNewContext(output, { require: localRequire, module: loadedModule, exports: loadedModule.exports, console, structuredClone, DOMParser: TestDOMParser, XMLSerializer: TestXMLSerializer }, { filename: `${relativePath}.cjs` });
  return loadedModule.exports;
};

const svgUtilsModule = { exports: loadSrcModule('src/svgUtils.ts') };

const { parseSvgDocument, applyAffineMatrixToPoint, formatImportDiagnosticMessage, multiplyAffineMatrices, parseMatrixTransform } = svgUtilsModule.exports;
const { classifyImportedPanelContours } = loadSrcModule('src/app/contourClassification.ts');
const { buildFinalGeometry } = loadSrcModule('src/app/finalGeometry.ts');
const { buildKerfCompensatedPreviewFromFinalContours } = loadSrcModule('src/app/manufacturingCompensation.ts');
const { exportFinalGeometrySvg, exportManufacturingGeometrySvg } = loadSrcModule('src/app/exportFinalGeometrySvg.ts');
const { createPanelManagerStateFromModel, validatePanelManagerState, buildPanelContainmentTree } = loadSrcModule('src/app/panelManagerModel.ts');
const { parseSvgSketchGeometry } = loadSrcModule('src/svgSketchGeometry.ts');
const { createEmptySketch } = loadSrcModule('src/app/drawingTypes.ts');
const { populateSvgSketch, summarizeSvgSketchImport } = loadSrcModule('src/app/svgSketchImport.ts');
const { drawingPanelModel } = loadSrcModule('src/app/drawingPanelSource.ts');
const round = (value) => Number(value.toFixed(6));
const points = (model) => model.edges.map((edge) => [round(edge.start.x), round(edge.start.y), round(edge.end.x), round(edge.end.y)]);

assert.deepEqual(JSON.parse(JSON.stringify(parseMatrixTransform('matrix(1 2 3 4 5 6)'))), { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6 }, 'space-separated matrix parses');
assert.deepEqual(JSON.parse(JSON.stringify(parseMatrixTransform('matrix(1,2,3,4,5,6)'))), { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6 }, 'comma-separated matrix parses');
assert.deepEqual(JSON.parse(JSON.stringify(applyAffineMatrixToPoint(multiplyAffineMatrices({ a: 1, b: 0, c: 0, d: 1, e: 5, f: 7 }, { a: 2, b: 0, c: 0, d: 2, e: 3, f: 4 }), { x: 1, y: 1 }))), { x: 10, y: 13 }, 'matrices compose and apply in SVG order');

const plain = parseSvgDocument('<svg viewBox="0 0 100 100"><rect x="10" y="20" width="30" height="40"/></svg>');
assert.equal(plain.edges.length, 4, 'plain rect creates four edges');
assert.equal(plain.panels.length, 1, 'plain rect creates one panel');
assert.deepEqual(JSON.parse(JSON.stringify(points(plain)[0])), [10, 20, 40, 20], 'plain rect first edge remains untransformed');

const lightburn = parseSvgDocument('<svg viewBox="0 0 100 100"><rect x="0" y="0" width="10" height="20" transform="matrix(1 0 0 1 5 7)"/></svg>');
assert.equal(lightburn.edges.length, 4, 'LightBurn matrix rect creates four selectable edges');
assert.equal(lightburn.panels.length, 1, 'LightBurn matrix rect creates one panel');
assert.deepEqual(JSON.parse(JSON.stringify(points(lightburn))), [[5, 7, 15, 7], [15, 7, 15, 27], [15, 27, 5, 27], [5, 27, 5, 7]], 'LightBurn rect corners are transformed');

const negativeViewBox = parseSvgDocument('<svg viewBox="-50 -40 100 80"><rect x="0" y="0" width="10" height="20" transform="matrix(1 0 0 1 -5 -7)"/></svg>');
assert.equal(negativeViewBox.viewBox, '-50 -40 100 80', 'negative viewBox is preserved');
assert.equal(negativeViewBox.edges.length, 4, 'negative viewBox transformed rect imports');
assert.equal(negativeViewBox.panels.length, 1, 'negative viewBox transformed rect creates one panel');

const grouped = parseSvgDocument('<svg viewBox="0 0 100 100"><g transform="matrix(1 0 0 1 10 20)"><rect x="0" y="0" width="10" height="20" transform="matrix(2 0 0 2 3 4)"/></g></svg>');
assert.equal(grouped.edges.length, 4, 'grouped matrix rect creates four edges');
assert.equal(grouped.panels.length, 1, 'grouped matrix rect creates one panel');
assert.deepEqual(JSON.parse(JSON.stringify(points(grouped)[0])), [13, 24, 33, 24], 'parent and child matrices compose');

const mixed = parseSvgDocument('<svg viewBox="0 0 100 100"><path d="M 0 0 L 5 0 L 5 5 Z"/><polygon points="10,10 20,10 20,20"/><polyline points="30,30 40,30 40,40"/><line x1="50" y1="50" x2="60" y2="50"/></svg>');
assert.equal(mixed.edges.length, 9, 'paths, polygons, polylines, and lines still parse');
assert.equal(mixed.panels.length, 2, 'only closed path and polygon become panels in mixed import');

const looseRectangleEdges = parseSvgDocument('<svg viewBox="0 0 100 100"><line x1="0" y1="0" x2="10" y2="0"/><line x1="10" y1="0" x2="10" y2="10"/><line x1="10" y1="10" x2="0" y2="10"/><line x1="0" y1="10" x2="0" y2="0"/></svg>');
assert.equal(looseRectangleEdges.edges.length, 4, 'loose rectangle edges still import as raw edges');
assert.equal(looseRectangleEdges.panels.length, 1, 'loose rectangle topology closed loop creates one panel');
assert.deepEqual(JSON.parse(JSON.stringify(looseRectangleEdges.panels[0].contour)), [{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 10 }, { x: 0, y: 10 }], 'loose rectangle panel contour preserves the ordered source vertices');
assert.deepEqual(looseRectangleEdges.panels[0].edgeIds, looseRectangleEdges.importDiagnostics.chains[0].sourceEdgeIds, 'loose rectangle panel uses topology source segment ids');

assert.equal(plain.importDiagnostics.openChainsFound, 0, 'closed rectangle has no open chains');
assert.match(formatImportDiagnosticMessage(plain), /Closed loops: 1\nOpen chains: 0/, 'closed rectangle message reports topology counts');

const closedNotch = parseSvgDocument('<svg viewBox="0 0 100 100"><polygon points="0,0 20,0 20,10 10,10 10,20 0,20"/></svg>');
assert.equal(closedNotch.panels.length, 1, 'closed notched polygon creates one panel');
assert.equal(closedNotch.importDiagnostics.openChainsFound, 0, 'closed notched polygon has no open chains');

assert.equal(plain.importDiagnostics.closedLoopsFound, 1, 'closed rectangle topology has one closed loop');
assert.equal(closedNotch.importDiagnostics.closedLoopsFound, 1, 'closed notched polygon topology has one closed loop');

const separatePanels = parseSvgDocument('<svg viewBox="0 0 100 100"><rect x="0" y="0" width="10" height="10"/><rect x="20" y="0" width="10" height="10"/></svg>');
assert.equal(separatePanels.importDiagnostics.closedLoopsFound, 2, 'separate panels produce one closed topology loop per panel');

const fiveHolePanel = parseSvgDocument('<svg viewBox="0 0 100 100"><rect x="0" y="0" width="90" height="90"/><rect x="5" y="5" width="5" height="5"/><rect x="15" y="5" width="5" height="5"/><rect x="25" y="5" width="5" height="5"/><rect x="35" y="5" width="5" height="5"/><rect x="45" y="5" width="5" height="5"/></svg>');
assert.equal(fiveHolePanel.panels.length, 1, 'one panel with five holes creates one SvgPanel');
assert.equal(fiveHolePanel.panels[0].innerContours.length, 5, 'one panel with five holes stores five inner contours');
assert.equal(fiveHolePanel.panels[0].innerEdgeIds.length, 5, 'hole edges are stored separately from outer edgeIds');


const getSvgPathDs = (svg) => [...svg.matchAll(/<path\b[^>]*\sd="([^"]*)"/g)].map((match) => match[1]);
const assertImportedHolesSurvivePipeline = (model, expectedPanels, expectedHoles, expectedDepth, label) => {
  assert.equal(model.panels.length, expectedPanels, `${label}: correct panel count`);
  assert.equal(model.panels.reduce((total, panel) => total + panel.innerContours.length, 0), expectedHoles, `${label}: correct hole count`);
  assert.equal(Math.max(...model.panels.map((panel) => panel.parentPanelId ? 2 : 0)), expectedDepth, `${label}: correct containment depth`);
  model.panels.forEach((panel) => {
    assert.equal(panel.innerEdgeIds.length, panel.innerContours.length, `${label}: ${panel.id} preserves hole edge id groups`);
  });

  const finalGeometry = buildFinalGeometry(model, [], []);
  const finalHoles = finalGeometry.contours.filter((contour) => contour.kind === 'INNER' && contour.id.startsWith('final-panel-hole:'));
  assert.equal(finalHoles.length, expectedHoles, `${label}: final geometry preserves imported holes`);
  assert.equal(buildKerfCompensatedPreviewFromFinalContours(finalGeometry.contours, 0).contours.filter((contour) => contour.kind === 'INNER').length, expectedHoles, `${label}: rendering/manufacturing preview keeps holes visible`);

  const exportedFinalPathDs = getSvgPathDs(exportFinalGeometrySvg(model, finalGeometry));
  const exportedManufacturingPathDs = getSvgPathDs(exportManufacturingGeometrySvg(model, buildKerfCompensatedPreviewFromFinalContours(finalGeometry.contours, 0)));
  assert.equal(exportedFinalPathDs.length, expectedPanels + expectedHoles, `${label}: final export contains outer and inner contours`);
  assert.equal(exportedManufacturingPathDs.length, expectedPanels + expectedHoles, `${label}: manufacturing export contains outer and inner contours`);
  finalHoles.forEach((hole) => {
    assert.ok(exportedFinalPathDs.includes(hole.pathD), `${label}: final export preserves hole ${hole.id}`);
    assert.ok(exportedManufacturingPathDs.includes(hole.pathD), `${label}: manufacturing export preserves hole ${hole.id}`);
  });
};


const fixturePath = (name) => resolve(root, 'tests', 'fixtures', name);
const parseFixture = (name) => parseSvgDocument(readFileSync(fixturePath(name), 'utf8'));
const totalInnerContours = (model) => model.panels.reduce((total, panel) => total + panel.innerContours.length, 0);
const assertAdvancedImportFixture = (name, expectedPanels, expectedHoles, expectedParents, label) => {
  const model = parseFixture(name);
  assert.equal(model.panels.length, expectedPanels, `${label}: stable panel count`);
  assert.equal(totalInnerContours(model), expectedHoles, `${label}: stable total hole count`);
  assert.deepEqual(Object.fromEntries(model.panels.map((panel) => [panel.id, panel.parentPanelId ?? null])), expectedParents, `${label}: correct parentPanelId relationships`);
  assert.equal(model.importDiagnostics.possibleRepairCandidates, 0, `${label}: no repair candidates reported`);
  assert.equal(model.importDiagnostics.unrepairedOpenContours, 0, `${label}: no unrepaired open contours reported`);
  assert.match(formatImportDiagnosticMessage(model), /No repair has been performed\./, `${label}: no repair performed message remains stable`);

  model.panels.forEach((panel) => {
    assert.ok(panel.outerContour.length >= 3, `${label}: ${panel.id} has a populated outerContour`);
    assert.deepEqual(panel.contour, panel.outerContour, `${label}: ${panel.id} contour alias remains outer-only`);
    assert.deepEqual(panel.edgeIds, panel.outerEdgeIds, `${label}: ${panel.id} edgeIds alias remains outer-only`);
    assert.equal(panel.innerContours.length, panel.innerEdgeIds.length, `${label}: ${panel.id} keeps one edge-id group per hole`);
    panel.innerContours.forEach((innerContour, index) => {
      assert.ok(innerContour.length >= 3, `${label}: ${panel.id} hole ${index + 1} has a populated inner contour`);
      assert.ok(panel.innerEdgeIds[index].length >= 3, `${label}: ${panel.id} hole ${index + 1} has populated inner edge ids`);
      panel.innerEdgeIds[index].forEach((edgeId) => {
        assert.equal(panel.edgeIds.includes(edgeId), false, `${label}: ${panel.id} hole edge ${edgeId} is not exposed through outer-only edgeIds alias`);
      });
    });
  });

  const finalGeometry = buildFinalGeometry(model, [], []);
  assert.equal(finalGeometry.contours.filter((contour) => contour.kind === 'OUTER').length, expectedPanels, `${label}: no holes appear as final outer panel contours`);
  assert.equal(finalGeometry.contours.filter((contour) => contour.kind === 'INNER').length, expectedHoles, `${label}: holes remain final inner contours`);
  return model;
};

const curvedNestedPanel = assertAdvancedImportFixture('16_curved_nested_panel.svg', 2, 1, { 'panel-1': null, 'panel-2': 'panel-1' }, 'fixture 16 curved nested panel');
assert.equal(curvedNestedPanel.panels[0].innerContours.length, 1, 'fixture 16: root panel owns the curved/circular hole');
assert.equal(curvedNestedPanel.panels[1].innerContours.length, 0, 'fixture 16: nested panel has no child holes');

const manyNestedLevels = assertAdvancedImportFixture('17_many_nested_levels.svg', 4, 3, { 'panel-1': null, 'panel-2': 'panel-1', 'panel-3': 'panel-2', 'panel-4': 'panel-3' }, 'fixture 17 many nested levels');
assert.deepEqual(JSON.parse(JSON.stringify(manyNestedLevels.panels.map((panel) => panel.innerContours.length))), [1, 1, 1, 0], 'fixture 17: each non-leaf panel owns exactly one immediate hole');

const manySiblingHoles = assertAdvancedImportFixture('18_many_sibling_holes.svg', 6, 10, { 'panel-1': null, 'panel-2': 'panel-1', 'panel-3': 'panel-1', 'panel-4': 'panel-1', 'panel-5': 'panel-1', 'panel-6': 'panel-1' }, 'fixture 18 many sibling holes');
assert.equal(manySiblingHoles.panels[0].innerContours.length, 10, 'fixture 18: root panel owns ten sibling holes');
assert.equal(manySiblingHoles.panels.filter((panel) => panel.parentPanelId === 'panel-1').length, 5, 'fixture 18: five nested child panels are imported');

const complexMixedLayout = assertAdvancedImportFixture('19_complex_mixed_layout.svg', 4, 4, { 'panel-1': null, 'panel-2': 'panel-1', 'panel-3': 'panel-2', 'panel-4': null }, 'fixture 19 complex mixed layout');
assert.deepEqual(JSON.parse(JSON.stringify(complexMixedLayout.panels.map((panel) => panel.innerContours.length))), [1, 1, 0, 2], 'fixture 19: stable per-panel hole distribution');

const threeRectangularHoles = parseSvgDocument('<svg viewBox="0 0 120 80"><rect x="0" y="0" width="100" height="60"/><rect x="10" y="10" width="10" height="10"/><rect x="30" y="10" width="10" height="10"/><rect x="50" y="10" width="10" height="10"/></svg>');
assertImportedHolesSurvivePipeline(threeRectangularHoles, 1, 3, 0, 'one rectangular panel with three rectangular holes');

const circularHoles = parseSvgDocument('<svg viewBox="0 0 120 80"><rect x="0" y="0" width="100" height="60"/><path d="M 25 20 L 23.5355 23.5355 L 20 25 L 16.4645 23.5355 L 15 20 L 16.4645 16.4645 L 20 15 L 23.5355 16.4645 Z"/><path d="M 51 20 L 49.2426 24.2426 L 45 26 L 40.7574 24.2426 L 39 20 L 40.7574 15.7574 L 45 14 L 49.2426 15.7574 Z"/></svg>');
assertImportedHolesSurvivePipeline(circularHoles, 1, 2, 0, 'one panel with circular holes');

const panelSeparatedByHole = parseSvgDocument('<svg viewBox="0 0 120 120"><rect x="0" y="0" width="100" height="100"/><rect x="10" y="10" width="80" height="80"/><rect x="30" y="30" width="30" height="30"/></svg>');
assertImportedHolesSurvivePipeline(panelSeparatedByHole, 2, 1, 2, 'one panel containing another panel separated by a hole');

const fiveDeepNested = parseSvgDocument('<svg viewBox="0 0 100 100"><rect x="0" y="0" width="90" height="90"/><rect x="10" y="10" width="70" height="70"/><rect x="20" y="20" width="50" height="50"/><rect x="30" y="30" width="30" height="30"/><rect x="40" y="40" width="10" height="10"/></svg>');
assert.equal(fiveDeepNested.panels.length, 3, 'five-deep nesting creates three real panels');
assert.equal(fiveDeepNested.panels[1].parentPanelId, 'panel-1', 'depth-two panel parentPanelId points to root panel');
assert.equal(fiveDeepNested.panels[2].parentPanelId, 'panel-2', 'depth-four panel parentPanelId points to depth-two panel');
assert.equal(fiveDeepNested.panels[0].innerContours.length, 1, 'root panel owns its immediate hole');
assert.equal(fiveDeepNested.panels[1].innerContours.length, 1, 'nested panel owns its immediate hole');

const disjointWithNested = parseSvgDocument('<svg viewBox="0 0 200 100"><rect x="0" y="0" width="50" height="50"/><rect x="10" y="10" width="10" height="10"/><rect x="100" y="0" width="50" height="50"/></svg>');
assert.equal(disjointWithNested.panels.length, 2, 'disjoint panels remain separate root panels while holes are not panels');
assert.equal(disjointWithNested.panels[0].innerContours.length, 1, 'only the containing disjoint panel owns the hole');

const touchingLoops = parseSvgDocument('<svg viewBox="0 0 100 100"><rect x="0" y="0" width="10" height="10"/><rect x="10" y="0" width="10" height="10"/></svg>');
assert.equal(touchingLoops.importDiagnostics.touchingLoopsFound, 1, 'touching loops produce a containment diagnostic');
assert.equal(touchingLoops.panels.length, 2, 'touching loops are not nested');

const overlappingLoops = parseSvgDocument('<svg viewBox="0 0 100 100"><rect x="0" y="0" width="20" height="20"/><rect x="10" y="10" width="20" height="20"/></svg>');
assert.equal(overlappingLoops.importDiagnostics.overlappingLoopsFound, 1, 'overlapping loops produce a containment diagnostic');
assert.equal(overlappingLoops.panels.length, 2, 'overlapping loops are not nested');

const isolatedLine = parseSvgDocument('<svg viewBox="0 0 100 100"><line x1="0" y1="0" x2="10" y2="0"/></svg>');
assert.equal(isolatedLine.importDiagnostics.isolatedSegmentsFound, 1, 'one loose line is one isolated topology segment');

assert.equal(looseRectangleEdges.importDiagnostics.looseEdgesFound, 4, 'loose rectangle diagnostics count loose edges');
assert.equal(looseRectangleEdges.importDiagnostics.chains.length, 1, 'loose rectangle diagnostics produce one chain');
assert.equal(looseRectangleEdges.importDiagnostics.chains[0].status, 'ClosedLoop', 'loose rectangle is one closed topology chain only');
assert.match(formatImportDiagnosticMessage(looseRectangleEdges), /Panels detected: 1\nCreated from topology closed loops: 1\nOpen chains: 0/, 'loose closed candidate reports topology-created panel');


const looseSteppedLoop = parseSvgDocument('<svg viewBox="0 0 100 100"><line x1="0" y1="0" x2="30" y2="0"/><line x1="30" y1="0" x2="30" y2="10"/><line x1="30" y1="10" x2="20" y2="10"/><line x1="20" y1="10" x2="20" y2="20"/><line x1="20" y1="20" x2="30" y2="20"/><line x1="30" y1="20" x2="30" y2="30"/><line x1="30" y1="30" x2="0" y2="30"/><line x1="0" y1="30" x2="0" y2="0"/></svg>');
assert.equal(looseSteppedLoop.importDiagnostics.closedLoopsFound, 1, 'loose stepped loop is one topology closed loop');
assert.equal(looseSteppedLoop.panels.length, 1, 'loose stepped topology closed loop creates one panel');
assert.deepEqual(JSON.parse(JSON.stringify(looseSteppedLoop.panels[0].contour)), [{ x: 0, y: 0 }, { x: 30, y: 0 }, { x: 30, y: 10 }, { x: 20, y: 10 }, { x: 20, y: 20 }, { x: 30, y: 20 }, { x: 30, y: 30 }, { x: 0, y: 30 }], 'topology panel contour preserves every step vertex instead of using bounds');
assert.equal(looseSteppedLoop.panels[0].contour.length > 4, true, 'loose stepped topology panel has more than four contour points');
assert.deepEqual(JSON.parse(JSON.stringify(looseSteppedLoop.panels[0].bounds)), { minX: 0, maxX: 30, minY: 0, maxY: 30 }, 'loose stepped topology bounds are computed metadata');

const multipleLooseLoops = parseSvgDocument('<svg viewBox="0 0 100 100"><line x1="0" y1="0" x2="10" y2="0"/><line x1="10" y1="0" x2="10" y2="10"/><line x1="10" y1="10" x2="0" y2="10"/><line x1="0" y1="10" x2="0" y2="0"/><line x1="20" y1="0" x2="30" y2="0"/><line x1="30" y1="0" x2="30" y2="10"/><line x1="30" y1="10" x2="20" y2="10"/><line x1="20" y1="10" x2="20" y2="0"/></svg>');
assert.equal(multipleLooseLoops.importDiagnostics.closedLoopsFound, 2, 'multiple loose loops produce two topology closed loops');
assert.equal(multipleLooseLoops.panels.length, 2, 'multiple loose topology loops create one panel per closed loop');

const rawPolygonOnce = parseSvgDocument('<svg viewBox="0 0 100 100"><polygon points="0,0 10,0 10,10 0,10"/></svg>');
assert.equal(rawPolygonOnce.panels.length, 1, 'raw closed polygon creates one panel only');
assert.equal(rawPolygonOnce.importDiagnostics.topologyPanelsCreated, 0, 'raw closed polygon is not duplicated by topology panel creation');

const selfIntersectingLooseLoop = parseSvgDocument('<svg viewBox="0 0 100 100"><line x1="0" y1="0" x2="10" y2="10"/><line x1="10" y1="10" x2="0" y2="10"/><line x1="0" y1="10" x2="10" y2="0"/><line x1="10" y1="0" x2="0" y2="0"/></svg>');
assert.equal(selfIntersectingLooseLoop.importDiagnostics.selfIntersectionsFound, 1, 'self-intersecting loose loop reports one self-intersecting chain');
assert.equal(selfIntersectingLooseLoop.panels.length, 0, 'self-intersecting loose loop does not create a panel');

const smallGap = parseSvgDocument('<svg viewBox="0 0 100 100"><polyline points="0,0 10,0 10,10 0,10 0,0.03"/></svg>');
assert.equal(smallGap.panels.length, 0, 'small-gap open contour creates no panel without endpoint snapping or repair');
assert.equal(smallGap.importDiagnostics.chains[0].status, 'ClosedLoop', 'small-gap contour is classified closed by endpoint tolerance without modifying geometry');
assert.equal(round(smallGap.importDiagnostics.chains[0].gapDistance), 0, 'small gap endpoints share one topology node');
assert.match(formatImportDiagnosticMessage(smallGap), /Repairable chains: 0/, 'small-gap message does not report repair candidates');

const largeGap = parseSvgDocument('<svg viewBox="0 0 100 100"><polyline points="0,0 10,0 10,10 0,10 0,2"/></svg>');
assert.equal(largeGap.panels.length, 0, 'large-gap open contour creates no panel');
assert.equal(largeGap.importDiagnostics.chains[0].status, 'OpenChain', 'large-gap open contour is an open topology chain');

const ambiguous = parseSvgDocument('<svg viewBox="0 0 100 100"><line x1="0" y1="0" x2="10" y2="0"/><line x1="10" y1="0" x2="20" y2="0"/><line x1="10" y1="0" x2="10" y2="10"/></svg>');
assert.equal(ambiguous.panels.length, 0, 'ambiguous loose edges create no panel');
assert.equal(ambiguous.importDiagnostics.chains[0].status, 'Branching', 'branching loose edge graph is classified branching');


console.log('svg parser rect matrix tests passed');


const singleRectangleContours = classifyImportedPanelContours(plain);
assert.equal(singleRectangleContours.length, 1, 'single rectangle has one classified contour');
assert.equal(singleRectangleContours[0].kind, 'OUTER', 'single rectangle is classified OUTER');
assert.equal(singleRectangleContours[0].depth, 0, 'single rectangle has depth 0');

const pmNestedPanels = parseSvgDocument('<svg viewBox="0 0 120 120"><rect x="0" y="0" width="100" height="100"/><rect x="10" y="10" width="80" height="80"/><rect x="30" y="30" width="30" height="30"/></svg>');
const pmState = createPanelManagerStateFromModel(pmNestedPanels);
assert.equal(Object.values(pmState.panels).every((panel) => panel.thicknessMm === 0), true, 'PM import default thickness starts at 0 for every real panel');
assert.equal(validatePanelManagerState(pmState), 'Set thickness for all panels before applying Panel Manager.', 'PM validation blocks zero thickness panels');
const validPmState = { ...pmState, panels: Object.fromEntries(Object.values(pmState.panels).map((panel) => [panel.panelId, { ...panel, thicknessMm: 3 }])) };
assert.equal(validatePanelManagerState(validPmState), null, 'PM validation passes when every real panel has thickness > 0');
const pmTree = buildPanelContainmentTree(pmNestedPanels);
assert.equal(pmTree.length, 1, 'PM tree has one root panel for nested island fixture');
assert.equal(pmTree[0].holes.length, 1, 'PM tree lists the owning panel hole');
assert.equal(pmTree[0].holes[0].childPanels.length, 1, 'PM tree nests real child panel under the owning hole');
assert.equal(pmTree[0].holes[0].childPanels[0].holes.length, 0, 'PM tree does not turn holes into panel thickness nodes');

const nestedRectangles = parseSvgDocument('<svg viewBox="0 0 100 100"><rect x="0" y="0" width="90" height="90"/><rect x="10" y="10" width="20" height="20"/></svg>');
const nestedClassifications = classifyImportedPanelContours(nestedRectangles);
assert.equal(nestedRectangles.panels.length, 1, 'rectangle inside rectangle creates one real panel');
assert.equal(nestedRectangles.panels[0].innerContours.length, 1, 'rectangle inside rectangle becomes one inner contour');
assert.deepEqual(nestedRectangles.panels[0].edgeIds, nestedRectangles.panels[0].outerEdgeIds, 'panel edgeIds aliases outer edges only');
assert.equal(nestedClassifications.find((contour) => contour.panelId === 'panel-1')?.kind, 'OUTER', 'outer rectangle remains OUTER');

const threeDeepRectangles = parseSvgDocument('<svg viewBox="0 0 100 100"><rect x="0" y="0" width="90" height="90"/><rect x="10" y="10" width="60" height="60"/><rect x="20" y="20" width="20" height="20"/></svg>');
const threeDeepClassifications = classifyImportedPanelContours(threeDeepRectangles);
assert.equal(threeDeepRectangles.panels.length, 2, 'three nested rectangles create two real panels and one hole');
assert.equal(threeDeepRectangles.panels[0].innerContours.length, 1, 'outer panel owns first hole contour');
assert.equal(threeDeepRectangles.panels[1].parentPanelId, 'panel-1', 'nested island panel records nearest containing parent panel');
assert.equal(threeDeepClassifications.find((contour) => contour.panelId === 'panel-2')?.kind, 'INNER', 'nested island panel remains classified by legacy contour classification');

const lightburnNested = parseSvgDocument('<svg viewBox="0 0 100 100"><rect x="0" y="0" width="80" height="80"/><rect x="0" y="0" width="10" height="10" transform="matrix(1 0 0 1 20 20)"/></svg>');
assert.equal(lightburnNested.panels.length, 1, 'LightBurn-style transformed rect inside larger panel creates one real panel');
assert.equal(lightburnNested.panels[0].innerContours.length, 1, 'LightBurn-style transformed rect becomes one inner contour');

function importSketch(svgText) {
  const geometry = parseSvgSketchGeometry(svgText);
  const sketch = populateSvgSketch(createEmptySketch('import', 'Sketch 1'), geometry);
  const model = drawingPanelModel(sketch, { id: 'import', definitionRevision: 'initial' });
  const summary = summarizeSvgSketchImport(geometry, model, 'import');
  return { geometry, sketch, model, summary };
}

// Compare exact geometric membership instead of depending on either parser's IDs
// or the start vertex and winding chosen when walking a closed contour.
function panelSignatures(model) {
  const edges = new Map(Array.from(model.edges, edge => [edge.id,
    JSON.stringify([edge.start, edge.end].map(({ x, y }) => [round(x), round(y)]).sort())]));
  const signature = (ids) => Array.from(ids, id => edges.get(id)).sort().join('|');
  const byId = new Map(Array.from(model.panels, panel => [panel.id, signature(panel.outerEdgeIds)]));
  return Array.from(model.panels, panel => JSON.stringify({
    outer: byId.get(panel.id), holes: Array.from(panel.innerEdgeIds, signature).sort(),
    parent: byId.get(panel.parentPanelId) ?? null, bounds: panel.bounds,
  })).sort();
}

for (const name of [
  '01_single_panel.svg', '02_panel_one_hole.svg', '03_panel_two_holes.svg', '04_panel_inside_hole.svg',
  '05_panel_hole_panel_hole_panel.svg', '06_two_independent_panels.svg', '08_multiple_holes.svg',
  '09_touching_loops.svg', '10_overlapping_loops.svg', '17_many_nested_levels.svg', '18_many_sibling_holes.svg',
]) {
  const imported = importSketch(readFileSync(fixturePath(name), 'utf8'));
  assert.deepEqual(panelSignatures(imported.model), panelSignatures(parseFixture(name)), name);
  assert.equal(imported.summary.issues.length, 0, name);
}
for (const legacy of [looseRectangleEdges, looseSteppedLoop, closedNotch, lightburn, grouped]) {
  assert.deepEqual(panelSignatures(importSketch(legacy.content).model), panelSignatures(legacy));
}

const openContour = (gap) => `<path d="M0 0 H10 V10 H0 V${gap}"/>`;
for (const [gap, expectedRepairs, expectedPanels] of [[0, 0, 1], [.05, 1, 1], [.1, 1, 1], [.100001, 0, 0]]) {
  const { model, sketch, summary } = importSketch(`<svg>${openContour(gap)}</svg>`);
  const first = sketch.entities['line-import-1'], last = sketch.entities['line-import-4'];
  assert.equal(model.panels.length, expectedPanels);
  assert.equal(summary.repairs.length, expectedRepairs);
  assert.equal(first.startPointId === last.endPointId, expectedPanels === 1);
  assert.equal(sketch.points[first.startPointId].y, expectedRepairs ? gap / 2 : 0);
  assert.equal(sketch.points[last.endPointId].y, expectedRepairs ? gap / 2 : gap);
  assert.equal(sketch.entityOrder.length, 4, 'repair never adds a Line');
  if (expectedRepairs) {
    assert.equal(summary.repairs[0].gapMm, gap);
    assert.equal(summary.repairs[0].memberIds.length, 4);
  }
  if (!expectedPanels) assert.equal(summary.issues[0].gapMm, gap);
}

const converted = importSketch(`<svg width="2cm" height="2cm" viewBox="0 0 10 10"><g transform="scale(.5)">${openContour(.1)}</g></svg>`);
assert.equal(converted.model.panels.length, 1);
assert.equal(round(converted.summary.repairs[0].gapMm), .1, 'repair comparison uses transformed millimetres');
const convertedAbove = importSketch(`<svg width="2cm" height="2cm" viewBox="0 0 10 10">${openContour(.1)}</svg>`);
assert.equal(convertedAbove.summary.repairs.length, 0);
assert.equal(round(convertedAbove.summary.issues[0].gapMm), .2);

const separated = importSketch(`<svg>
  <line x1=".04" x2="10"/><line x1="10" y1=".04" x2="10" y2="10"/>
  <line x1="9.96" y1="10" y2="10"/><line y1="9.96" y2=".04"/>
</svg>`);
assert.equal(separated.summary.repairs.length, 4, 'unique gaps can close a cycle of separately authored lines');
assert.equal(separated.model.panels.length, 1);
assert.equal(Object.keys(separated.sketch.points).length, 4);
const unrelated = importSketch('<svg><line x2="10"/><line x1="10.05" x2="20"/></svg>');
assert.equal(unrelated.summary.repairs.length, 0, 'nearby endpoints do not join without a complete contour');
assert.equal(Object.keys(unrelated.sketch.points).length, 4);

const ambiguousRepair = importSketch(`<svg>${openContour(.05)}<line x1="-.04" y1=".025" x2="-20"/></svg>`);
assert.equal(ambiguousRepair.model.panels.length, 0);
assert.equal(ambiguousRepair.summary.repairs.length, 0);
assert.match(ambiguousRepair.summary.message, /No unambiguous, safe endpoint repair \(0.05 mm gap\)/);
const crossingRepair = importSketch(`<svg>${openContour(.05)}<line x1="-10" y1=".03" x2="10" y2=".03"/></svg>`);
assert.equal(crossingRepair.summary.repairs.length, 0, 'repair cannot cross another component');
const shortEdge = importSketch('<svg><path d="M0 0 H10 V10 H0 V.055 H.01"/></svg>');
assert.equal(shortEdge.summary.repairs.length, 0, 'repair protects very short terminal edges');
const exactClosePanels = importSketch('<svg><rect width=".05" height="10"/><rect x=".075" width="10" height="10"/></svg>');
assert.equal(exactClosePanels.model.panels.length, 2);
assert.equal(exactClosePanels.summary.repairs.length, 0);
assert.equal(Object.keys(exactClosePanels.sketch.points).length, 8);
const touching = importSketch(readFileSync(fixturePath('09_touching_loops.svg'), 'utf8'));
assert.equal(Object.keys(touching.sketch.points).length, 8, 'touching independent panels keep separate native identities');

const mixedInvalid = importSketch(`<svg><rect x="50" width="20" height="20"/>${openContour(.5)}
  <path d="M20 0 L40 20 L20 20 L40 0 Z"/><line x1="50" x2="45"/></svg>`);
assert.equal(mixedInvalid.model.panels.length, 1, 'valid rectangle survives a touching line and invalid contours');
assert.equal(mixedInvalid.sketch.entityOrder.length, 13);
assert.deepEqual(Array.from(mixedInvalid.summary.issues, issue => issue.reason).sort(),
  ['Open contour', 'Open line', 'Self-intersecting contour']);
assert.equal(mixedInvalid.model.edges.length, 4, 'only valid panel geometry reaches BOX');
const invalidHoles = importSketch('<svg><rect width="30" height="30"/><rect x="5" y="5" width="10" height="10"/><rect x="10" y="10" width="10" height="10"/><rect x="50" width="10" height="10"/></svg>');
assert.equal(invalidHoles.model.panels.length, 1, 'a panel with intersecting holes is withheld');
assert.equal(invalidHoles.model.panels[0].bounds.minX, 50);
assert.equal(invalidHoles.summary.issues.length, 3);
const nearHole = importSketch('<svg><rect width="30" height="30"/><rect x=".05" y=".05" width="10" height="10"/></svg>');
assert.equal(nearHole.model.panels.length, 1);
assert.equal(nearHole.model.panels[0].innerContours.length, 1, 'a near but distinct hole keeps nesting');
const touchingHole = importSketch('<svg><rect width="30" height="30"/><rect y="5" width="10" height="10"/><rect x="40" width="10" height="10"/></svg>');
assert.equal(touchingHole.model.panels.length, 1, 'a touching hole cannot become an independent panel');
assert.equal(touchingHole.model.panels[0].bounds.minX, 40);

console.log('Native SVG import compatibility, topology, repairs and panel safety passed.');
