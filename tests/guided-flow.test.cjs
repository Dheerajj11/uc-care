const test=require('node:test');
const assert=require('node:assert/strict');
const C=require('../core.js');
const ok=r=>assert.equal(r.ok,true,r.message);
test('guided tour uses valid state transitions and completes all records',()=>{
  const s=C.initialState(),b=C.currentBooking(s),id=b.id;
  ok(C.advance(s,id)); // assigned
  ok(C.advance(s,id)); // on way
  ok(C.simulateDelay(s,id,20));
  ok(C.advance(s,id)); // arrived
  ok(C.advance(s,id)); // inspection started
  ok(C.advance(s,id)); // inspection complete
  ok(C.approve(s,id,'Approved'));
  ok(C.advance(s,id)); // approval recorded
  ok(C.advance(s,id)); // work in progress
  for(let i=0;i<5;i++)ok(C.progress(s,id));
  ok(C.advance(s,id));
  ok(C.addFeedback(s,id,5,'Fictional guided demonstration'));
  const incident=C.issue(s,id,'Recurring problem','Synthetic support request for demonstration','Clarification requested');ok(incident);
  for(let i=0;i<4;i++)ok(C.supportAdvance(s,incident.id));
  ok(C.supportFeedback(s,incident.id,'Yes'));
  assert.equal(b.stage,8);assert.equal(b.workProgress,5);assert.equal(b.approval,'Approved');
  assert.equal(s.issues[0].statusIndex,4);assert.ok(C.isComplete(b));assert.ok(C.validateImport(s));
});
test('restarting the demo resets synthetic progress and preserves the name',()=>{
  const s=C.initialState();s.customer.displayName='Alex';s.customer.profileCompleted=true;
  const b=C.currentBooking(s);ok(C.advance(s,b.id));
  C.resetDemo(s);
  assert.equal(C.currentBooking(s).stage,0);
  assert.equal(s.customer.displayName,'Alex');
  assert.equal(s.customer.profileCompleted,true);
});
