// Exercise the mounted App through the same two-panel SVG and controls as the owner browser suite.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
    headless: true, args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
    page.setDefaultTimeout(6000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const overlay = page.getByLabel('Active Tool overlay', { exact: true });
    const actions = overlay.getByRole('group', { name: 'Active workflow actions' });
    const button = (root, name) => root.getByRole('button', { name, exact: true });
    const tool = name => button(page.getByLabel('Tool sidebar', {exact:true}), name).click();
    const undo = button(page, 'Undo (Ctrl+Z)'), redo = button(page, 'Redo (Ctrl+Y)');
    const rows = overlay.locator('.label-list');
    const label = (id, count) => button(rows, `${id} ${count} ${count === 1 ? 'edge' : 'edges'}`);
    const notice = page.locator('.notice:not(.inline-notice)');
    const contours = () => page.locator('.final-contour-kerf-layer').innerHTML();
    const history = page.getByRole('complementary', {name:'Construction history'});
    const revisit = name => history.getByRole('button', { name: new RegExp(`^${name} Group 1 \\(Sketch 1\\)$`) }).click();
    const edge = async index => {
      const point = await page.locator('.edge-hitbox').nth(index).evaluate(line => {
        const x = (+line.getAttribute('x1') + +line.getAttribute('x2')) / 2;
        const y = (+line.getAttribute('y1') + +line.getAttribute('y2')) / 2;
        const p = new DOMPoint(x, y).matrixTransform(line.getScreenCTM());
        const hit = document.elementFromPoint(p.x,p.y);
        return { x:p.x, y:p.y, reachable:hit === line, hit:hit?.outerHTML.slice(0,200) };
      });
      assert.ok(point.reachable, `edge ${index} at (${point.x}, ${point.y}) is covered by ${point.hit}`);
      await page.mouse.click(point.x, point.y);
    };
    async function traverseFinish(prefix) {
      await button(actions,'OK').click();
      const entry=history.getByRole('button',{name:new RegExp('^'+prefix+' Group 1 \\(Sketch 1\\)$')});
      const id=await entry.getAttribute('data-operation-id');
      await undo.click(); assert.equal(await entry.count(),0);
      await redo.click(); assert.equal(await entry.getAttribute('data-operation-id'),id);
      await revisit(prefix); assert.equal(await label(prefix+'2',0).count(),0);
      assert.ok(await label(prefix+'1',2).isVisible());
    }

    await page.goto(process.env.WORKSPACE_BROWSER_URL || 'http://127.0.0.1:5173/');
    await page.getByLabel('Import SVG into BOX / Construction',{exact:true}).setInputFiles('tests/fixtures/construction-two-panels.svg');
    await button(page.getByRole('dialog'), 'OK').click();
    await button(overlay,'Accept default thickness').click(); await button(actions,'Apply').click(); await button(actions,'OK').click();
    const imported = await contours();

    await tool('TB'); await page.keyboard.press('Escape');
    assert.equal(await label('TB1',0).count(),0);
    await tool('TB'); await edge(0); await edge(4);
    assert.ok(await label('TB1',2).isVisible()); assert.ok(await label('TB2',0).isVisible());
    const tab = page.locator('#compact-edge-tab-size');
    await tab.fill('12');
    assert.equal(await history.getByRole('button',{name:/^TB Group/}).count(),0);
    await button(actions,'OK').click();
    await revisit('TB');
    assert.equal(await label('TB2',0).count(),0);
    await undo.click();
    assert.equal(await history.getByRole('button',{name:/^TB Group/}).count(),0);
    await redo.click(); await revisit('TB');
    assert.equal(await tab.inputValue(),'12');

    await tool('W'); await edge(1); await edge(3);
    assert.match(await notice.innerText(),/two panels/);
    assert.ok(await label('W1',1).isVisible()); await edge(7);
    assert.ok(await label('W1',2).isVisible()); assert.ok(await label('W2',0).isVisible());
    await tab.fill('13');
    const role = overlay.locator('select[id$="-wall-role"]').first();
    const original = await role.inputValue();
    await role.selectOption(original === 'A' ? 'B' : 'A');
    assert.match(await notice.innerText(),/complementary/);
    assert.equal(await role.inputValue(),original); assert.equal(await redo.isEnabled(),false);
    await traverseFinish('W');

    await tool('S'); await edge(2); await edge(6);
    assert.ok(await label('S1',2).isVisible()); assert.ok(await label('S2',0).isVisible());
    await label('S1',2).click(); await edge(3);
    assert.ok(await label('S3',0).isVisible()); assert.match(await notice.innerText(),/S1 is complete/);
    await page.locator('#compact-slot-tab-size').fill('14');
    assert.equal(await redo.isEnabled(),false);
    await page.locator('#compact-slot-offset').fill('3');
    await label('S2',0).click(); assert.equal(await page.locator('#compact-slot-offset').inputValue(),'3');
    await traverseFinish('S');
    const slotPresentation = page.locator('.construction-group-presentation');
    assert.deepEqual((await slotPresentation.locator('.edge-label-text').allTextContents()).sort(),['S1-A','S1-B']);
    assert.ok(await slotPresentation.locator('.construction-group-highlight').count() > 2);
    await button(actions,'OK').click();
    assert.equal(await notice.count(),0,await notice.allTextContents());
    const mixed = await contours(); assert.match(mixed,/<path/); assert.notEqual(mixed,imported);
    const [exported] = await Promise.all([page.waitForEvent('download'), button(page,'Export').click()]);
    assert.equal(exported.suggestedFilename(),'svg-box-designer-applied.svg');
    const output = require('node:fs').readFileSync(await exported.path(),'utf8');
    assert.match(output,/<path/);
    assert.doesNotMatch(output,/svg-box-designer-labels/);

    await tool('S'); await edge(3); await button(actions,'Apply').click();
    assert.match(await notice.innerText(),/one S-A edge and one S-B edge/);
    assert.equal(await contours(),mixed);
    await edge(0); // S-B references a TB replacement.
    await button(actions,'OK').click();
    const laterMixed = await contours(); assert.notEqual(laterMixed,mixed);
    await undo.click(); assert.ok(await redo.isEnabled());
    const modules = page.getByRole('navigation',{name:'Main workspaces'});
    await button(modules,'Box / Construction').click();
    assert.ok(await redo.isEnabled()); await redo.click();
    await button(modules,'2D Drawing').click();
    await undo.click(); assert.ok(await redo.isEnabled()); await redo.click();
    await button(modules,'Box / Construction').click();
    const later=history.getByRole('button',{name:'S Group 2 (Sketch 1)',exact:true});
    await later.click(); assert.ok(await label('S2',2).isVisible()); assert.equal(await contours(),laterMixed);
    assert.equal(await button(overlay,'Remove').count(),0);
    assert.equal(await button(overlay,'Add pair').count(),0);
    assert.equal(await overlay.getByLabel('Role',{exact:true}).count(),0);
    assert.ok(await button(overlay,'Delete group').isVisible());
    await revisit('TB'); assert.ok(await label('TB1',2).isVisible());
    await later.click(); assert.ok(await label('S2',2).isVisible());
    // Start a fresh imported source to test groups that share panels.
    await page.reload();
    await page.getByLabel('Import SVG into BOX / Construction',{exact:true}).setInputFiles({
      name:'four-panels.svg', mimeType:'image/svg+xml',
      buffer:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 250">'
        + [[5,20],[140,20],[5,140],[140,140]].map(([x,y]) => `<rect x="${x}" y="${y}" width="120" height="80"/>`).join('') + '</svg>'),
    });
    await button(page.getByRole('dialog'), 'OK').click();
    await button(overlay,'Accept default thickness').click(); await button(actions,'Apply').click(); await button(actions,'OK').click();
    await button(page,'Fit').click();
    await tool('TB'); await edge(0); await edge(4);
    await tab.fill('10');
    await button(overlay,'Add pair').click(); assert.equal(await tab.inputValue(),'10');
    await edge(8); await edge(12); await edge(2); await edge(6);
    await button(actions,'OK').click();
    assert.deepEqual(await notice.allTextContents(),[]);
    const first = history.getByRole('button',{name:'TB Group 1 (Sketch 1)',exact:true});
    const second = history.getByRole('button',{name:'TB Group 2 (Sketch 1)',exact:true});
    const groupPresentation = page.locator('.construction-group-presentation');
    const historyId = locator => locator.getAttribute('data-operation-id');
    const displayedGroup = () => groupPresentation.getAttribute('data-history-operation-id');
    const visibleLabels = () => groupPresentation.locator('.edge-label-text').allTextContents();
    const overlayPaths = () => groupPresentation.locator('.construction-group-highlight').evaluateAll(nodes =>
      nodes.map(node => ({ id: node.parentElement.dataset.historyOperationId, d: node.getAttribute('d') })));
    await tool('TB'); await edge(9); await edge(15); await tab.fill('15');
    await button(actions,'OK').click();
    assert.deepEqual(await notice.allTextContents(),[]);
    const acceptedContours = await contours();
    const acceptedIds = await history.locator('[data-operation-id]').evaluateAll(nodes=>nodes.map(node=>node.dataset.operationId));
    await first.hover(); assert.equal(await displayedGroup(),await historyId(first));
    const firstLabels = (await visibleLabels()).sort();
    assert.equal(firstLabels.length,6); assert.equal(new Set(firstLabels).size,6);
    const firstPaths = await overlayPaths(); assert.equal(firstPaths.length,4);
    await second.hover(); assert.equal(await displayedGroup(),await historyId(second));
    const secondLabels = await visibleLabels(); assert.equal(secondLabels.length,2);
    assert.ok(secondLabels.every(name => !firstLabels.includes(name)));
    const secondPaths = await overlayPaths(); assert.equal(secondPaths.length,2);
    assert.ok(secondPaths.every(path => firstPaths.every(other => other.d !== path.d)));
    await page.mouse.move(0,0); assert.equal(await groupPresentation.count(),0);
    assert.equal(await contours(),acceptedContours);
    assert.deepEqual(await history.locator('[data-operation-id]').evaluateAll(nodes=>nodes.map(node=>node.dataset.operationId)),acceptedIds);

    await first.click(); assert.equal(await tab.inputValue(),'10');
    const firstMembers = rows.getByRole('button',{name:/^TB\d+ 2 edges$/});
    assert.equal(await firstMembers.count(),3);
    await tab.fill('12');
    for (const member of await firstMembers.all()) {
      await member.click(); assert.equal(await tab.inputValue(),'12');
    }
    await button(actions,'OK').click();
    const beforeDelete = await contours();
    assert.notEqual(beforeDelete,acceptedContours);
    await second.click(); assert.equal(await tab.inputValue(),'15'); await button(actions,'OK').click();
    assert.equal(await contours(),beforeDelete);

    const survivingGroupId = await historyId(second);
    await first.click(); await tab.fill('17'); await button(actions,'Apply').click();
    assert.notEqual(await contours(),beforeDelete);
    page.once('dialog',dialog=>dialog.dismiss());
    await button(overlay,'Delete group').click();
    assert.equal(await tab.inputValue(),'17');
    page.once('dialog',dialog=>dialog.accept());
    await button(overlay,'Delete group').click();
    assert.equal(await history.locator(`[data-operation-id="${acceptedIds.at(-2)}"]`).count(),0);
    assert.equal(await history.locator(`[data-operation-id="${survivingGroupId}"]`).count(),1);
    const remaining = await contours();
    assert.notEqual(remaining,beforeDelete);
    await undo.click(); assert.equal(await contours(),beforeDelete);
    assert.equal(await historyId(first),acceptedIds.at(-2));
    await redo.click();
    assert.equal(await history.locator(`[data-operation-id="${acceptedIds.at(-2)}"]`).count(),0);
    assert.equal(await contours(),remaining);
    assert.equal(await groupPresentation.count(),0);
    assert.deepEqual(errors,[]);
    console.log('PASS mounted TB/W/S start, continuation, properties, role rejection, cleanup and global traversal; mixed OK and incomplete-S rejection; cross-module Redo, scoped hover, shared edits, and atomic group delete');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
