// Exercise hover and navigation through mounted controls and real SVG pointer input.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const button = name => page.getByRole('button', { name, exact: true });
    const press = name => button(name).click();
    const drawing = page.locator('.drawing-svg');
    const box = page.locator('svg.design-svg:not(.drawing-svg)');
    const history = page.getByLabel('Construction history', { exact: true });
    const sketchEntry = n => history.getByRole('button', { name: 'Sketch ' + n, exact: true });
    const rail = page.getByLabel('Tool sidebar', { exact: true });
    const controls = page.getByLabel('Active Tool overlay', { exact: true });
    const tool = name => rail.getByRole('button', { name, exact: true }).click();
    const action = name => controls.getByRole('button', { name, exact: true }).click();
    const finish = () => press('Finish Sketch');
    const leave = () => page.mouse.move(0, 0);
    const undo = button('Undo (Ctrl+Z)'), redo = button('Redo (Ctrl+Y)');
    const presentation = box.locator('.construction-group-presentation');
    const labels = () => presentation.locator('.edge-label-text').allTextContents();

    async function pointer(canvas, x, y, action = 'click') {
      const p = await canvas.evaluate((el, [x, y]) => {
        const point = new DOMPoint(x, y).matrixTransform(el.getScreenCTM());
        return [point.x, point.y];
      }, [x, y]);
      await page.mouse[action](...p);
    }

    async function rectangle(x, y) {
      const vertices = [[x, y], [x + 80, y], [x + 80, y + 50], [x, y + 50]];
      for (let i = 0; i < vertices.length; i++) {
        await press('Line');
        await pointer(drawing, ...vertices[i]);
        await pointer(drawing, ...vertices[(i + 1) % vertices.length]);
      }
    }

    const order = () => history.locator('[data-operation-id]').evaluateAll(nodes =>
      nodes.map(node => [node.dataset.operationId, node.textContent, node.getAttribute('aria-pressed'), node.disabled]));
    const drawingMembers = '.drawing-reference-sketch > *, .drawing-sketch-geometry > .drawing-geometry-entity';
    const boxMembers = '.box-reference > .box-reference-members > *, .box-reference .final-panel-path, .box-reference .final-slot-path';
    const geometry = (svg, members) => svg.locator(members).evaluateAll(nodes => nodes.map(node => [
      node.tagName, ...['x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'd'].map(attribute => node.getAttribute(attribute)),
    ]));
    const snapshot = async (svg, members) => ({
      order: await order(), geometry: await geometry(svg, members), camera: await svg.getAttribute('viewBox'),
      editing: await page.getByLabel('Active Sketch', { exact: true }).allTextContents(),
      working: await box.locator('[data-working]').evaluateAll(nodes => nodes.map(node => node.dataset.sourceId)),
      undo: await undo.isEnabled(), redo: await redo.isEnabled(),
    });
    const drawingHighlighted = () => drawing.locator('[data-highlighted]').evaluateAll(nodes =>
      nodes.map(node => node.getAttribute('aria-label')));
    const boxHighlighted = () => box.locator('[data-highlighted]').evaluateAll(nodes =>
      nodes.map(node => node.dataset.sourceId));
    async function assertStroke(members, count) {
      assert.equal(await members.count(), count);
      assert.ok(await members.evaluateAll(nodes => nodes.every(node =>
        getComputedStyle(node).stroke === 'rgb(18, 71, 86)' && parseFloat(getComputedStyle(node).strokeWidth) >= 3)));
    }

    await page.goto(process.env.WORKSPACE_BROWSER_URL || 'http://127.0.0.1:5173/');
    await press('2D Drawing'); await press('New Sketch');
    await rectangle(-180, -80); await rectangle(-55, -80); await finish();
    await press('New Sketch'); await rectangle(65, -80); await finish();
    await press('New Sketch'); await rectangle(-180, 25);
    await press('Circle'); await pointer(drawing, 65, 50); await pointer(drawing, 85, 50); await finish();
    const sketchIds = await history.locator('.sketch-history-item').evaluateAll(nodes => nodes.map(node => node.dataset.operationId));
    assert.equal(new Set(sketchIds).size, 3);

    async function checkDrawingHovers(editing) {
      const before = await snapshot(drawing, drawingMembers);
      const strokes = () => drawing.locator(drawingMembers).evaluateAll(nodes => nodes.map(node => getComputedStyle(node).stroke));
      const neutralStrokes = await strokes();
      for (const [n, memberCount] of [[1, 8], [2, 4], [3, 5]]) {
        const active = editing && n === 3;
        assert.equal(await sketchEntry(n).isDisabled(), editing);
        await sketchEntry(n).hover();
        assert.deepEqual(await drawingHighlighted(), [active ? 'Committed sketch geometry' : 'Sketch ' + n]);
        await assertStroke(drawing.locator(active
          ? '.drawing-sketch-geometry[data-highlighted] > .drawing-geometry-entity'
          : '.drawing-reference-sketch[data-highlighted] > *'), memberCount);
        assert.deepEqual(await snapshot(drawing, drawingMembers), before);
        await leave();
        assert.deepEqual(await drawingHighlighted(), []);
        assert.deepEqual(await strokes(), neutralStrokes);
      }
    }

    await checkDrawingHovers(false);
    await sketchEntry(3).dblclick();
    assert.equal(await page.getByLabel('Active Sketch', { exact: true }).getByRole('heading').innerText(), 'Sketch 3');
    assert.ok(await button('Box / Construction').isDisabled());
    await pointer(drawing, -140, 25);
    assert.equal(await drawing.locator('.drawing-geometry-entity.is-geometry-selected').count(), 1);
    await checkDrawingHovers(true);
    await finish();

    await press('Box / Construction'); await tool('Panel Manager');
    await action('Accept default thickness'); await action('Apply');
    await tool('TB');
    await pointer(box, -140, -80); await pointer(box, -15, -80); await action('OK');
    const group = history.getByRole('button', { name: 'TB Group 1 (Sketch 1)', exact: true });
    await group.waitFor();
    await pointer(box, -140, 50);
    await action('Accept default thickness'); await action('Apply');
    await tool('MFG');
    const kerf = page.locator('#manufacturing-kerf');
    await kerf.fill('0.42'); await kerf.press('Enter');
    const withManufacturing = await order();
    assert.match(withManufacturing.at(-1)[1], /MFG \(Sketch 3\)/);
    await undo.click(); await tool('Select'); await leave();

    const refs = box.locator('.box-reference');
    assert.deepEqual(await refs.evaluateAll(nodes => nodes.map(node => node.dataset.status)),
      ['Approved', 'Needs Panel Manager', 'Approved']);
    assert.equal(await box.locator('[data-working]').getAttribute('data-source-id'), sketchIds[2]);
    assert.ok(await redo.isEnabled());
    const before = await snapshot(box, boxMembers);
    const boxStrokes = () => box.locator(boxMembers).evaluateAll(nodes => nodes.map(node => getComputedStyle(node).stroke));
    const normalBoxStrokes = await boxStrokes();
    for (const [n, memberCount] of [[1, 2], [2, 4], [3, 2]]) {
      await sketchEntry(n).hover();
      assert.deepEqual(await boxHighlighted(), [sketchIds[n - 1]]);
      await assertStroke(box.locator(
        '.box-reference[data-highlighted] > .box-reference-members > *, .box-reference[data-highlighted] .final-panel-path'), memberCount);
      assert.equal(await presentation.count(), 0);
      assert.deepEqual(await snapshot(box, boxMembers), before);
      await leave();
      assert.deepEqual(await boxHighlighted(), []);
      assert.deepEqual(await boxStrokes(), normalBoxStrokes);
    }

    await pointer(box, -140, 25, 'move');
    assert.deepEqual(await boxHighlighted(), [sketchIds[2]]);
    assert.equal(await page.getByRole('tooltip').innerText(), 'Sketch 3');
    assert.deepEqual(await snapshot(box, boxMembers), before);
    await leave();

    await tool('TB');
    await pointer(box, -140, 25, 'move');
    assert.deepEqual(await boxHighlighted(), [], 'construction edge has priority over whole-Sketch hover');
    await pointer(box, -140, 25);
    assert.deepEqual(await labels(), ['TB1-A']);
    const draftBefore = await snapshot(box, boxMembers);
    await group.hover();
    assert.equal(await presentation.getAttribute('data-presentation-source-id'), sketchIds[0]);
    assert.deepEqual((await labels()).sort(), ['TB1-A', 'TB1-B']);
    assert.ok(await presentation.locator('.construction-group-highlight').count() > 0);
    assert.deepEqual(await boxHighlighted(), []);
    await sketchEntry(2).hover();
    assert.deepEqual(await boxHighlighted(), [sketchIds[1]]);
    assert.equal(await presentation.count(), 0);
    await leave();
    assert.deepEqual(await boxHighlighted(), []);
    assert.deepEqual(await labels(), ['TB1-A']);
    assert.deepEqual(await snapshot(box, boxMembers), draftBefore);
    await action('Cancel');
    assert.deepEqual(await snapshot(box, boxMembers), before);

    await sketchEntry(3).hover();
    await page.keyboard.press('Control+y');
    assert.deepEqual(await boxHighlighted(), [], 'restoring with the pointer still in History clears stale hover');
    assert.deepEqual((await order()).map(entry => entry.slice(0, 2)), withManufacturing.map(entry => entry.slice(0, 2)));
    assert.equal(await box.locator('[data-working]').getAttribute('data-source-id'), sketchIds[2]);
    assert.equal(await box.getAttribute('viewBox'), before.camera);
    await sketchEntry(1).dblclick();
    assert.deepEqual(await drawingHighlighted(), [], 'reopening from BOX clears stale hover');
    assert.equal(await page.getByLabel('Active Sketch', { exact: true }).getByRole('heading').innerText(), 'Sketch 1');
    assert.deepEqual(errors, []);
    console.log('PASS three-Sketch History and working-source hover, edit locks, draft/group presentation, and exact Redo entry restoration');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
