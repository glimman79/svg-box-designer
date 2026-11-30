// Real toolbar/canvas/keyboard input; observe the production owner and export command.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');

(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',headless:true,args:['--no-sandbox']});
  async function lifecycle(prefix) {
    const field = 'active'+({TB:'TB',W:'Wall',S:'S'}[prefix])+'Group';
    const page=await browser.newPage({viewport:{width:1366,height:768}});
    page.setDefaultTimeout(6000);
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route(/\/src\/app\/WorkspaceTopBar\.tsx(?:\?.*)?$/,async route=>{
      const url=new URL(route.request().url());
      if(url.searchParams.has('observed')) return route.continue();
      url.searchParams.set('observed','1');
      await route.fulfill({contentType:'text/javascript',body:`
        import React from '/node_modules/.vite/deps/react.js';
        import {WorkspaceTopBar as TopBar} from ${JSON.stringify(url.href)};
        export function WorkspaceTopBar(props) {
          window.tbExport=props.onExport;
          return React.createElement(TopBar,props);
        }
      `});
    });
    await page.route(/\/src\/app\/globalProjectHistory\.ts(?:\?.*)?$/,async route=>{
      const url=new URL(route.request().url());
      if(url.searchParams.has('observed')) return route.continue();
      url.searchParams.set('observed','1');
      await route.fulfill({contentType:'text/javascript',body:`
        import {createGlobalProjectHistory as create} from ${JSON.stringify(url.href)};
        export function createGlobalProjectHistory(...args) {
          const owner=create(...args), ids=new WeakMap(); let serial=0;
          const id=x=>{if(!ids.has(x)) ids.set(x,++serial); return ids.get(x);};
          const observe=()=>{
            const root=owner.getSnapshot(), tape=owner.getHistory(), box=root.box;
            const live=owner.getBoxScope().box;
            return {accepted:{root:id(root),history:id(tape),undo:id(tape.undo),redo:id(tape.redo),
              undoCount:tape.undo.length,redoCount:tape.redo.length,chronology:root.chronology,
              connections:box.connections,assignments:box.edgeAssignments,active:box[${JSON.stringify(field)}],
              completed:box[${JSON.stringify(field.replace("active","completed")+"s")}],order:box.workflowGroupOrder,output:id(box.generatedGeometrySnapshot)},
              draft:!!owner.getPublication().constructionDraft,live:live[${JSON.stringify(field)}],liveOutput:id(live.generatedGeometrySnapshot)};
          };
          return {...owner,subscribe(listener) { window.tbState=observe; return owner.subscribe(listener); }};
        }
      `});
    });
    const state=()=>page.evaluate(()=>window.tbState());
    const overlay=page.getByLabel('Active Tool overlay',{exact:true});
    const button=(root,name)=>root.getByRole('button',{name,exact:true});
    const tool=name=>button(page.getByLabel('Tool sidebar',{exact:true}),name).click();
    const action=name=>button(overlay.getByRole('group',{name:'Active workflow actions'}),name).click();
    const history=page.getByRole('complementary',{name:'Construction history'});
    const groups=history.getByRole('button',{name:new RegExp('^'+prefix+' Group')});
    const historyIds=()=>history.locator('[data-operation-id]').evaluateAll(rows=>rows.map(row=>row.dataset.operationId));
    const undo=button(page,'Undo (Ctrl+Z)'), redo=button(page,'Redo (Ctrl+Y)');
    const exportButton=button(page,'Export');
    const notice=page.locator('.notice:not(.inline-notice)');
    const contours=()=>page.locator('.final-contour-kerf-layer').innerHTML();
    const label=(id,n)=>button(overlay.locator('.label-list'),`${id} ${n} ${n===1?'edge':'edges'}`);
    const isSelect=async()=>assert.equal(await button(page.getByLabel('Tool sidebar',{exact:true}),'Select').getAttribute('aria-pressed'),'true');
    async function exportAccepted() {
      assert.equal(await exportButton.isEnabled(),true);
      const [download]=await Promise.all([page.waitForEvent('download'),exportButton.click()]);
      assert.equal(download.suggestedFilename(),'svg-box-designer-applied.svg');
      assert.equal(await download.failure(),null);
      const svg=require('node:fs').readFileSync(await download.path(),'utf8');
      assert.match(svg,/<path/);
      assert.doesNotMatch(svg,/svg-box-designer-labels/);
      return svg;
    }
    async function edge(index) {
      const p=await page.locator('.edge-hitbox').nth(index).evaluate(el=>{
        const p=el.getPointAtLength(el.getTotalLength()/2).matrixTransform(el.getScreenCTM());
        return [p.x,p.y,document.elementFromPoint(p.x,p.y)===el];
      });
      assert.ok(p[2],`edge ${index} is reachable`);
      await page.mouse.click(p[0],p[1]);
    }
    await page.goto(process.env.WORKSPACE_BROWSER_URL || 'http://127.0.0.1:5173/');
    await page.getByLabel('Import SVG into BOX / Construction',{exact:true}).setInputFiles('tests/fixtures/construction-two-panels.svg');
    await button(page.getByRole('dialog'),'OK').click();
    await button(overlay,'Accept default thickness').click(); await action('Apply'); await action('OK');
    await tool('MFG');
    const kerf=page.locator('#manufacturing-kerf');
    await kerf.fill('0.42'); await kerf.press('Enter'); await undo.click();
    await page.keyboard.press('Escape');
    const original=(await state()).accepted, originalContours=await contours();
    assert.ok(original.redoCount>0);

    for(const count of [0,1,2]) {
      for(const cancel of [()=>action('Cancel'),()=>page.keyboard.press('Escape')]) {
        await tool(prefix); assert.ok(await label(prefix+'1',0).isVisible());
        assert.deepEqual(await overlay.getByRole('group',{name:'Active workflow actions'}).getByRole('button').allTextContents(),['Apply','OK','Cancel']);
        if(count>0) await edge(0);
        if(count===2) await edge(4);
        await tool(prefix);
        assert.equal(await groups.count(),0);
        assert.deepEqual((await state()).accepted,original);
        assert.equal(await exportButton.isDisabled(),true);
        await cancel(); await isSelect();
        await page.keyboard.press('Escape');
        assert.deepEqual((await state()).accepted,original);
        assert.equal((await state()).draft,false);
        assert.equal(await groups.count(),0);
        assert.equal(await contours(),originalContours);
      }
    }
    await tool(prefix); await edge(0);
    await action('OK');
    assert.match(await notice.innerText(),/valid A edge|one W-A|one S-A/);
    assert.equal((await state()).draft,true);
    assert.equal(await groups.count(),0);
    assert.deepEqual((await state()).accepted,original);
    await action('Apply'); assert.match(await notice.innerText(),/incomplete|one S-A/);
    assert.equal(await contours(),originalContours);
    await page.keyboard.press('Escape');
    assert.deepEqual((await state()).accepted,original);
    await redo.click(); assert.equal((await state()).accepted.redoCount,0);
    await undo.click();
    const baseline=(await state()).accepted;

    await tool(prefix); await edge(0); await edge(4);
    const firstId=(await state()).live.groupId;
    assert.ok(await label(prefix+'2',0).isVisible()); assert.equal(await groups.count(),0);
    await action('OK');
    const finished=(await state()).accepted;
    const role=bucket=>prefix==='S'?bucket.slotAssignments[0].slotRole:bucket.edgeAssignment.edgeRole;
    assert.equal(finished.undoCount,baseline.undoCount+1);
    assert.equal(finished.redoCount,0);
    assert.deepEqual(finished.active,{groupId:firstId,connectionIds:[prefix+'1'],isActive:false});
    assert.equal(finished.connections[prefix+'2'],undefined);
    assert.equal(role(finished.assignments['edge-1']),'A');
    assert.equal(role(finished.assignments['edge-5']),'B');
    assert.equal(await groups.count(),1);
    assert.equal(await contours(),originalContours,'Finish alone preserves manufacturing output');
    const rowId=await groups.first().getAttribute('data-operation-id');
    await groups.first().click(); await action('Apply');
    const applied=await contours(); assert.notEqual(applied,originalContours);
    await page.keyboard.press('Escape');
    assert.equal(await contours(),originalContours);
    assert.equal(await exportButton.isDisabled(),true);
    await groups.first().click(); await action('Apply'); await action('OK');
    const acceptedSvg=await exportAccepted();
    let older=(await state()).accepted;
    await tool(prefix); await edge(1); await page.keyboard.press('Escape');
    assert.deepEqual((await state()).accepted,older);
    assert.equal(await groups.count(),1);
    assert.equal(await groups.first().getAttribute('data-operation-id'),rowId);
    assert.equal(await contours(),applied);
    const beforeInspection=(await state()).accepted;
    const rowsBeforeInspection=await historyIds();
    await groups.first().click(); await action('Cancel'); await isSelect();
    const afterInspection=(await state()).accepted;
    assert.deepEqual(afterInspection,beforeInspection);
    await groups.first().click(); await action('OK');
    assert.deepEqual((await state()).accepted,beforeInspection);
    assert.equal(await groups.first().getAttribute('data-operation-id'),rowId);
    assert.deepEqual(await historyIds(),rowsBeforeInspection);
    assert.equal(await contours(),applied);
    assert.equal(await exportAccepted(),acceptedSvg);

    await tool('MFG'); await kerf.fill('0.43'); await kerf.press('Enter'); await undo.click();
    await page.keyboard.press('Escape');
    older=(await state()).accepted;
    assert.ok(older.redoCount>0);
    const property = page.locator(prefix==='S'?'#compact-slot-offset':'#compact-edge-tab-size');
    async function editAccepted() {
      await groups.first().click();
      await property.fill(prefix==='S'?'2':'15');
      await property.press('Escape');
      assert.ok((await state()).draft,'the focused number field handles the first Escape');
      assert.equal(await property.evaluate(el=>el===document.activeElement),false);
      await groups.first().click();
      assert.equal(await property.inputValue(),prefix==='S'?'2':'15');
      const assignment = overlay.locator('button').filter({hasText:/^Remove$/}).last();
      await assignment.click();
      await action('OK'); assert.ok(await notice.isVisible());
      await edge(4);
      await action('Apply'); assert.equal(await notice.count(),0);
      const validPreview=await contours(), output=(await state()).liveOutput;
      await assignment.click(); await action('Apply');
      assert.ok(await notice.isVisible());
      assert.equal(await contours(),validPreview);
      assert.equal((await state()).liveOutput,output);
      await edge(4);
      assert.deepEqual((await state()).accepted,older);
    }
    for (const dismiss of [()=>action('Cancel'),()=>page.keyboard.press('Escape')]) {
      await editAccepted(); assert.notEqual((await state()).liveOutput,older.output);
      await dismiss(); assert.deepEqual((await state()).accepted,older);
      assert.equal(await exportAccepted(),acceptedSvg);
    }
    await editAccepted();
    const editOutput=(await state()).liveOutput;
    await action('OK');
    const edited=(await state()).accepted;
    assert.equal(edited.output,editOutput); assert.equal(edited.undoCount,older.undoCount+1);
    assert.deepEqual(edited.chronology,older.chronology);
    await undo.click(); assert.equal((await state()).accepted.root,older.root);
    await redo.click(); assert.equal((await state()).accepted.root,edited.root);
    await undo.click(); older=(await state()).accepted;
    await tool(prefix); await edge(1); await edge(7);
    await action('Apply');
    const staged=await state();
    assert.deepEqual(staged.accepted,older);
    assert.equal(staged.draft,true);
    await button(page,'Clear').click();
    await page.keyboard.press('Escape');
    assert.deepEqual(await state(),staged,'Clear dialog handles Escape before the tool');
    assert.equal(await groups.count(),1);
    assert.notEqual(staged.liveOutput,older.output);
    const stagedContours=await contours(); assert.notEqual(stagedContours,applied);
    assert.equal(await exportButton.isDisabled(),true);
    const download=page.waitForEvent('download',{timeout:300}).catch(error=>{
      assert.equal(error.name,'TimeoutError'); return null;
    });
    await page.evaluate(()=>window.tbExport());
    assert.match(await notice.innerText(),new RegExp('Finish the '+prefix+' group with OK or cancel it before exporting'));
    assert.equal(await download,null,'direct production export must not produce a file');
    assert.deepEqual(await state(),staged);
    assert.equal(await contours(),stagedContours);
    await action('Cancel'); await isSelect();
    assert.equal((await state()).draft,false);
    assert.deepEqual((await state()).accepted,older); assert.equal(await contours(),applied);
    assert.equal(await groups.count(),1);
    assert.equal(await exportAccepted(),acceptedSvg);
    await tool(prefix); await edge(1); await edge(7); await action('Apply');
    assert.equal(await contours(),stagedContours);
    await page.keyboard.press('Escape'); await isSelect();
    assert.equal((await state()).draft,false);
    assert.deepEqual((await state()).accepted,older);
    assert.equal(await contours(),applied); assert.equal(await groups.count(),1);
    assert.equal(await exportButton.isEnabled(),true);
    await tool(prefix); await edge(1); await edge(7); await action('Apply');
    const stagedOutput=(await state()).liveOutput;
    assert.equal(await contours(),stagedContours);
    assert.equal(await exportButton.isDisabled(),true);
    await action('OK');
    const both=(await state()).accepted;
    assert.equal((await state()).draft,false); await isSelect();
    assert.equal(both.undoCount,older.undoCount+1); assert.equal(both.redoCount,0);
    assert.equal(both.output,stagedOutput); assert.equal(await groups.count(),2);
    assert.equal(await contours(),stagedContours);
    assert.notEqual(await exportAccepted(),acceptedSvg);
    assert.equal(both.chronology.filter(e=>e.kind===prefix)[0].id,rowId);
    await undo.click(); assert.deepEqual((await state()).accepted.connections,older.connections);
    assert.equal(await groups.count(),1); assert.equal((await state()).draft,false);
    await redo.click();
    const redone=(await state()).accepted;
    for(const key of ['root','output','undoCount','redoCount']) assert.equal(redone[key],both[key],key);
    assert.deepEqual(redone.chronology,both.chronology); assert.equal(await groups.count(),2);

    await groups.first().click();
    await property.fill(prefix==='S'?'3':'14'); await action('Apply');
    const previewOutput=(await state()).liveOutput;
    await property.fill(prefix==='S'?'4':'16'); await action('OK');
    assert.equal((await state()).accepted.output,previewOutput,'OK retains the explicitly applied output');
    assert.ok(await exportButton.isDisabled(),'the later property edit still needs Apply');
    await page.evaluate(()=>window.tbExport());
    assert.match(await notice.innerText(),/Apply geometry/);
    await undo.click(); assert.equal((await state()).accepted.root,redone.root);
    assert.ok(await exportButton.isEnabled());
    await tool(prefix); await edge(2);
    await button(page.getByRole('navigation',{name:'Main workspaces'}),'2D Drawing').click();
    await button(page.getByRole('navigation',{name:'Main workspaces'}),'Box / Construction').click();
    assert.equal((await state()).draft,false); assert.equal(await groups.count(),2);
    await tool(prefix); assert.ok(await label(prefix+'3',0).isVisible());
    await page.keyboard.press('Escape');
    await tool(prefix); await edge(2);
    await page.getByLabel('Import SVG into BOX / Construction',{exact:true}).setInputFiles('tests/fixtures/construction-two-panels.svg');
    await button(page.getByRole('dialog'),'OK').click();
    assert.equal((await state()).draft,false);
    assert.equal((await state()).accepted.connections[prefix+'3'],undefined);
    assert.deepEqual(errors,[]);
    await page.close();
    console.log('PASS Chromium '+prefix+' Cancel/Escape equivalence, invalid Finish/Apply, draft export UI/command guards, preview/accepted output isolation, completed-group Cancel, one-transition OK, global Undo/Redo preservation and navigation cancellation');
  }
  try { for(const prefix of ['TB','W','S']) await lifecycle(prefix); } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
