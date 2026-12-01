const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');

const url = process.env.WORKSPACE_BROWSER_URL || 'http://127.0.0.1:5173/';
const svg = (body, attributes = '') => `<svg xmlns="http://www.w3.org/2000/svg" ${attributes}>${body}</svg>`;
const mixed = svg(`
  <g transform="translate(60 30) rotate(90)">
    <path d="m 5,5 h10 v10 h-10 z m3 3 h4 v4 h-4 z"/>
    <rect width="20" height="20"/>
    <line x1="30" x2="35"/>
    <polyline points="40,0 45,0 45,5"/>
  </g>
  <polygon points="80,25 90,25 85,35"/>
  <line x1="100" y1="45" x2="105" y2="45"/>
  <line x1="105" y1="45" x2="105" y2="50"/>
  <line x1="105" y1="50" x2="100" y2="50"/>
  <line x1="100" y1="50" x2="100" y2="45"/>`, 'width="200mm" height="100mm" viewBox="10 20 100 50"');
const pairs = (y) => svg(`<rect x="-180" y="${y}" width="80" height="50"/><rect x="-55" y="${y}" width="80" height="50"/>`);

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const button = (name, root = page) => root.getByRole('button', { name, exact: true });
  const click = (name, root) => button(name, root).click();
  const box = () => click('Box / Construction');
  const drawing = () => click('2D Drawing');
  const finish = () => click('Finish Sketch');
  const undo = () => click('Undo (Ctrl+Z)'), redo = () => click('Redo (Ctrl+Y)');
  const overlay = page.getByLabel('Active Tool overlay', { exact: true });
  const history = page.getByLabel('Construction history', { exact: true });
  const sketch = n => button(`Sketch ${n}`, history);
  const sketchId = n => sketch(n).getAttribute('data-operation-id');
  const rows = () => history.locator('[data-operation-id]').evaluateAll(nodes => nodes.map(e => e.dataset.operationId));
  const activeSource = () => page.locator('.edge-overlays').getAttribute('data-source-id');
  const boxSvg = page.locator('svg.design-svg:not(.drawing-svg)');
  const drawingSvg = page.locator('svg.drawing-svg');
  const zoom = page.locator('.canvas-zoom-controls:visible');
  const tool = name => click(name, page.getByLabel('Tool sidebar', { exact: true }));
  const currentView = canvas => canvas.getAttribute('viewBox').then(value => value.split(/\s+/).map(Number));
  const setFile = content => page.getByLabel('Import SVG into BOX / Construction', { exact: true })
    .setInputFiles({ name: 'same.svg', mimeType: 'image/svg+xml', buffer: Buffer.from(content) });
  const summary = page.getByRole('dialog', { name: 'Panel Manager', exact: true });
  const paths = id => boxSvg.locator(`[data-source-id="${id}"].box-reference .final-panel-path`).evaluateAll(nodes => nodes.map(e => e.getAttribute('d')));
  const lines = () => drawingSvg.locator('[data-sketch-line-id]').evaluateAll(elements => elements.map(
    element => ['x1', 'y1', 'x2', 'y2'].map(key => +element.getAttribute(key))));
  const screenPoint = (canvas, x, y) => canvas.evaluate((el, [x, y]) => {
    const point = new DOMPoint(x, y).matrixTransform(el.getScreenCTM());
    return [point.x, point.y];
  }, [x, y]);
  async function approve(thickness) {
    await click('OK', summary);
    await click('Accept default thickness', overlay);
    if (thickness) await overlay.locator('input[id^=pm-panel-thickness-]').first().fill(thickness);
    await click('Apply', overlay);
    await click('OK', overlay);
  }
  async function edge(index) {
    const point = await boxSvg.locator('.edge-hitbox').nth(index).evaluate(element => {
      const midpoint = element.getPointAtLength(element.getTotalLength() / 2).matrixTransform(element.getScreenCTM());
      if (document.elementFromPoint(midpoint.x, midpoint.y) !== element) throw new Error('BOX edge is obscured.');
      return [midpoint.x, midpoint.y];
    });
    await page.mouse.click(...point);
  }
  async function editLength(x) {
    await click('Dimension');
    await page.mouse.click(...await screenPoint(drawingSvg, x, -80));
    await page.mouse.click(...await screenPoint(drawingSvg, x, -120));
    await page.locator('.drawing-dimension-value-hit').last().dblclick();
    const editor = page.getByRole('textbox', { name: 'Dimension value in millimetres' });
    await editor.fill('90');
    await editor.press('Enter');
  }
  async function reject(content, message) {
    const before = await rows();
    const camera = await currentView(boxSvg);
    await setFile(content);
    await page.waitForFunction(pattern => new RegExp(pattern, 'i').test(
      document.querySelector('.notice:not(.inline-notice)')?.textContent ?? ''), message);
    assert.deepEqual(await rows(), before);
    assert.deepEqual(await currentView(boxSvg), camera);
    assert.equal(await summary.count(), 0);
  }

  try {
    await page.goto(url);
    await setFile(mixed);
    await summary.waitFor();
    assert.match(await summary.innerText(), /Panel count: 4[\s\S]*Hole count: 1[\s\S]*Open chains: 1[\s\S]*Isolated: 1/);
    await click('OK', summary);
    await overlay.getByText('P1 in P2', { exact: true }).waitFor();
    const first = await sketchId(1);
    assert.ok(first);
    assert.equal(await button('Box / Construction').getAttribute('aria-pressed'), 'true');
    await undo();
    assert.deepEqual(await rows(), []);
    assert.equal(await button('Undo (Ctrl+Z)').isDisabled(), true);
    await redo();
    assert.equal(await sketchId(1), first);
    await sketch(1).dblclick();
    const imported = await lines();
    assert.equal(imported.length, 22);
    assert.ok(imported.some(points => points.join() === '100,20,100,60'), JSON.stringify(imported));
    assert.ok(imported.some(points => points.join() === '100,80,100,90'), 'a transformed open Line remains editable');
    assert.equal(await drawingSvg.locator('[data-sketch-point-id]').count(), 24, 'closed contours and polyline share endpoints');
    await finish();
    await click('New Sketch');
    await click('Line');
    await page.mouse.click(...await screenPoint(drawingSvg, -180, 90));
    await page.mouse.click(...await screenPoint(drawingSvg, -100, 90));
    await finish();
    await box();
    const second = await sketchId(2);
    await setFile(mixed);
    await summary.waitFor();
    await click('OK', summary);
    const third = await sketchId(3);
    assert.equal(new Set([first, second, third]).size, 3);
    assert.equal(await page.getByRole('combobox', { name: 'Panel source' }).inputValue(), third);
    await undo();
    assert.deepEqual(await rows(), [first, second]);
    await redo();
    assert.deepEqual(await rows(), [first, second, third]);
    await tool('Panel Manager');
    assert.equal(await page.getByRole('combobox', { name: 'Panel source' }).inputValue(), third);
    await page.keyboard.press('Escape');
    await reject(svg('<rect width="20" height="10"/><path d="M1 1 C2 3 4 5 6 7"/>'), 'unsupported path command');
    await reject(svg('<rect width="20" height="10"/><circle r="2"/>'), 'circle.*unsupported');
    await reject(svg('<rect width="20" height="10" rx="2"/>'), 'rounded');
    await reject(svg('<rect width="20" height="10"/><script>void 0</script>'), 'script.*unsupported');
    await reject(svg('<polygon points="0,0 20,0 20,20!"/>'), 'invalid number list');
    await reject(svg('<rect width="20%" height="10"/>'), 'unsupported length');
    await reject(svg('<rect width="20" height="10" transform="scale(0)"/>'), 'collapses');
    await reject(svg('<rect width="20" height="10"/><line x1="0" y1="0" x2="-2" y2="-2"/>'), 'cannot transfer safely');
    await setFile(svg('<path d="M0 0 L40 0 L40 40 L0 40 L0 .05"/>'));
    await page.waitForFunction(() => document.querySelector('.notice')?.textContent.includes('Open chains: 1'));
    assert.equal(await summary.count(), 0);
    assert.equal(await boxSvg.locator('.box-reference').last().locator(':scope > .box-reference-members line').count(), 4);
    assert.equal(await button('Export').isDisabled(), true);
    console.log('PASS mounted conversion, shared endpoints, holes and nesting, atomic rejection, gap preservation, editable/repeated imports and exact import Undo/Redo');

    await page.goto(url);
    await setFile(pairs(-80));
    await approve('4');
    const constructed = await sketchId(1);
    await tool('TB');
    await edge(0);
    await edge(4);
    await click('OK', overlay);
    const group = button('TB Group 1 (Sketch 1)', history);
    const groupId = await group.getAttribute('data-operation-id');
    const oldPaths = await paths(constructed);
    await click('Panel Manager (Sketch 1)', history);
    const panelIds = await overlay.locator('input[id^=pm-panel-thickness-]').evaluateAll(nodes => nodes.map(e => e.id));
    await page.keyboard.press('Escape');
    await setFile(pairs(55));
    await approve();
    const unaffected = await sketchId(2);
    assert.equal(await activeSource(), unaffected);
    const unaffectedPaths = await paths(unaffected);
    assert.deepEqual(await paths(constructed), oldPaths);
    await sketch(1).dblclick();
    await editLength(-140);
    await finish();
    await box();
    const warning = history.locator('.history-diagnostic-marker');
    assert.equal(await warning.count(), 1);
    assert.deepEqual(await paths(unaffected), unaffectedPaths);
    const blockedEntry = history.locator(`[data-operation-id="${groupId}"]`);
    await blockedEntry.click();
    assert.equal(await button('Export').isDisabled(), true);
    await page.keyboard.press('Escape');
    await sketch(1).dblclick();
    await editLength(-15);
    await finish();
    await box();
    assert.equal(await warning.count(), 0);
    assert.equal(await group.getAttribute('data-operation-id'), groupId);
    assert.deepEqual(await paths(unaffected), unaffectedPaths);
    assert.notDeepEqual(await paths(constructed), oldPaths);
    assert.equal(await activeSource(), constructed);

    const [download] = await Promise.all([page.waitForEvent('download'), click('Export')]);
    assert.match(download.suggestedFilename(), /applied/);
    assert.deepEqual([...fs.readFileSync(await download.path(), 'utf8').matchAll(/<path d="([^"]+)"/g)].map(m => m[1]), await paths(constructed));
    await click('Panel Manager (Sketch 1)', history);
    assert.deepEqual(await overlay.locator('input[id^=pm-panel-thickness-]').evaluateAll(nodes => nodes.map(e => e.id)), panelIds);
    assert.equal(await overlay.locator('input[id^=pm-panel-thickness-]').first().inputValue(), '4');
    console.log('PASS imported construction retains identity, thickness and output through compatible edits; invalid TB keeps diagnostics, blocks export and isolates the other source');

    for (const [width, height] of [[10, 10], [3000, 1000]]) {
      await page.goto(url);
      await setFile(svg(`<rect width="${width}" height="${height}"/>`));
      await click('OK', summary);
      await page.keyboard.press('Escape');
      const position = await rows(), camera = await currentView(boxSvg);
      const screen = (await screenPoint(boxSvg, camera[0] + camera[2] * 0.3, camera[1] + camera[3] * 0.4)).map(Math.round);
      const mapCursor = () => boxSvg.evaluate((el, [x, y]) => {
        const point = new DOMPoint(x, y).matrixTransform(el.getScreenCTM().inverse());
        return [point.x, point.y];
      }, screen);
      const anchor = await mapCursor();
      await page.mouse.move(...screen);
      await page.mouse.wheel(0, 360);
      await page.waitForFunction(before => document.querySelector('.design-svg:not(.drawing-svg)').viewBox.baseVal.width > before, camera[2]);
      const mapped = await mapCursor();
      assert.ok(anchor.every((value, i) => Math.abs(value - mapped[i]) < 0.002), JSON.stringify({ anchor, mapped }));
      for (let i = 0; i < 32; i++) await click('Zoom out', zoom);
      const boxLimit = await currentView(boxSvg);
      assert.ok(Math.abs(boxLimit[2] - 8000) < 0.01);
      assert.ok(Math.abs(boxLimit[2] / boxLimit[3] - camera[2] / camera[3]) < 1e-8);
      await click('Zoom in', zoom);
      assert.ok((await currentView(boxSvg))[2] < boxLimit[2]);
      await click('Fit', zoom);
      assert.ok((await currentView(boxSvg))[2] < boxLimit[2]);
      assert.deepEqual(await rows(), position);
      await undo();
      assert.deepEqual(await rows(), [], 'BOX wheel, zoom buttons and Fit add no Undo step');
      await redo();
      await drawing();
      await page.mouse.move(500, 300);
      await page.mouse.wheel(0, 3000);
      await page.waitForFunction(() => document.querySelector('.drawing-svg').viewBox.baseVal.width === 8000);
      assert.deepEqual((await currentView(drawingSvg)).slice(2), [8000, 6000]);
    }

    await page.goto(url);
    await setFile(svg('<rect width="70" height="50"/>'));
    await click('OK', summary);
    await page.keyboard.press('Escape');
    await setFile(svg('<rect x="20000" y="2000" width="70" height="50"/>'));
    await click('OK', summary);
    await page.keyboard.press('Escape');
    await click('Fit', zoom);
    const largeFit = await currentView(boxSvg);
    assert.ok(largeFit[0] < 0 && largeFit[0] + largeFit[2] > 20070 && largeFit[2] > 8000);
    await click('Zoom out', zoom);
    assert.deepEqual(await currentView(boxSvg), largeFit, 'zoom out beyond the limit leaves an oversized Fit intact');
    await click('Zoom in', zoom);
    assert.ok((await currentView(boxSvg))[2] < largeFit[2]);
    assert.deepEqual(errors, []);
    console.log('PASS mounted BOX/Drawing model zoom limits, wheel anchor, buttons, Fit for distant sources and no camera history');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
