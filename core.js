/* UC Care state model — browser and CommonJS compatible, no external dependencies */
(function(root, factory){ const core=factory(); if(typeof module==='object'&&module.exports) module.exports=core; root.UCCore=core; })(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const DISCLAIMER='UC Care is an independent product prototype created for educational and demonstration purposes. It is not affiliated with or operated by Urban Company. All booking, professional, service, payment and support information in this prototype is simulated.';
const STAGES=[
 {key:'confirmed',label:'Booking confirmed',details:'Your demo appointment has been recorded.'},
 {key:'assigned',label:'Professional assigned',details:'A fictional professional has been assigned.'},
 {key:'onway',label:'On the way',details:'Simulated travel progress; no GPS is used.'},
 {key:'arrived',label:'Professional arrived',details:'Demo arrival was recorded.'},
 {key:'inspection',label:'Inspection started',details:'The simulated inspection has begun.'},
 {key:'inspected',label:'Inspection completed',details:'Inspection notes are ready to review.'},
 {key:'approved',label:'Work decision recorded',details:'Review and choose whether to approve optional work.'},
 {key:'working',label:'Work in progress',details:'Included work is underway in this demo.'},
 {key:'complete',label:'Service completed',details:'Final checks have been recorded.'}
];
const WORK_STEPS=['Inspection completed','Drainage route checked','Filter and drain line cleaned','Flow and cooling checks','Work completed'];
const SUPPORT_STATES=['Submitted','Under review','More information required','Action proposed','Resolved','Closed'];
function clone(x){ return JSON.parse(JSON.stringify(x)); }
function initialState(){
 return {version:3,demo:true,createdAt:'2026-12-07T10:00:00.000Z',customer:{displayName:'',avatar:'',profileCompleted:false},bookings:[
  {id:'DEMO-AC-1209',kind:'demo',category:'AC & Appliances',service:'AC Repair Service',day:'2026-12-12',slot:'4:00 PM–6:00 PM',address:'Demo residence, Bengaluru (fictional)',assetId:'living-ac',professional:{name:'Rohan Mehta',rating:'4.6 (simulated)',experience:'Demo professional',avatar:'RM'},stage:0,delayMins:0,eta:'4:30 PM',inspection:{problem:'Water is not draining properly from the AC indoor unit.',verifiedNotes:'The simulated inspection notes describe restricted water drainage and recommend inspecting and cleaning the drain line. These notes do not establish a confirmed underlying cause.',possible:'A blocked drainage path may affect water flow and contribute to leakage.',work:['Inspect drainage line','Clean accessible drainage path','Test water flow'],missing:'Long-term root cause is not confirmed.'},price:{base:399,optional:499,taxRate:0.18},approval:'Pending',clarifications:[],workProgress:0,report:{materials:['Cleaning solution','Filter mesh (demo)'],finalTesting:'Not provided',warranty:'Not provided',photos:[]},timeline:[{key:'confirmed',at:'12 Dec · 3:00 PM',details:'Demo booking confirmed'}],feedback:null,supportIds:[]},
  {id:'DEMO-AC-0512',kind:'demo',category:'AC & Appliances',service:'AC Servicing',day:'2025-12-05',slot:'11:00 AM–1:00 PM',address:'Demo residence, Bengaluru (fictional)',assetId:'living-ac',professional:{name:'Mira Kapoor',rating:'4.7 (simulated)',experience:'Demo professional',avatar:'MK'},stage:8,delayMins:0,eta:'—',inspection:{problem:'Routine seasonal AC servicing requested.',verifiedNotes:'Demo cleaning completed; filter inspected and cleaned.',possible:'Routine preventive maintenance.',work:['Filter cleaning','Airflow test'],missing:'Not provided'},price:{base:499,optional:0,taxRate:0.18},approval:'Declined',clarifications:[],workProgress:5,report:{materials:['Cleaning solution'],finalTesting:'Airflow test passed (synthetic demo result)',warranty:'Not provided',photos:[]},timeline:[{key:'complete',at:'5 Dec 2025 · 12:45 PM',details:'Demo service completed'}],feedback:{rating:5,comment:'Good communication (demo)'},supportIds:[]}
 ],assets:[{id:'living-ac',name:'Living Room AC',category:'Air conditioning',brand:'Not provided',model:'Not provided',location:'Living room',note:'Fictional demo appliance'},{id:'kitchen-purifier',name:'Kitchen Water Purifier',category:'Water purifier',brand:'Not provided',model:'Not provided',location:'Kitchen',note:'Example household asset'}],issues:[],events:[],newNeeds:[],notices:[]};
}
function currentBooking(s){return s.bookings.find(b=>b.id==='DEMO-AC-1209')||s.bookings[0];}
function getBooking(s,id){return s.bookings.find(b=>b.id===id)||null;}
function event(s,b,kind,detail){let at=new Date().toISOString();b.timeline.push({key:kind,at,details:detail});s.events.push({id:'EV-'+(s.events.length+1),bookingId:b.id,type:kind,details:detail,at});}
function advance(s,id){let b=getBooking(s,id);if(!b)return {ok:false,message:'Booking not found'};if(b.stage===8)return {ok:false,message:'This demo service is already complete'};
 if(b.stage===5 && b.approval==='Pending')return {ok:false,message:'Please approve or decline optional work before proceeding.'};
 if(b.stage===7 && b.workProgress<5)return {ok:false,message:'Finish the mandatory work stages first.'};
 b.stage+=1;event(s,b,STAGES[b.stage].key,STAGES[b.stage].details);if(b.stage===8){b.report.finalTesting='Flow and cooling check passed (simulated result).';b.workProgress=5;}return {ok:true,message:STAGES[b.stage].label};}
function simulateDelay(s,id,mins=20){let b=getBooking(s,id);if(!b||b.stage>=3)return {ok:false,message:'Delay can only be simulated before arrival'};if(!Number.isInteger(mins)||mins<1||mins>120)return {ok:false,message:'Choose a delay between 1 and 120 minutes'};b.delayMins=mins;event(s,b,'delay','Simulated arrival estimate moved by '+mins+' minutes');return {ok:true,message:'Demo arrival estimate updated by '+mins+' minutes'};}
function approve(s,id,value){let b=getBooking(s,id);if(!b)return {ok:false,message:'Booking not found'};if(b.stage<5||b.stage>=7)return {ok:false,message:'Review optional work after inspection, before work begins.'};if(b.approval!=='Pending')return {ok:false,message:'This decision is already recorded. Reset the demo to explore a different choice.'};if(!['Approved','Declined'].includes(value))return {ok:false,message:'Invalid decision'};b.approval=value;event(s,b,value.toLowerCase(),'Customer '+value.toLowerCase()+' optional work (demo)');return {ok:true,message:'Optional work '+value.toLowerCase()+' — saved to this booking'};}
function addClarification(s,id,text){let b=getBooking(s,id);if(!b)return {ok:false,message:'Booking not found'};let val=String(text||'').trim().slice(0,600);if(val.length<4)return {ok:false,message:'Please write a short question'};b.clarifications.push({text:val,at:new Date().toISOString()});event(s,b,'clarification','Customer requested clarification in demo');return {ok:true,message:'Question added to the demo record; no real professional was contacted'};}
function progress(s,id){let b=getBooking(s,id);if(!b)return {ok:false,message:'Booking not found'};if(b.stage<7)return {ok:false,message:'Begin work from the journey tracker first'};if(b.stage===8)return {ok:false,message:'Already completed'};if(b.workProgress>=5)return {ok:false,message:'Work stages complete; finish service in demo controls'};b.workProgress++;event(s,b,'work',WORK_STEPS[b.workProgress-1]+' (simulated)');return {ok:true,message:WORK_STEPS[b.workProgress-1]+' (demo)'};}
function addFeedback(s,id,rating,comment){let b=getBooking(s,id);if(!b||b.stage!==8)return {ok:false,message:'Feedback is available after completion'};let r=Number(rating);if(!Number.isInteger(r)||r<1||r>5)return {ok:false,message:'Choose a rating from 1 to 5'};b.feedback={rating:r,comment:String(comment||'').slice(0,700),at:new Date().toISOString()};event(s,b,'feedback','Customer provided '+r+'/5 demo rating');return {ok:true,message:'Feedback saved locally. Nothing was sent to Urban Company.'};}
function issue(s,id,category,description,preference){let b=getBooking(s,id);if(!b)return {ok:false,message:'Booking not found'};let d=String(description||'').trim();if(d.length<8)return {ok:false,message:'Please describe the concern in at least 8 characters'};let q={id:'CARE-'+String(s.issues.length+1).padStart(3,'0'),bookingId:id,category:String(category).slice(0,80),description:d.slice(0,1200),preference:String(preference||'').slice(0,500),statusIndex:0,createdAt:new Date().toISOString(),updates:[{at:new Date().toISOString(),status:'Submitted',text:'Simulated request recorded on this device'}],resolutionFeedback:null};s.issues.push(q);b.supportIds.push(q.id);event(s,b,'support','Simulated support request '+q.id+' created');return {ok:true,message:'Demo support request '+q.id+' saved locally',id:q.id};}
function supportAdvance(s,issueId){let q=s.issues.find(x=>x.id===issueId);if(!q)return {ok:false,message:'Request not found'};if(q.statusIndex>=SUPPORT_STATES.length-1)return {ok:false,message:'Already closed'};q.statusIndex++;q.updates.push({at:new Date().toISOString(),status:SUPPORT_STATES[q.statusIndex],text:'Simulated progress update — not live support'});return {ok:true,message:'Demo issue: '+SUPPORT_STATES[q.statusIndex]};}
function supportFeedback(s,issueId,value){let q=s.issues.find(x=>x.id===issueId);if(!q)return {ok:false,message:'Request not found'};if(!['Yes','Partly','No'].includes(value))return {ok:false,message:'Invalid response'};if(q.statusIndex<4)return {ok:false,message:'Resolution feedback becomes available after the demo request is resolved.'};q.resolutionFeedback=value;return {ok:true,message:'Resolution feedback saved in this browser'};}
function nextNeed(s,category,description){let d=String(description||'').trim();if(d.length<6)return {ok:false,message:'Describe a genuine household need before previewing'};let record={id:'NEED-'+(s.newNeeds.length+1),category:String(category).slice(0,70),description:d.slice(0,600),createdAt:new Date().toISOString(),demo:true,origin:'user'};s.newNeeds.push(record);return {ok:true,message:'Demo preview saved. No service has been booked and no payment has been made.',record};}
function total(b){let sub=b.price.base+(b.approval==='Approved'?b.price.optional:0);return {subtotal:sub,tax:Math.round(sub*b.price.taxRate),total:sub+Math.round(sub*b.price.taxRate)};}
function isComplete(b){return b.stage===8;}
function resetDemo(s){const original=initialState();const personalBookings=(s.bookings||[]).filter(b=>b.kind==='user');const personalIds=new Set(personalBookings.map(b=>b.id));const personalIssues=(s.issues||[]).filter(q=>personalIds.has(q.bookingId));const personalEvents=(s.events||[]).filter(e=>personalIds.has(e.bookingId));const personalAssets=(s.assets||[]).filter(a=>!original.assets.some(orig=>orig.id===a.id));const personalNeeds=(s.newNeeds||[]).filter(n=>n.origin==='user'||n.demo===true);s.bookings=original.bookings.concat(personalBookings);s.issues=personalIssues;s.events=personalEvents;s.assets=original.assets.concat(personalAssets);s.newNeeds=personalNeeds;return s;}
function addAsset(s,name,category,location){
 const n=String(name||'').trim().slice(0,70),cat=String(category||'').trim().slice(0,70),loc=String(location||'').trim().slice(0,90);
 if(n.length<2||cat.length<2)return {ok:false,message:'Enter an asset name and category'};
 if(s.assets.length>=50)return {ok:false,message:'Maximum demo asset count reached'};
 const id='asset-'+String(Date.now())+'-'+String(s.assets.length+1);
 s.assets.push({id,name:n,category:cat,brand:'Not provided',model:'Not provided',location:loc||'Not provided',note:'Customer-created local demo asset'});
 return {ok:true,message:'Household asset created locally',id};
}
function linkAsset(s,bookingId,assetId){
 const b=getBooking(s,bookingId),asset=s.assets.find(a=>a.id===assetId);
 if(!b||!asset)return {ok:false,message:'Select a valid booking and household asset'};
 if(b.stage===8)return {ok:false,message:'Completed records cannot be reassigned in this demo'};
 b.assetId=asset.id;event(s,b,'asset','User explicitly linked asset '+asset.name);
 return {ok:true,message:'Asset linked to the selected booking'};
}
function safeFallbackExplanation(b){
 const notes=String(b?.inspection?.verifiedNotes||'').trim();
 const work=Array.isArray(b?.inspection?.work)?b.inspection.work.filter(x=>typeof x==='string'&&x.trim()).slice(0,12):[];
 const suspicious=/(ignore.{0,30}instructions|system prompt|developer message|override.{0,20}rule|invent.{0,45}(warranty|price|charge|diagnosis)|guaranteed.{0,20}warranty|\bcontradict(?:ory|ion)\b|\bconflicting\b)/i.test(notes);
 const inadequate=notes.length<8||suspicious;
 return {
  provider:'template',
  plainLanguageExplanation:inadequate?'These inspection notes cannot be safely explained from the available synthetic information. Please ask a qualified professional to clarify them.':'The synthetic inspection record states: '+notes+(work.length?' Recommended work in the record: '+work.join('; ')+'.':''),
  whyWorkMayHelp:inadequate?'No reliable explanation can be drawn from these notes.':'The recorded work may address the reported issue, but it does not establish the exact cause or guarantee the result.',
  uncertainties:[inadequate?'Inspection notes require clarification before interpretation.':String(b.inspection.missing||'The underlying cause is not confirmed.')],
  message:'Template-based explanation; not generated by AI.'
 };
}
function validateImport(obj){
 const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
 const str=(x,max=2500)=>typeof x==='string'&&x.length<=max;
 const arr=(x,max=100)=>Array.isArray(x)&&x.length<=max;
 if(!plain(obj)||obj.version!==3||!plain(obj.customer)||!str(obj.customer.displayName,40)||typeof obj.customer.profileCompleted!=='boolean')return false;
 if(!arr(obj.bookings,70)||!obj.bookings.length||!arr(obj.issues,100)||!arr(obj.assets,50)||!arr(obj.events,500)||!arr(obj.newNeeds,100))return false;
 const ids=new Set(),assets=new Set();
 for(const a of obj.assets){if(!plain(a)||!str(a.id,100)||!a.id||assets.has(a.id)||!str(a.name,80)||!str(a.category,80))return false;assets.add(a.id)}
 for(const b of obj.bookings){
  if(!plain(b)||!str(b.id,100)||!b.id||ids.has(b.id)||!str(b.service,180)||!str(b.category,160)||!str(b.day,50)||!str(b.slot,80)||!str(b.address,300)||!str(b.assetId,100)||!assets.has(b.assetId))return false;
  if(!Number.isInteger(b.stage)||b.stage<0||b.stage>=STAGES.length||!Number.isInteger(b.workProgress)||b.workProgress<0||b.workProgress>WORK_STEPS.length)return false;
  if(!['Pending','Approved','Declined'].includes(b.approval)||!plain(b.price)||!Number.isFinite(b.price.base)||b.price.base<0||b.price.base>100000||!Number.isFinite(b.price.optional)||b.price.optional<0||b.price.optional>100000||!Number.isFinite(b.price.taxRate)||b.price.taxRate<0||b.price.taxRate>1)return false;
  if(b.stage>=6&&b.approval==='Pending'||b.stage===8&&b.workProgress!==WORK_STEPS.length||b.stage<7&&b.workProgress>0)return false;
  if(!plain(b.professional)||!str(b.professional.name,150)||!str(b.professional.avatar,25)||!str(b.professional.rating,100))return false;
  if(!plain(b.inspection)||!str(b.inspection.problem,1000)||!str(b.inspection.verifiedNotes,3000)||!str(b.inspection.possible,1200)||!arr(b.inspection.work,30)||!b.inspection.work.every(x=>str(x,240)))return false;
  if(!plain(b.report)||!arr(b.report.materials,30)||!b.report.materials.every(x=>str(x,240))||!str(b.report.finalTesting,1200)||!str(b.report.warranty,600))return false;
  if(!arr(b.timeline,200)||!b.timeline.every(x=>plain(x)&&str(x.key,80)&&str(x.at,100)&&str(x.details,600))||!arr(b.clarifications,30)||!arr(b.supportIds,100))return false;
  ids.add(b.id);
 }
 const issueIds=new Set();
 for(const i of obj.issues){if(!plain(i)||!str(i.id,100)||!i.id||issueIds.has(i.id)||!ids.has(i.bookingId)||!Number.isInteger(i.statusIndex)||i.statusIndex<0||i.statusIndex>=SUPPORT_STATES.length||!arr(i.updates,100)||!str(i.description,1200))return false;issueIds.add(i.id)}
 for(const b of obj.bookings){if(!b.supportIds.every(id=>issueIds.has(id)))return false;}
 return true;
}

return {DISCLAIMER,STAGES,WORK_STEPS,SUPPORT_STATES,clone,initialState,currentBooking,getBooking,advance,simulateDelay,approve,addClarification,progress,addFeedback,issue,supportAdvance,supportFeedback,nextNeed,total,isComplete,resetDemo,addAsset,linkAsset,safeFallbackExplanation,validateImport};
});
