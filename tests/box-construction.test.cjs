'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { api, harness, production, observeBoxActions, assertCompleteFrame } = require('./project-owner-harness.cjs');
const { undoProjectHistory, redoProjectHistory } = require('../.test-build/project-owner/src/app/projectHistory.js');

const edge = (panel, index) => `panel-${panel}-edge-${index}`;
const edit = (context, id, prefix, updates) => context.updateConnectionProperties(id, { prefix, updates });

function acceptedActions(c, owner) {
  const results = observeBoxActions(c);
  return (label, action) => {
    const before = owner.getSnapshot(), previousUndo = c.undoStack;
    const publications = [];
    const unsubscribe = owner.subscribe(() => {
      publications.push(owner.getSnapshot());
      assert.notEqual(c.undoStack, previousUndo);
      assert.equal(c.undoStack.at(-1).frame.box.data.edgeAssignments, before.box.edgeAssignments);
      assert.equal(c.redoStack.length, 0);
    });
    const count = results.length;
    try { action(); } finally { unsubscribe(); }
    assert.equal(results.length, count + 1, label);
    const result = results.at(-1), after = owner.getSnapshot();
    assert.equal(result.outcome, 'accepted', c.errorMessage);
    assert.deepEqual(publications, [after]);
    assert.equal(c.undoStack.length, Math.min(previousUndo.length + 1, 30));
    assert.equal(result.history.undo.length, c.undoStack.length);
    const entry = result.history.undo.at(-1);
    assert.equal(entry.transaction.module, 'box');
    assert.equal(entry.transaction.label, label);
    assertCompleteFrame(entry.frame, before);
    assertCompleteFrame(result.frame, after);
    const undo = undoProjectHistory(result.history);
    assert.equal(undo.frame, entry.frame);
    assert.equal(redoProjectHistory(undo.history).frame, result.frame);
    assert.equal(after.drawingDocument, before.drawingDocument);
    for (const key of ['svgModel','projectSettings','lastAppliedManufacturingSettings','generatedGeometrySnapshot','panelManager']) {
      assert.equal(after.box[key], before.box[key], key);
    }
    return after.box;
  };
}

for (const tool of ['TB','W','S']) {
  test(`${tool} session preserves the tape until OK and restores exact frames`, () => {
    const {context:c,projectOwner:owner}=newTBHarness();
    const initial=owner.getSnapshot(), history=owner.getHistory(), field=api.constructionGroupField[tool];
    c.handleToolClick(tool);
    const live=()=>owner.getBoxScope().box;
    const groupId=live()[field].groupId, first=tool+'1', next=tool+'2';
    assert.equal(live().workflowGroupOrder[groupId],0);
    c.handleToolClick(tool);
    assert.equal(live()[field].groupId,groupId);
    c.assignSelectedLabelToEdge(edge('a',0));
    c.assignSelectedLabelToEdge(edge('b',0));
    assert.deepEqual(live()[field].connectionIds,[first,next]);
    assert.equal(live().assignmentTargetConnectionId,next);
    edit(c,first,tool, tool==='S'? {slotOffsetMm:-2} : {fingerWidthMm:17});
    if(tool==='S') assert.equal(live().connections[next].properties.slotOffsetMm,-2);
    else assert.equal(live().connections[next].properties.fingerWidthMm,17);
    assert.deepEqual(Object.values(live().edgeAssignments).map(bucket=>tool==='S'
      ? bucket.slotAssignments[0].slotRole : bucket.edgeAssignment.edgeRole),['A','B']);
    assert.equal(owner.getSnapshot(),initial);
    assert.equal(owner.getHistory(),history);
    c.finishGroup(tool);
    const finished=owner.getSnapshot();
    assert.equal(finished.chronology.at(-1).groupId,groupId);
    assert.equal(owner.getHistory().undo.length,1);
    assert.deepEqual(finished.box[field],{groupId,isActive:false,connectionIds:[first]});
    assert.equal(finished.box.connections[next],undefined);
    assert.equal(finished.box.displayConnectionId,null);
    assert.equal(finished.box.assignmentTargetConnectionId,null);
    assert.equal(finished.box.selectedEdgeId,null);
    assert.notEqual(finished.box.generatedGeometrySnapshot,initial.box.generatedGeometrySnapshot);
    assert.deepEqual(finished.box.appliedGeometryInputs,api.appliedGeometryInputs(finished.box));
    assert.equal(api.needsBoxGeometryApply(finished.box),false);
    c.undoLastEdit(); assert.equal(owner.getSnapshot(),initial);
    c.redoLastEdit(); assert.equal(owner.getSnapshot(),finished);
  });
}

test('completed S click creates one additional definition; select, reopen, repeated role and empty removal preserve Redo', () => {
  const {context:c, projectOwner:owner} = harness();
  c.selectConnection('S1');
  const before = owner.getSnapshot().box;
  const accept = acceptedActions(c, owner);
  const after = accept('Continue S1 group', () => c.assignSelectedLabelToEdge(edge('d',3)));
  assert.equal(after.edgeAssignments, before.edgeAssignments);
  assert.deepEqual(after.activeSGroup.connectionIds, ['S1','S2']);
  assert.match(c.errorMessage, /S1 is complete/);
  c.undoLastEdit(); assert.deepEqual(owner.getSnapshot().box, before);
  const redo = c.redoStack, undo = c.undoStack;
  c.selectConnection('S1');
  c.handleToolClick('S'); c.assignSelectedLabelToEdge(edge('a',1));
  c.updateAssignedRole(edge('a',1),'S1','A');
  c.clearEdgeLabel(edge('d',3));
  c.startGroup('S');
  assert.equal(c.undoStack,undo); assert.equal(c.redoStack,redo);
  c.redoLastEdit(); assert.deepEqual(owner.getSnapshot().box,after);
});

test('Remove and role edit address the displayed record within a multi-assignment edge', () => {
  const initial = api.makePopulatedProjectState(), id = edge('b',3);
  initial.box.connections.S2 = { ...initial.box.connections.S1, id:'S2' };
  initial.box.edgeAssignments[id].slotAssignments.push({ connectionId:'S2', slotRole:'B' });
  const { context:c, projectOwner:owner } = harness(initial), accept = acceptedActions(c, owner);
  c.selectConnection('S2');
  const before = owner.getSnapshot().box;
  const changed = accept('Change S2 role', () => c.updateAssignedRole(id,'S2','A'));
  const slots = changed.edgeAssignments[id].slotAssignments;
  assert.equal(slots[0], before.edgeAssignments[id].slotAssignments[0]);
  assert.deepEqual(slots[1], {connectionId:'S2',slotRole:'A'});
  const removed = accept('Remove edge assignment', () => c.clearEdgeLabel(id,'S2'));
  assert.deepEqual(removed.edgeAssignments[id].slotAssignments, [slots[0]]);
  c.undoLastEdit(); assert.deepEqual(owner.getSnapshot().box,changed);
  c.undoLastEdit(); assert.deepEqual(owner.getSnapshot().box,before);
  c.redoLastEdit(); c.redoLastEdit(); assert.deepEqual(owner.getSnapshot().box,removed);
});

test('rejections preserve the exact owner, both global stacks and accepted output on an Undo branch', () => {
  const {context:c, projectOwner:owner} = harness();
  c.updateProjectSettings({kerfMm:.8}); c.undoLastEdit();
  assert.ok(c.redoStack.length);
  function reject(action, message) {
    const before = owner.getSnapshot(), undo = c.undoStack, redo = c.redoStack;
    let count = 0;
    const unsubscribe = owner.subscribe(() => count++);
    try { action(); } finally { unsubscribe(); }
    assert.match(c.errorMessage, message);
    assert.equal(count, 0);
    assert.equal(owner.getSnapshot(), before); assert.equal(c.undoStack, undo); assert.equal(c.redoStack, redo);
  }
  c.selectConnection('W1');
  reject(() => c.assignSelectedLabelToEdge(edge('d',2)), /is complete/);
  reject(() => c.updateAssignedRole(edge('c',0),'W1','B'), /complementary/);
  c.selectConnection('TB1');
  reject(() => edit(c,'TB1','TB',{fingerWidthMm:NaN}), /Invalid fingerWidthMm/);
  reject(() => edit(c,'TB1','TB',{fingerWidthMm:-1}), /Invalid fingerWidthMm/);
  reject(() => edit(c,'TB1','TB',{slotOffsetMm:1}), /Invalid slotOffsetMm/);
  reject(() => edit(c,'S1','S',{slotOffsetMm:1}), /current connection/);
  reject(() => c.assignSelectedLabelToEdge('obsolete-edge'), /current source edge/);
  reject(() => c.assignSelectedLabelToEdge(edge('a',1)), /replacement assignment/);
  c.selectConnection('missing');
  reject(() => c.assignSelectedLabelToEdge(edge('d',1)), /valid connection/);
  c.selectConnection('TB1');
  c.updatePanelThickness('panel-a',7);
  assert.equal(c.redoStack.length,0);
  c.updateProjectSettings({kerfMm:.8}); c.undoLastEdit();
  reject(() => edit(c,'TB1','TB',{fingerWidthMm:7}), /Apply Panel Manager/);
  reject(() => c.startGroup('TB'), /Apply Panel Manager/);
  c.redoLastEdit(); assert.equal(owner.getSnapshot().box.projectSettings.kerfMm,.8);
});

test('TB rejects a third authored edge; malformed persisted counts fail Apply while one-edge drafts remain valid', () => {
  const initial=api.makePopulatedProjectState();
  const extra='panel-c-edge-1';
  const {context:c,projectOwner:owner}=harness(initial);
  c.selectConnection('TB1');
  const before=owner.getSnapshot(), history=owner.getHistory();
  c.assignSelectedLabelToEdge(extra);
  assert.match(c.errorMessage,/TB_INVALID_EDGE_ASSIGNMENT_COUNT.*TB1/);
  assert.equal(owner.getSnapshot(),before);
  assert.equal(owner.getHistory(),history);

  const malformed=api.makePopulatedProjectState();
  malformed.box.edgeAssignments[extra]={edgeAssignment:{connectionId:'TB1',edgeRole:'A'}};
  assert.throws(()=>api.validateCurrentTBEdgeCompatibility(malformed.box.svgModel,
    malformed.box.edgeAssignments,malformed.box.connections),error=>
    error.code==='TB_INVALID_EDGE_ASSIGNMENT_COUNT'&&error.connectionId==='TB1');
  const {context:badContext,projectOwner:badOwner}=harness(malformed);
  const badBefore=badOwner.getSnapshot();
  badContext.applyPanelPaths();
  assert.match(badContext.errorMessage,/TB_INVALID_EDGE_ASSIGNMENT_COUNT/);
  assert.equal(badOwner.getSnapshot(),badBefore);
  const draft=api.makePopulatedProjectState();
  delete draft.box.edgeAssignments['panel-b-edge-2'];
  assert.doesNotThrow(()=>api.validateCurrentTBEdgeCompatibility(draft.box.svgModel,
    draft.box.edgeAssignments,draft.box.connections));
});

test('Wall second-edge and failed helper roll back complete candidates including automatic W continuation', () => {
  const initial = api.makePopulatedProjectState();
  delete initial.box.edgeAssignments[edge('d',0)];
  const {context:c, projectOwner:owner} = harness(initial);
  c.selectConnection('W1');
  edit(c,'W1','W',{fingerWidthMm:8}); c.undoLastEdit();
  const before = owner.getSnapshot(), redo = c.redoStack, undo = c.undoStack;
  c.assignSelectedLabelToEdge(edge('c',1));
  assert.match(c.errorMessage, /two panels/);
  assert.equal(owner.getSnapshot(),before); assert.equal(c.undoStack,undo); assert.equal(c.redoStack,redo);
  const prepare = c.assignConstructionEdge;
  c.assignConstructionEdge = (...args) => {
    const candidate = prepare(...args);
    assert.ok(candidate.connections.W2);
    throw new Error('late Wall preparation failure');
  };
  c.assignSelectedLabelToEdge(edge('d',0));
  assert.match(c.errorMessage,/late Wall preparation failure/);
  assert.equal(owner.getSnapshot(),before); assert.equal(c.undoStack,undo); assert.equal(c.redoStack,redo);
});

test('an existing assignment is inspectable; a different target cannot take its replacement or append duplicate S', () => {
  const initial = api.makePopulatedProjectState(), id = edge('a',0);
  initial.box.connections.S2 = {...initial.box.connections.S1,id:'S2'};
  initial.box.edgeAssignments[id].slotAssignments = [{connectionId:'S1',slotRole:'B'},{connectionId:'S2',slotRole:'B'}];
  const {context:c,projectOwner:owner} = harness(initial);
  c.updateProjectSettings({kerfMm:.7}); c.undoLastEdit();
  const undo=c.undoStack,redo=c.redoStack;
  c.selectConnection('TB1');
  c.assignSelectedLabelToEdge(id);
  assert.equal(c.errorMessage,'');
  assert.equal(owner.getBoxScope().box.selectedEdgeId,id);
  c.handleToolClick('TB');
  c.assignSelectedLabelToEdge(id);
  assert.match(c.errorMessage,/replacement assignment/);
  const assigned = owner.getSnapshot().box.edgeAssignments;
  c.closeBoxTool();
  c.selectConnection('S2');
  c.assignSelectedLabelToEdge(id);
  assert.match(c.errorMessage,/already has this S assignment/);
  c.updateAssignedRole(id,'S2','A');
  assert.match(c.errorMessage,/replacement assignment/);
  assert.equal(owner.getSnapshot().box.edgeAssignments,assigned);
  c.clearEdgeLabel(id,'S2');
  const bucket = owner.getSnapshot().box.edgeAssignments[id];
  assert.equal(bucket.edgeAssignment,assigned[id].edgeAssignment);
  assert.equal(bucket.slotAssignments[0],assigned[id].slotAssignments[0]);
  assert.equal(c.undoStack.length,undo.length+1); assert.equal(redo.length,1); assert.equal(c.redoStack.length,0);
});

test('manual creation and model-only C/P edits preserve defaults, types and history', () => {
  const {context:c, projectOwner:owner} = harness();
  const accept=acceptedActions(c,owner);
  for (const [prefix,id] of [['C','C1'],['P','P1']]) {
    const next=accept(`Add ${prefix} connection`,()=>c.createLabel(prefix));
    assert.equal(next.displayConnectionId,id); assert.equal(next.assignmentTargetConnectionId,id);
  }
  c.selectConnection('C1');
  let next=accept('Edit C1 properties',()=>edit(c,'C1','C',{materialThicknessMm:4}));
  assert.equal(next.connections.C1.properties.cornerDepthMm,12);
  next=accept('Edit C1 properties',()=>edit(c,'C1','C',{cornerDepthMm:6}));
  assert.equal(next.connections.C1.properties.isCornerDepthManual,true);
  next=accept('Edit C1 properties',()=>edit(c,'C1','C',{materialThicknessMm:3}));
  assert.equal(next.connections.C1.properties.cornerDepthMm,6);
  c.selectConnection('P1');
  next=accept('Edit P1 properties',()=>edit(c,'P1','P',{rowOffsetMm:-2}));
  assert.equal(next.connections.P1.properties.rowOffsetMm,-2);
  assert.equal(next.connections.P1.properties.patternType,'line-fill');
  c.undoLastEdit();
  const redo=c.redoStack;
  edit(c,'P1','P',{rowOffsetMm:0});
  assert.equal(c.redoStack,redo);
});

test('36 sequential mixed-project construction edits share untouched records, perform no full clones or generation, and bound global history', () => {
  const {context:c, projectOwner:owner}=harness(), initial=owner.getSnapshot();
  let clones=0,snapshots=0,generators=0,parses=0;
  const clone=global.structuredClone;
  global.structuredClone=c.structuredClone=(...args)=>{clones++;return clone(...args);};
  c.createGeneratedGeometrySnapshot=()=>{snapshots++;throw Error('unexpected Apply');};
  for(const key of ['buildGeneratedTBGeometryItems','buildGeneratedWGeometryItems','buildGeneratedSGeometryItems']) {
    c[key]=()=>{generators++;throw Error('unexpected generator');};
  }
  c.parseSvgDocument=()=>{parses++;throw Error('unexpected parse');};
  const accept=acceptedActions(c,owner);
  try {
    for(let index=0;index<36;index++) {
      const prefix=['TB','W','S'][index%3], id=prefix+'1';
      c.selectConnection(id);
      const before=owner.getSnapshot().box;
      const after=accept(`Edit ${id} properties`,()=>edit(c,id,prefix,prefix==='S' ? {slotOffsetMm:index+1} : {fingerWidthMm:index+1}));
      assert.notEqual(after.connections[id],before.connections[id]);
      for(const other of Object.keys(before.connections).filter(key=>key!==id)) assert.equal(after.connections[other],before.connections[other]);
      for(const key of Object.keys(before).filter(key=>key!=='connections')) assert.equal(after[key],before[key],key);
      assert.equal(after.generatedGeometrySnapshot,initial.box.generatedGeometrySnapshot);
    }
  } finally {global.structuredClone=c.structuredClone=clone;}
  assert.deepEqual({clones,snapshots,generators,parses},{clones:0,snapshots:0,generators:0,parses:0});
  assert.equal(c.undoStack.length,30);
});

test('an explicit first Wall role chooses its complement; TB role edits and row removal restore all sibling relationships', () => {
  const initial = api.makePopulatedProjectState();
  delete initial.box.edgeAssignments[edge('d',0)];
  initial.box.edgeAssignments[edge('a',0)].slotAssignments = [{ connectionId:'S2',slotRole:'B' }];
  initial.box.connections.S2 = {...initial.box.connections.S1,id:'S2'};
  const {context:c, projectOwner:owner} = harness(initial), accept = acceptedActions(c,owner);
  c.selectConnection('W1');
  accept('Change W1 role', () => c.updateAssignedRole(edge('c',0),'W1','B'));
  const complete = accept('Assign edge to W1', () => c.assignSelectedLabelToEdge(edge('d',0)));
  assert.equal(complete.edgeAssignments[edge('d',0)].edgeAssignment.edgeRole,'A');
  c.selectConnection('TB1');
  const prior = owner.getSnapshot().box;
  const changed = accept('Change TB1 role', () => c.updateAssignedRole(edge('a',0),'TB1','B'));
  assert.equal(changed.edgeAssignments[edge('a',0)].slotAssignments,prior.edgeAssignments[edge('a',0)].slotAssignments);
  const removed = accept('Remove edge assignment', () => c.clearEdgeLabel(edge('a',0),'TB1'));
  assert.deepEqual(removed.edgeAssignments[edge('a',0)], {slotAssignments:prior.edgeAssignments[edge('a',0)].slotAssignments});
  c.undoLastEdit(); c.undoLastEdit(); assert.deepEqual(owner.getSnapshot().box,prior);
});

test('nested owner batch, changed owner during preparation, subscriber reentry and stale source callbacks cannot publish construction candidates', () => {
  const {context:c,projectOwner:owner} = harness();
  c.selectConnection('W1');
  c.updateProjectSettings({kerfMm:.7}); c.undoLastEdit();
  const before=owner.getSnapshot(), undo=c.undoStack, redo=c.redoStack;
  const action=()=>edit(c,'W1','W',{fingerWidthMm:15});
  assert.equal(owner.transact('drawing', 'outer', () => { action(); return 'accept'; }).outcome,'rejected');
  assert.match(c.errorMessage,/Unable to complete/);
  assert.equal(owner.getSnapshot(),before); assert.equal(c.undoStack,undo); assert.equal(c.redoStack,redo);
  const prepare=c.editConstructionProperties;
  c.editConstructionProperties=(...args)=>{
    const candidate=prepare(...args);
    owner.setBoxContext({selectedEdgeId:edge('d',2)});
    return candidate;
  };
  action();
  assert.match(c.errorMessage,/Unable to complete/);
  assert.equal(owner.getSnapshot().box.connections,before.box.connections);
  assert.equal(owner.getSnapshot().box.selectedEdgeId,edge('d',2));
  assert.equal(c.undoStack,undo); assert.equal(c.redoStack,redo);
  c.editConstructionProperties=prepare;
  let seen=0;
  const unsubscribe=owner.subscribe(()=>{
    seen++; assert.equal(c.undoStack.length,undo.length+seen);
    if (seen === 1) assert.equal(edit(c,'W1','W',{fingerWidthMm:7}),true);
  });
  try { action(); } finally { unsubscribe(); }
  assert.equal(seen,2); assert.equal(c.undoStack.length,undo.length+2);
  assert.equal(owner.getSnapshot().box.connections.W1.properties.fingerWidthMm,7);
  Object.defineProperty(c,'svgModel',{value:before.box.svgModel});
  assert.equal(owner.importSvgSketch(owner.beginBoxImport(), api.makePopulatedProjectState().box.svgModel).outcome,'accepted');
  const otherSource=owner.getSnapshot(), steps=c.undoStack;
  action(); assert.match(c.errorMessage,/current SVG source/);
  c.assignSelectedLabelToEdge(edge('d',2)); assert.match(c.errorMessage,/current source edge/);
  assert.equal(owner.getSnapshot(),otherSource); assert.equal(c.undoStack,steps);
});

for (const tool of ['TB','W','S']) {
  test(`${tool} cancel at each assignment count, multi-member Finish and single-pair Add group`, () => {
    const {context:c,projectOwner:owner}=newTBHarness();
    c.updateProjectSettings({kerfMm:.8}); c.undoLastEdit();
    const accepted=owner.getSnapshot(), tape=owner.getHistory(), field=api.constructionGroupField[tool];
    for(const count of [0,1,2]) {
      c.startGroup(tool);
      for(const panel of ['a','b'].slice(0,count)) c.assignSelectedLabelToEdge(edge(panel,0));
      const draft=owner.getPublication().constructionDraft;
      if(count<2) {
        c.finishGroup(tool); assert.ok(c.errorMessage);
        c.applyPanelPaths(); assert.ok(c.errorMessage);
        assert.equal(owner.getPublication().constructionDraft,draft);
      } else { c.applyPanelPaths(); assert.equal(c.errorMessage,''); }
      c.closeBoxTool();
      assert.equal(owner.getSnapshot(),accepted); assert.equal(owner.getHistory(),tape);
    }
    c.startGroup(tool);
    for(const panel of ['a','b','c','d']) c.assignSelectedLabelToEdge(edge(panel,0));
    c.finishGroup(tool); assert.equal(c.errorMessage,'');
    const group=owner.getSnapshot();
    assert.deepEqual(group.box[field].connectionIds,[tool+'1',tool+'2']);
    assert.equal(group.chronology.filter(e=>e.kind===tool).length,1);
    c.createLabel(tool); const id=owner.getBoxScope().box.displayConnectionId;
    const secondGroupId=owner.getPublication().constructionDraft.groupId;
    assert.ok(secondGroupId);
    assert.notEqual(secondGroupId,group.box[field].groupId);
    const added=owner.getBoxScope().box;
    assert.equal(added.assignmentTargetConnectionId,id);
    assert.deepEqual(added[field].connectionIds,[id]);
    assert.deepEqual(added.connections[id].properties,api.defaultConnectionProperties[tool]);
    assert.equal(owner.getSnapshot(),group);
    c.finishGroup(tool); assert.ok(c.errorMessage);
    c.assignSelectedLabelToEdge(edge('a',1)); c.assignSelectedLabelToEdge(edge('b',1));
    c.finishGroup(tool); assert.equal(c.errorMessage,'');
    const single=owner.getSnapshot();
    assert.equal(single.chronology.at(-1).groupId,secondGroupId);
    assert.deepEqual(single.box[field].connectionIds,[id]);
    assert.deepEqual(single.chronology.slice(0,-1),group.chronology);
    c.undoLastEdit(); assert.equal(owner.getSnapshot(),group);
    c.redoLastEdit(); assert.equal(owner.getSnapshot(),single);
  });
}

test('parameter-only S cannot finish; cancelling releases the label and preserves Redo', () => {
  const {context:c,projectOwner:owner}=newTBHarness();
  c.updateProjectSettings({kerfMm:.8}); c.undoLastEdit();
  const accepted=owner.getSnapshot(), tape=owner.getHistory();
  c.startGroup('S'); const abandoned=owner.getBoxScope().box.activeSGroup.groupId;
  edit(c,'S1','S',{slotOffsetMm:3});
  c.finishGroup('S'); assert.ok(c.errorMessage);
  assert.equal(owner.getBoxScope().box.connections.S1.properties.slotOffsetMm,3);
  c.closeBoxTool(); assert.equal(owner.getSnapshot(),accepted); assert.equal(owner.getHistory(),tape);
  c.startGroup('S'); assert.notEqual(owner.getBoxScope().box.activeSGroup.groupId,abandoned);
  assert.deepEqual(owner.getBoxScope().box.activeSGroup.connectionIds,['S1']);
});

function newTBHarness() {
  const initial = api.makePopulatedProjectState();
  const {svgModel,panelManager,generatedGeometrySnapshot} = initial.box;
  initial.box = {...api.createInitialBoxState(),svgModel,panelManager,generatedGeometrySnapshot};
  return harness(initial);
}

test('TB empty and one-edge Escape cancellation preserve accepted definitions, chronology and both stacks exactly', () => {
  const {context:c,projectOwner:owner} = newTBHarness();
  c.updateProjectSettings({kerfMm:.8}); c.undoLastEdit();
  const accepted=owner.getSnapshot(), tape=owner.getHistory();
  for (let attempt=0;attempt<4;attempt++) {
    c.handleToolClick('TB');
    assert.equal(c.activeTool,'TB');
    assert.ok(Object.isFrozen(owner.getBoxScope().box));
    assert.deepEqual(owner.getBoxScope().box.activeTBGroup.connectionIds,['TB1']);
    if (attempt%2) {
      c.assignSelectedLabelToEdge(edge('a',0));
      edit(c,'TB1','TB',{fingerWidthMm:12});
      assert.equal(Object.keys(owner.getBoxScope().box.edgeAssignments).length,1);
    }
    assert.equal(owner.getSnapshot(),accepted);
    assert.equal(owner.getHistory(),tape);
    c.closeBoxTool(); c.closeBoxTool();
    assert.equal(c.activeTool,'select');
    assert.equal(owner.getPublication().constructionDraft,null);
    assert.equal(owner.getSnapshot(),accepted);
    assert.equal(owner.getBoxScope().box,accepted.box);
    assert.equal(owner.getHistory(),tape);
  }
  c.redoLastEdit(); assert.equal(owner.getSnapshot().box.projectSettings.kerfMm,.8);
  c.undoLastEdit(); assert.equal(owner.getSnapshot(),accepted);
});

test('TB Finish rejects empty, one-edge, duplicate-role and incompatible pairs atomically; correction commits one stable group', () => {
  const {context:c,projectOwner:owner} = newTBHarness();
  const accepted=owner.getSnapshot(), tape=owner.getHistory();
  c.startGroup('TB');
  c.finishGroup('TB'); assert.match(c.errorMessage,/one A edge and one B edge/);
  c.assignSelectedLabelToEdge(edge('a',0));
  let draft=owner.getPublication().constructionDraft;
  c.finishGroup('TB'); assert.match(c.errorMessage,/TB1 is incomplete/);
  assert.equal(owner.getPublication().constructionDraft,draft);
  c.applyPanelPaths(); assert.match(c.errorMessage,/TB1 is incomplete/);
  assert.equal(owner.getSnapshot(),accepted); assert.equal(owner.getHistory(),tape);
  c.assignSelectedLabelToEdge(edge('b',0));
  c.selectConnection('TB1');
  c.updateAssignedRole(edge('b',0),'TB1','A');
  draft=owner.getPublication().constructionDraft;
  c.finishGroup('TB'); assert.match(c.errorMessage,/TB1 is incomplete/);
  assert.equal(owner.getPublication().constructionDraft,draft);
  c.updateAssignedRole(edge('b',0),'TB1','B');
  const complete=owner.getBoxScope().box, groupId=complete.activeTBGroup.groupId;
  edit(c,'TB1','TB',{fingerWidthMm:12});
  c.finishGroup('TB'); assert.equal(c.errorMessage,'');
  const finished=owner.getSnapshot();
  assert.equal(owner.getPublication().constructionDraft,null);
  assert.deepEqual(finished.box.activeTBGroup.connectionIds,['TB1']);
  assert.equal(finished.box.activeTBGroup.groupId,groupId);
  assert.equal(finished.box.activeTBGroup.isActive,false);
  assert.deepEqual(finished.box.edgeAssignments,complete.edgeAssignments);
  assert.equal(finished.box.connections.TB1.properties.fingerWidthMm,12);
  assert.equal(finished.box.connections.TB2,undefined);
  assert.notEqual(finished.box.generatedGeometrySnapshot,accepted.box.generatedGeometrySnapshot);
  const rows=finished.chronology.filter(e=>e.kind==='TB');
  assert.equal(rows.length,1); assert.equal(rows[0].groupId,groupId);
  assert.equal(owner.getHistory().undo.length,tape.undo.length+1);
  c.undoLastEdit(); assert.equal(owner.getSnapshot(),accepted);
  assert.equal(owner.getPublication().constructionDraft,null);
  c.redoLastEdit(); assert.equal(owner.getSnapshot(),finished);
  assert.equal(owner.getSnapshot().chronology.find(e=>e.kind==='TB'),rows[0]);
});

test('TB multiple connections and unused authored trailing definition finish as one group; partial next connection blocks Finish', () => {
  const {context:c,projectOwner:owner} = newTBHarness();
  const accepted=owner.getSnapshot();
  c.startGroup('TB'); c.assignSelectedLabelToEdge(edge('a',0)); c.assignSelectedLabelToEdge(edge('b',0));
  c.assignSelectedLabelToEdge(edge('c',0));
  const partial=owner.getPublication().constructionDraft;
  c.finishGroup('TB'); assert.match(c.errorMessage,/TB2 is incomplete/);
  assert.equal(owner.getPublication().constructionDraft,partial);
  assert.equal(owner.getSnapshot(),accepted);
  c.assignSelectedLabelToEdge(edge('d',0));
  c.selectConnection('TB3'); edit(c,'TB3','TB',{fingerWidthMm:14});
  c.finishGroup('TB'); assert.equal(c.errorMessage,'');
  assert.deepEqual(owner.getSnapshot().box.activeTBGroup.connectionIds,['TB1','TB2']);
  assert.equal(owner.getSnapshot().box.connections.TB3,undefined);
  assert.equal(owner.getSnapshot().chronology.filter(e=>e.kind==='TB').length,1);
});

test('TB Apply before OK is staged and cancellable; OK accepts equivalent fresh output; older accepted groups and History reopening survive Escape', () => {
  const {context:c,projectOwner:owner} = newTBHarness();
  const accepted=owner.getSnapshot(), tape=owner.getHistory();
  c.startGroup('TB'); c.assignSelectedLabelToEdge(edge('a',0)); c.assignSelectedLabelToEdge(edge('b',0));
  c.applyPanelPaths(); assert.equal(c.errorMessage,'');
  assert.notEqual(owner.getBoxScope().box.generatedGeometrySnapshot,accepted.box.generatedGeometrySnapshot);
  assert.equal(owner.getSnapshot(),accepted); assert.equal(owner.getHistory(),tape);
  c.closeBoxTool(); assert.equal(owner.getSnapshot(),accepted);
  c.startGroup('TB'); c.assignSelectedLabelToEdge(edge('a',0)); c.assignSelectedLabelToEdge(edge('b',0));
  c.applyPanelPaths(); assert.equal(c.errorMessage,'');
  const output=owner.getBoxScope().box.generatedGeometrySnapshot;
  c.finishGroup('TB'); assert.equal(c.errorMessage,'');
  assert.deepEqual(owner.getSnapshot().box.generatedGeometrySnapshot.generatedGeometry,output.generatedGeometry);
  assert.deepEqual(owner.getSnapshot().box.appliedGeometryInputs,api.appliedGeometryInputs(owner.getSnapshot().box));
  const finished=owner.getSnapshot(), row=finished.chronology.find(e=>e.kind==='TB');
  const finishedTape=owner.getHistory();
  c.startGroup('TB'); c.assignSelectedLabelToEdge(edge('c',0));
  c.closeBoxTool();
  assert.equal(owner.getSnapshot(),finished); assert.equal(owner.getHistory(),finishedTape);
  owner.selectBoxSource('imported-svg');
  c.selectConnection('TB1');
  c.setActiveTool('TB'); c.closeBoxTool();
  assert.equal(owner.getSnapshot().box.connections,finished.box.connections);
  assert.equal(owner.getSnapshot().box.edgeAssignments,finished.box.edgeAssignments);
  assert.equal(owner.getSnapshot().box.completedTBGroups,finished.box.completedTBGroups);
  assert.equal(owner.getSnapshot().box.generatedGeometrySnapshot,finished.box.generatedGeometrySnapshot);
  assert.equal(owner.getSnapshot().chronology.find(e=>e.kind==='TB'),row);
});

test('TB incompatible edge lengths reject Finish without accepting the temporary definitions', () => {
  const {context:c,projectOwner:owner}=newTBHarness();
  const before=owner.getSnapshot(), tape=owner.getHistory();
  c.startGroup('TB'); c.assignSelectedLabelToEdge(edge('a',0)); c.assignSelectedLabelToEdge(edge('b',1));
  const draft=owner.getPublication().constructionDraft;
  c.finishGroup('TB'); assert.match(c.errorMessage,/incompatible source edge lengths/);
  assert.equal(owner.getPublication().constructionDraft,draft);
  assert.equal(owner.getSnapshot(),before); assert.equal(owner.getHistory(),tape);
  c.closeBoxTool(); assert.equal(owner.getSnapshot(),before);
});

test('TB cancelled inspector callbacks cannot leave dangling draft targets', () => {
  const {context:c,projectOwner:owner}=newTBHarness();
  c.startGroup('TB');
  const stale=production('selectConnectionForDisplayAndAssignment',{projectOwner:owner,renderEpoch:owner.getEpoch()});
  c.closeBoxTool();
  const accepted=owner.getSnapshot(), tape=owner.getHistory();
  stale('TB1');
  assert.equal(owner.getSnapshot(),accepted); assert.equal(owner.getHistory(),tape);
  assert.equal(owner.getSnapshot().box.assignmentTargetConnectionId,null);
});

test('explicit Add uses the awaiting Wall pair and commits one group', () => {
  const {context:c,projectOwner:owner}=newTBHarness();
  const before=owner.getSnapshot(), tape=owner.getHistory();
  for (const commit of [false,true]) {
    c.startGroup('W');
    c.assignSelectedLabelToEdge(edge('a',0)); c.assignSelectedLabelToEdge(edge('b',0));
    const groupId=owner.getBoxScope().box.activeWallGroup.groupId;
    c.createLabel('W');
    assert.equal(owner.getBoxScope().box.displayConnectionId,'W2');
    c.finishGroup('W'); assert.match(c.errorMessage,/W2 is incomplete/);
    c.assignSelectedLabelToEdge(edge('c',0)); c.assignSelectedLabelToEdge(edge('d',0));
    c.applyPanelPaths(); assert.equal(c.errorMessage,'');
    assert.equal(owner.getSnapshot(),before); assert.equal(owner.getHistory(),tape);
    if (!commit) { c.closeBoxTool(); continue; }
    c.finishGroup('W'); assert.equal(c.errorMessage,'');
    const finished=owner.getSnapshot();
    assert.deepEqual(finished.box.activeWallGroup.connectionIds,['W1','W2']);
    assert.equal(finished.box.connections.W2.explicitlyAdded,undefined);
    assert.deepEqual(finished.chronology.filter(e=>e.kind==='W').map(e=>e.groupId),[groupId]);
    assert.equal(api.needsBoxGeometryApply(finished.box),false);
    c.undoLastEdit(); assert.equal(owner.getSnapshot(),before);
    c.redoLastEdit(); assert.equal(owner.getSnapshot(),finished);
  }
});

test('S Finish uses the same slot placement limits as explicit Apply', () => {
  const {context:c,projectOwner:owner}=newTBHarness();
  const accepted=owner.getSnapshot(), tape=owner.getHistory();
  c.startGroup('S');
  c.assignSelectedLabelToEdge(edge('a',0)); c.assignSelectedLabelToEdge(edge('b',1));
  const draft=owner.getPublication().constructionDraft;
  c.applyPanelPaths(); assert.match(c.errorMessage,/slot pattern extends outside/);
  c.finishGroup('S'); assert.match(c.errorMessage,/slot pattern extends outside/);
  assert.equal(owner.getPublication().constructionDraft,draft);
  assert.equal(owner.getSnapshot(),accepted); assert.equal(owner.getHistory(),tape);
});

test('Wall OK includes a member authored after the preview in the applied output and stamp', () => {
  const {context:c,projectOwner:owner}=newTBHarness();
  c.startGroup('W');
  c.assignSelectedLabelToEdge(edge('a',0)); c.assignSelectedLabelToEdge(edge('b',0));
  c.applyPanelPaths(); assert.equal(c.errorMessage,'');
  const preview=owner.getBoxScope().box.generatedGeometrySnapshot;
  c.assignSelectedLabelToEdge(edge('c',0)); c.assignSelectedLabelToEdge(edge('d',0));
  c.finishGroup('W'); assert.equal(c.errorMessage,'');
  const accepted=owner.getSnapshot().box, stamp=accepted.appliedGeometryInputs;
  assert.deepEqual(accepted.activeWallGroup.connectionIds,['W1','W2']);
  assert.deepEqual(stamp.activeWallGroup,accepted.activeWallGroup);
  assert.deepEqual(stamp.connections.W2,accepted.connections.W2);
  assert.notDeepEqual(accepted.generatedGeometrySnapshot.generatedGeometry,preview.generatedGeometry);
  assert.equal(api.needsBoxGeometryApply(accepted),false);
  assert.equal(api.evaluateAppliedGeometry(accepted,'mixed').snapshot,accepted.generatedGeometrySnapshot);
});

test('mixed authority rejection on OK preserves valid preview, draft and accepted history', () => {
  const {context:c,projectOwner:owner}=newTBHarness();
  c.startGroup('TB'); c.assignSelectedLabelToEdge(edge('a',0)); c.assignSelectedLabelToEdge(edge('b',2));
  c.finishGroup('TB'); assert.equal(c.errorMessage,'');
  c.updateProjectSettings({kerfMm:.42}); c.undoLastEdit();
  const accepted=owner.getSnapshot(), tape=owner.getHistory();
  c.startGroup('W'); c.assignSelectedLabelToEdge(edge('a',1)); c.assignSelectedLabelToEdge(edge('b',3));
  c.selectConnection('W1');
  edit(c,'W1','W',{fingerWidthMm:10,isFingerWidthManual:true});
  c.applyPanelPaths(); assert.equal(c.errorMessage,'');
  const preview=owner.getBoxScope().box.generatedGeometrySnapshot;
  assert.notEqual(preview,accepted.box.generatedGeometrySnapshot);
  edit(c,'W1','W',{fingerWidthMm:30,isFingerWidthManual:true});
  const draft=owner.getPublication().constructionDraft;
  c.finishGroup('W'); assert.match(c.errorMessage,/Unable to compose panel geometry:.*RECONCILIATION_FAILURE/);
  assert.equal(owner.getSnapshot(),accepted);
  assert.equal(owner.getHistory(),tape);
  assert.equal(owner.getPublication().constructionDraft,draft);
  assert.equal(owner.getBoxScope().box.generatedGeometrySnapshot,preview);
  assert.equal(owner.getBoxScope().box.connections.W1.properties.fingerWidthMm,30);
  c.closeBoxTool();
  assert.equal(owner.getSnapshot(),accepted); assert.equal(owner.getHistory(),tape);
  c.redoLastEdit(); assert.equal(owner.getSnapshot().box.projectSettings.kerfMm,.42);
});

test('reverting a previewed Wall edit closes on OK without replacing accepted geometry or Redo', () => {
  const {context:c,projectOwner:owner}=newTBHarness();
  c.startGroup('W'); c.assignSelectedLabelToEdge(edge('a',0)); c.assignSelectedLabelToEdge(edge('b',0));
  edit(c,'W1','W',{fingerWidthMm:10,isFingerWidthManual:true});
  c.finishGroup('W'); assert.equal(c.errorMessage,'');
  c.updateProjectSettings({kerfMm:.42}); c.undoLastEdit();
  const accepted=owner.getSnapshot(), tape=owner.getHistory();
  c.boxTransactions.beginConstructionDraft('W',box=>({...box,displayConnectionId:'W1',assignmentTargetConnectionId:'W1'}));
  edit(c,'W1','W',{fingerWidthMm:15,isFingerWidthManual:true});
  c.applyPanelPaths(); assert.equal(c.errorMessage,'');
  assert.notEqual(owner.getBoxScope().box.generatedGeometrySnapshot,accepted.box.generatedGeometrySnapshot);
  edit(c,'W1','W',{fingerWidthMm:10,isFingerWidthManual:true});
  c.finishGroup('W'); assert.equal(c.errorMessage,'');
  assert.equal(owner.getPublication().constructionDraft,null);
  assert.equal(owner.getSnapshot(),accepted);
  assert.equal(owner.getHistory(),tape);
});


const openAccepted = (owner, c, entry) => {
  const target = api.historyConstructionTarget(entry);
  const result = c.boxTransactions.beginConstructionDraft(target.tool, box => ({ ...box,
    displayConnectionId: api.constructionMembers(box, target)[0], assignmentTargetConnectionId: null,
  }), target);
  assert.equal(result.outcome, 'accepted', result.error?.message);
  c.setActiveTool(target.tool);
};

for (const tool of ['TB', 'W', 'S']) {
  test(`${tool} groups inherit and edit shared settings independently, with fixed accepted membership`, () => {
    const { context: c, projectOwner: owner } = newTBHarness();
    const settings = width => tool === 'S' ? { slotLengthMm: width, slotOffsetMm: -2 } : { fingerWidthMm: width };
    const field = api.constructionGroupField[tool];
    const initials = settings(10), newSettings = settings(15), editSettings = settings(12);
    const matches = (id, properties) => {
      for (const [key, value] of Object.entries(properties)) assert.equal(owner.getBoxScope().box.connections[id].properties[key], value);
    };
    c.startGroup(tool);
    edit(c, tool + '1', tool, initials);
    for (const [panel, index] of [['a', 0], ['b', 0], ['c', 0], ['d', 0], ['a', 2], ['b', 2]]) {
      c.assignSelectedLabelToEdge(edge(panel, index));
      assert.equal(c.errorMessage, '');
    }
    const groupIds = [tool + '1', tool + '2', tool + '3'];
    groupIds.forEach(id => matches(id, initials));
    c.finishGroup(tool); assert.equal(c.errorMessage, '');
    const first = owner.getSnapshot().chronology.at(-1);
    assert.deepEqual(owner.getSnapshot().box[field].connectionIds, groupIds);

    c.startGroup(tool);
    matches(tool + '4', api.defaultConnectionProperties[tool]);
    edit(c, tool + '4', tool, newSettings);
    c.assignSelectedLabelToEdge(edge('c', 2)); c.assignSelectedLabelToEdge(edge('d', 2));
    matches(tool + '5', newSettings);
    c.finishGroup(tool); assert.equal(c.errorMessage, '');
    const accepted = owner.getSnapshot(), tape = owner.getHistory();
    openAccepted(owner, c, first);
    const before = owner.getBoxScope().box;
    const direct = (label, prepare) => {
      const result = c.boxTransactions.transact(label, prepare);
      assert.equal(result.outcome, 'rejected');
      assert.match(result.error?.message, /membership is fixed|shared parameters/);
      assert.equal(owner.getBoxScope().box, before);
      assert.equal(owner.getSnapshot(), accepted);
      assert.equal(owner.getHistory(), tape);
    };
    direct('detach', box => api.removeConstructionAssignment(box, edge('a', 0), groupIds[0]));
    direct('assign', box => api.assignConstructionEdge({ ...box, assignmentTargetConnectionId: groupIds[0] }, edge('a', 1), groupIds[0]));
    direct('change role', box => api.changeConstructionRole(box, edge('a', 0), groupIds[0], 'B'));
    direct('edit one member', box => ({ ...box, connections: { ...box.connections,
      [groupIds[0]]: { ...box.connections[groupIds[0]], properties: { ...box.connections[groupIds[0]].properties, ...editSettings } },
    } }));
    const deleteMember = c.boxTransactions.transact('Delete member', box => ({ ...box, connections: Object.fromEntries(
      Object.entries(box.connections).filter(([id]) => id !== groupIds[0])) }));
    assert.equal(deleteMember.outcome, 'rejected');
    assert.match(deleteMember.error.message, /membership is fixed/);
    c.createLabel(tool);
    assert.equal(owner.getBoxScope().box, before);
    c.selectConnectionForDisplayAndAssignment(groupIds[1]);
    edit(c, groupIds[1], tool, editSettings);
    groupIds.forEach(id => matches(id, editSettings));
    matches(tool + '4', newSettings);
    c.finishGroup(tool); assert.equal(c.errorMessage, '');
    assert.deepEqual(owner.getSnapshot().chronology, accepted.chronology);
    assert.notEqual(owner.getSnapshot().box.generatedGeometrySnapshot, accepted.box.generatedGeometrySnapshot);
    openAccepted(owner, c, first);
    edit(c, groupIds[0], tool, tool === 'S' ? { isSlotLengthManual: false } : { isFingerWidthManual: false });
    const automatic = owner.getBoxScope().box;
    const autoTab = id => api.getConnectionViewModel(automatic.svgModel, automatic.edgeAssignments,
      automatic.connections[id], automatic.panelManager, id => id).displayTabMm;
    assert.notEqual(autoTab(groupIds[0]), autoTab(groupIds[1]));
    matches(tool + '4', newSettings);
    c.finishGroup(tool); assert.equal(c.errorMessage, '');

  });
}

test('delete by lifetime discards pending group edits and preserves other claims on a shared edge', () => {
  const initial = api.makePopulatedProjectState();
  const box = initial.box;
  // S1 references an edge whose boundary is replaced by W1.
  delete box.edgeAssignments[edge('b', 3)];
  const sharedEdge = edge('c', 0);
  box.edgeAssignments[sharedEdge].slotAssignments = [{ connectionId: 'S1', slotRole: 'B' }];
  const { context: c, projectOwner: owner } = harness(initial);
  c.applyPanelPaths(); assert.equal(c.errorMessage, '');
  const accepted = owner.getSnapshot(), tape = owner.getHistory();
  const target = accepted.chronology.find(entry => entry.kind === 'W');
  openAccepted(owner, c, target);
  edit(c, 'W1', 'W', { fingerWidthMm: 12 });
  const pending = owner.getPublication().constructionDraft;
  const failed = c.boxTransactions.deleteConstructionOperation(target.id, () => { throw new Error('test dependency failure'); });
  assert.equal(failed.outcome, 'rejected');
  assert.match(failed.error.message, /Repair the source or remaining operations.*test dependency failure/);
  assert.equal(owner.getSnapshot(), accepted);
  assert.equal(owner.getHistory(), tape);
  assert.equal(owner.getPublication().constructionDraft, pending);

  const result = c.boxTransactions.deleteConstructionOperation(target.id, c.prepareAppliedGeometry);
  assert.equal(result.outcome, 'accepted', result.error?.message);
  const after = owner.getSnapshot();
  assert.equal(after.box.connections.W1, undefined);
  assert.equal(after.box.activeWallGroup, null);
  assert.deepEqual(after.chronology, accepted.chronology.filter(entry => entry !== target));
  assert.deepEqual(after.box.edgeAssignments[edge('c', 0)], { slotAssignments: [{ connectionId: 'S1', slotRole: 'B' }] });
  assert.equal(after.box.connections.S1, accepted.box.connections.S1);
  assert.equal(after.boxSources, accepted.boxSources);
  assert.equal(api.needsBoxGeometryApply(after.box), false);
  assert.equal(owner.getPublication().constructionDraft, null);
  assert.equal(owner.getHistory().undo.length, tape.undo.length + 1);
  c.undoLastEdit(); assert.equal(owner.getSnapshot(), accepted);
  c.redoLastEdit(); assert.equal(owner.getSnapshot(), after);
});

test('legacy standalone and mixed group keep their IDs and untouched stored settings', () => {
  const seed = newTBHarness();
  const { context: c, projectOwner: owner } = seed;
  c.startGroup('TB');
  for (const panel of ['a','b','c','d']) c.assignSelectedLabelToEdge(edge(panel, 0));
  c.finishGroup('TB'); assert.equal(c.errorMessage, '');
  c.startGroup('W');
  c.assignSelectedLabelToEdge(edge('a', 2)); c.assignSelectedLabelToEdge(edge('b', 2));
  c.finishGroup('W'); assert.equal(c.errorMessage, '');
  const legacy = structuredClone(owner.getSnapshot());
  const group = legacy.chronology.find(entry => entry.kind === 'TB');
  const standalone = legacy.chronology.find(entry => entry.kind === 'W');
  delete standalone.groupId;
  standalone.connectionId = 'W1';
  legacy.box.activeWallGroup = null;
  legacy.box.completedWallGroups = [];
  legacy.box.connections.TB1.properties = { fingerWidthMm: 10, isFingerWidthManual: true };
  legacy.box.connections.TB2.properties = { fingerWidthMm: 15, isFingerWidthManual: true };
  const migrated = harness(legacy);
  const snapshot = migrated.projectOwner.getSnapshot();
  openAccepted(migrated.projectOwner, migrated.context, group);
  migrated.context.finishGroup('TB'); // Recompute the fixture's output using both stored values.
  assert.equal(migrated.context.errorMessage, '');
  const updated = migrated.projectOwner.getSnapshot();
  assert.deepEqual(updated.chronology, snapshot.chronology);
  assert.equal(updated.box.connections.TB1.properties.fingerWidthMm, 10);
  assert.equal(updated.box.connections.TB2.properties.fingerWidthMm, 15);
  openAccepted(migrated.projectOwner, migrated.context, group);
  edit(migrated.context, 'TB1', 'TB', { isFingerWidthManual: false });
  migrated.context.finishGroup('TB');
  assert.equal(migrated.context.errorMessage, '');
  const automatic = migrated.projectOwner.getSnapshot();
  assert.equal(automatic.box.connections.TB1.properties.fingerWidthMm, 10);
  assert.equal(automatic.box.connections.TB2.properties.fingerWidthMm, 15);
  const tabs = ['TB1', 'TB2'].map(id => api.getConnectionViewModel(automatic.box.svgModel,
    automatic.box.edgeAssignments, automatic.box.connections[id], automatic.box.panelManager, id => id).displayTabMm);
  assert.notEqual(tabs[0], tabs[1]);
  openAccepted(migrated.projectOwner, migrated.context, standalone);
  migrated.context.finishGroup('W');
  assert.equal(migrated.context.errorMessage, '');
  assert.deepEqual(migrated.projectOwner.getSnapshot().chronology, snapshot.chronology);
});


test('deleting one Slot group keeps the other slot assignments on a shared B edge', () => {
  const { context: c, projectOwner: owner } = newTBHarness();
  const b = edge('b', 0);
  for (const [id, panel, offset] of [['S1','a',5], ['S2','c',15]]) {
    c.startGroup('S');
    edit(c,id,'S',{slotOffsetMm:offset});
    c.assignSelectedLabelToEdge(edge(panel,0)); c.assignSelectedLabelToEdge(b);
    c.finishGroup('S'); assert.equal(c.errorMessage,'');
  }
  const accepted = owner.getSnapshot();
  const group = accepted.chronology.find(entry => entry.kind === 'S');
  const [first, second] = accepted.box.edgeAssignments[b].slotAssignments;
  assert.equal(first.connectionId,'S1'); assert.equal(second.connectionId,'S2');
  const result = c.boxTransactions.deleteConstructionOperation(group.id,c.prepareAppliedGeometry);
  assert.equal(result.outcome,'accepted',result.error?.message);
  const remaining = owner.getSnapshot();
  assert.equal(remaining.box.edgeAssignments[b].slotAssignments[0],second);
  assert.equal(remaining.box.edgeAssignments[b].slotAssignments.length,1);
  assert.ok(remaining.box.generatedGeometrySnapshot.generatedGeometry.some(item => item.operationId === 'operation:S:S2'));
  assert.ok(!remaining.box.generatedGeometrySnapshot.generatedGeometry.some(item => item.operationId === 'operation:S:S1'));
  c.undoLastEdit(); assert.equal(owner.getSnapshot(),accepted);
  c.redoLastEdit(); assert.equal(owner.getSnapshot(),remaining);
});
