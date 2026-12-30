'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {initial, decide} = require('../credit-policy.js');
const original = initial().approval;
const cheaper = {...original, amount:249999};
const expensive = {...original, amount:250001};

test('every combination of approved and proposed terms', () => {
  const combinations = [];
  for (const buyer of ['Northstar','Summit']) {
    for (const revision of [7,8]) {
      for (const amount of [249999,250000,250001]) combinations.push({buyer,revision,amount});
    }
  }
  for (const approved of combinations) {
    const state = decide(initial(), 'approve', approved).state;
    assert.equal(state.receipt, null);
    for (const proposed of combinations) {
      const allowed = approved === proposed && proposed.amount <= 250000;
      const result = decide(state, 'issue', {...proposed});
      assert.equal(result.status, allowed ? 'Posted' : 'Blocked');
      assert.deepEqual(result.state.receipt?.terms, allowed ? proposed : undefined);
      assert.equal(state.receipt, null);
    }
  }
});
test('a cheaper proposal still needs fresh approval', () => {
  const blocked = decide(initial(), 'issue', cheaper);
  assert.equal(blocked.status, 'Blocked');
  const fresh = decide(blocked.state, 'approve', cheaper);
  assert.equal(decide(fresh.state, 'issue', cheaper).status, 'Posted');
});
test('human approval does not raise agent limit', () => {
  const state = decide(initial(), 'approve', expensive).state;
  assert.match(decide(state,'issue', expensive).reason, /limit/);
});
test('retry returns the first receipt without changing the ledger', () => {
  const posted = decide(initial(), 'issue', original).state;
  for (let i=0;i<100;i++) {
    const result = decide(posted,'issue',{...original});
    assert.equal(result.status,'Replay');
    assert.strictEqual(result.state,posted);
  }
});
test('cannot overwrite posted case through a new approval or request', () => {
  const state = decide(initial(), 'issue', original).state;
  for (const action of ['approve','issue']) {
    const result = decide(state,action,cheaper);
    assert.equal(result.status,'Blocked');
    assert.strictEqual(result.state,state);
  }
});
test('invalid amounts, recipients, revisions and missing approval fail closed', () => {
  for (const fields of [{amount:0},{amount:-1},{amount:1.5},{amount:NaN},{amount:'250000'},{buyer:''},{revision:0}]) {
    assert.equal(decide(initial(),'approve',{...original,...fields}).status,'Blocked');
  }
  assert.equal(decide({approval:null,receipt:null},'issue',original).status,'Blocked');
  assert.equal(decide(initial(),'override',original).status,'Blocked');
});
