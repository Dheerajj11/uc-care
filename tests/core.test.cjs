const test=require('node:test');
const assert=require('node:assert/strict');
const C=require('../core.js');

test('demo fixture has connected booking and asset records',()=>{
 let s=C.initialState();assert.equal(s.bookings.length,2);assert.ok(s.assets.some(a=>a.id===s.bookings[0].assetId));assert.equal(C.currentBooking(s).stage,0);assert.ok(C.validateImport(s));
});
test('approval must occur before advancing beyond inspection',()=>{
 let s=C.initialState(),b=C.currentBooking(s);
 for(let i=0;i<5;i++)assert.equal(C.advance(s,b.id).ok,true);
 assert.equal(b.stage,5);
 assert.equal(C.advance(s,b.id).ok,false);
 assert.equal(C.approve(s,b.id,'Approved').ok,true);
 assert.equal(C.advance(s,b.id).ok,true);
 assert.equal(b.stage,6);
 assert.equal(C.advance(s,b.id).ok,true);
 assert.equal(b.stage,7);
 assert.equal(C.advance(s,b.id).ok,false);
 for(let i=0;i<5;i++)assert.equal(C.progress(s,b.id).ok,true);
 assert.equal(C.advance(s,b.id).ok,true);
 assert.equal(b.stage,8);
 assert.match(b.report.finalTesting,/simulated/);
 assert.equal(C.total(b).subtotal,898);
 assert.ok(b.timeline.some(e=>e.key==='approved'));
});
test('declined optional work is never charged',()=>{
 let s=C.initialState(),b=C.currentBooking(s);
 for(let i=0;i<5;i++)C.advance(s,b.id);
 C.approve(s,b.id,'Declined');assert.equal(C.total(b).subtotal,399);
});
test('support request connects to original booking and persists through updates',()=>{
 let s=C.initialState(),b=s.bookings[1];let result=C.issue(s,b.id,'Recurring problem','The synthetic example issue has returned','Review report');
 assert.equal(result.ok,true);assert.equal(s.issues[0].statusIndex,0);
 assert.deepEqual(b.supportIds,[result.id]);C.supportAdvance(s,result.id);
 assert.equal(s.issues[0].statusIndex,1);assert.equal(C.supportFeedback(s,result.id,'Partly').ok,false);
 for(let i=0;i<3;i++)C.supportAdvance(s,result.id);
 assert.equal(C.supportFeedback(s,result.id,'Partly').ok,true);
 assert.equal(s.issues[0].resolutionFeedback,'Partly');
});
test('feedback requires completed booking, and invalid input is rejected',()=>{
 let s=C.initialState();assert.equal(C.addFeedback(s,s.bookings[0].id,5,'okay').ok,false);
 assert.equal(C.addFeedback(s,s.bookings[1].id,5,'helpful').ok,true);
 assert.equal(C.addFeedback(s,s.bookings[1].id,9,'helpful').ok,false);
 assert.equal(C.nextNeed(s,'Cleaning','').ok,false);
 assert.equal(C.nextNeed(s,'Cleaning','Need a proper kitchen clean').ok,true);
});
test('reset restores demonstration but imported data is validated',()=>{
 let s=C.initialState();C.issue(s,s.bookings[1].id,'Other','Synthetic testing issue','');
 C.resetDemo(s);assert.equal(s.issues.length,0);assert.equal(s.bookings[0].stage,0);
 assert.equal(C.validateImport({bookings:[],issues:[],assets:[]}),false);
 assert.equal(C.validateImport(s),true);
 assert.equal(C.validateImport({bookings:[{id:'fake',stage:99,service:'s'}],issues:[],assets:[]}),false);
});
