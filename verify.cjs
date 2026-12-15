const assert = require('node:assert/strict');
const gas = require('./gas-signatures/app');
const bench = require('./sensor-bench/app');
const atlas = require('./founder-atlas/app');
const ledger = require('./program-ledger/app');

const rows = gas.observations();
assert.equal(rows.length, 540);
for (let board=0; board<6; board++) {
  for (const corrected of [false,true]) {
    const matrix = gas.evaluate(rows, board, corrected);
    assert.deepEqual(matrix.map(row=>row.reduce((a,b)=>a+b)), [30,30,30]);
  }
}
assert.equal(bench.measure(10,10,12).code,2048);
assert.equal(bench.measure(10,10,12).volts,1.65);
assert.ok(bench.measure(20,10,10).volts < bench.measure(10,10,10).volts);
assert.equal(atlas.filterResources('PRICING','Validate',false,new Set()).length,1);
assert.equal(atlas.filterResources('','Launch',true,new Set(['cash','pilot'])).length,1);
const report = ledger.reconcile(ledger.examples);
assert.deepEqual([report.total,report.people,report.rows.length],[6,3,4]);
assert.deepEqual(report.rows.find(row=>row[0]==='kai@example.org').slice(2),['Yes','Yes']);
assert.equal(ledger.reconcile([ledger.examples[0]+'\nlea@example.org\tOrientation',ledger.examples[1]]).duplicates,1);
assert.throws(()=>ledger.reconcile(['email\tevent\nbad',ledger.examples[1]]));
assert.ok(ledger.csv([['abc@example.org','=2+2','Yes','No']]).includes("'=2+2"));
console.log('All four project checks passed.');
