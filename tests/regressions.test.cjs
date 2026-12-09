const test=require('node:test');
const assert=require('node:assert/strict');
const C=require('../core.js');
const fresh=()=>C.initialState();
const stepToInspection=s=>{const id=C.currentBooking(s).id;for(let i=0;i<5;i++)assert.equal(C.advance(s,id).ok,true);return id;};
test('work approvals are immutable once recorded, including after work begins',()=>{
 const s=fresh(),id=stepToInspection(s);
 assert.equal(C.approve(s,id,'Approved').ok,true);
 assert.equal(C.approve(s,id,'Declined').ok,false);
 C.advance(s,id);C.advance(s,id);C.progress(s,id);
 assert.equal(C.approve(s,id,'Declined').ok,false);
 assert.equal(C.total(C.getBooking(s,id)).subtotal,898);
});
test('appointment delay accepts sane ranges only before arrival',()=>{
 const s=fresh(),id=C.currentBooking(s).id;
 assert.equal(C.simulateDelay(s,id,20).ok,true);
 for(const val of [0,-1,121,NaN,'20'])assert.equal(C.simulateDelay(s,id,val).ok,false);
 for(let i=0;i<3;i++)C.advance(s,id);
 assert.equal(C.simulateDelay(s,id,20).ok,false);
});
test('resolution feedback requires a resolved ticket',()=>{
 const s=fresh(),id=C.issue(s,s.bookings[1].id,'Other','A simulated service issue').id;
 assert.equal(C.supportFeedback(s,id,'Yes').ok,false);
 for(let i=0;i<4;i++)C.supportAdvance(s,id);
 assert.equal(C.supportFeedback(s,id,'Yes').ok,true);
 assert.equal(s.issues[0].resolutionFeedback,'Yes');
});
test('explicitly created assets are distinct and link only by customer selection',()=>{
 const s=fresh();const b=s.bookings[0];
 const r=C.addAsset(s,'Bedroom AC','Air conditioning','Bedroom');
 assert.equal(r.ok,true);assert.notEqual(r.id,b.assetId);
 assert.equal(b.assetId,'living-ac');
 assert.equal(C.linkAsset(s,b.id,r.id).ok,true);
 assert.equal(b.assetId,r.id);
 assert.equal(C.linkAsset(s,'NOT-BOOKING',r.id).ok,false);
 assert.equal(C.linkAsset(s,s.bookings[1].id,r.id).ok,false);
});
test('reset demo retains customer profile and user-created assets/need previews',()=>{
 const s=fresh();s.customer.displayName='Research Tester';s.customer.profileCompleted=true;
 const asset=C.addAsset(s,'Bedroom AC','Air conditioning','Bedroom');
 C.nextNeed(s,'Home cleaning','Kitchen needs a detailed clean');
 C.advance(s,C.currentBooking(s).id);
 C.resetDemo(s);
 assert.equal(s.bookings[0].stage,0);
 assert.equal(s.customer.displayName,'Research Tester');
 assert.ok(s.assets.some(a=>a.id===asset.id));
 assert.equal(s.newNeeds.length,1);
});
test('import rejects malformed, inconsistent and unsafe reference data',()=>{
 const base=fresh();assert.equal(C.validateImport(base),true);
 for(const mutate of [
  o=>{o.bookings=[];},
  o=>{delete o.customer;},
  o=>{o.bookings[0].assetId='nonexistent';},
  o=>{o.bookings[0].stage=8;},
  o=>{o.bookings[0].stage=7;},
  o=>{o.bookings[0].price.taxRate=400;},
  o=>{delete o.bookings[0].professional;},
  o=>{o.bookings[0].timeline=null;},
  o=>{o.bookings[0].report=null;},
  o=>{o.bookings[1].id=o.bookings[0].id;},
  o=>{o.issues.push({id:'x',bookingId:'unknown',statusIndex:0,updates:[],description:'a'});},
  o=>{o.assets.push({...o.assets[0]});},
 ]) {let bad=C.clone(base);mutate(bad);assert.equal(C.validateImport(bad),false)}
});
test('declined decision cannot be counted as additional charge in finished report state',()=>{
 const s=fresh(),id=stepToInspection(s);
 C.approve(s,id,'Declined');for(let i=0;i<2;i++)C.advance(s,id);
 for(let i=0;i<5;i++)C.progress(s,id);
 C.advance(s,id);const b=C.getBooking(s,id);
 assert.equal(b.stage,8);assert.equal(b.approval,'Declined');assert.equal(C.total(b).subtotal,b.price.base);
 assert.equal(C.validateImport(s),true);
});
test('no booking or payment is triggered when previewing a genuine need',()=>{
 const s=fresh();const initial=s.bookings.length;
 assert.equal(C.nextNeed(s,'Plumbing','Bathroom sink is dripping').ok,true);
 assert.equal(s.bookings.length,initial);
 assert.equal(s.newNeeds[0].origin,'user');
});
