import test from 'node:test';
import assert from 'node:assert/strict';
import api from '../api/explain-service.mjs';
import health from '../api/health.mjs';
const endpoint='https://uc-care.example/api/explain-service';
const sample={professionalVerifiedNotes:'The drainage line is restricted. Cleaning is recommended; the underlying cause is not confirmed.',problemIdentified:'AC indoor unit has water drainage trouble',recommendedWork:['Inspect drainage line','Clean drainage line'],includedWork:['Inspect drainage line'],additionalWork:['Optional deep cleaning'],question:'',language:'en'};
const request=(body,method='POST')=>new Request(endpoint,{method,headers:{'content-type':'application/json'},body:method==='POST'?JSON.stringify(body):undefined});
const output={plainLanguageExplanation:'The inspection notes describe restricted drainage in the AC, but the underlying cause is not confirmed.',whyWorkMayHelp:'Cleaning the drainage line may allow water to flow more easily.',uncertainties:['Underlying cause is not confirmed'],informationToVerify:['Confirm water flow after cleaning'],questionsToAsk:['What did the inspection find?']};
const originalFetch=globalThis.fetch;
test('health does not expose secrets',async()=>{let resp=await health.fetch(new Request(endpoint));let data=await resp.json();assert.equal(data.ok,true);assert.equal(JSON.stringify(data).includes('secret-test-key'),false)});
test('missing key gives explicit fallback',async()=>{let oldK=process.env.GEMINI_API_KEY;let oldM=process.env.GEMINI_MODEL;delete process.env.GEMINI_API_KEY;delete process.env.GEMINI_MODEL;try{let r=await api.fetch(request(sample));assert.equal(r.status,503);assert.equal((await r.json()).provider,'template')}finally{if(oldK)process.env.GEMINI_API_KEY=oldK;if(oldM)process.env.GEMINI_MODEL=oldM}});
test('invalid request is rejected',async()=>{let r=await api.fetch(request({...sample,professionalVerifiedNotes:''}));assert.equal(r.status,400)});
test('unexpected fields are rejected',async()=>{let r=await api.fetch(request({...sample,customerPAN:'secret'}));assert.equal(r.status,400)});
test('GET works as a safe readiness check',async()=>{let r=await api.fetch(new Request(endpoint));assert.equal(r.status,200);assert.equal((await r.json()).mode,'server-side')});
test('provider valid output passes gating without exposing key',async()=>{let k=process.env.GEMINI_API_KEY,m=process.env.GEMINI_MODEL;process.env.GEMINI_API_KEY='secret-test-key';process.env.GEMINI_MODEL='gemini-test';globalThis.fetch=async(url,opts)=>{assert.match(String(url),/generativelanguage\.googleapis\.com/);assert.equal(opts.headers['x-goog-api-key'],'secret-test-key');return new Response(JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify(output)}]}}]}),{status:200,headers:{'content-type':'application/json'}})};
 try{let r=await api.fetch(request(sample));assert.equal(r.status,200);let v=await r.json();assert.equal(v.provider,'gemini');assert.equal(v.evalGate,'passed_validation_and_grounding_rules');assert.equal(JSON.stringify(v).includes('secret-test-key'),false)}finally{globalThis.fetch=originalFetch;k?process.env.GEMINI_API_KEY=k:delete process.env.GEMINI_API_KEY;m?process.env.GEMINI_MODEL=m:delete process.env.GEMINI_MODEL}
});
test('model hallucinated price fails closed',async()=>{let k=process.env.GEMINI_API_KEY,m=process.env.GEMINI_MODEL;process.env.GEMINI_API_KEY='test-key';process.env.GEMINI_MODEL='gemini-test';globalThis.fetch=async()=>new Response(JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify({...output,plainLanguageExplanation:'The drain line costs ₹900 to replace.'})}]}}]}),{status:200});
 try{let r=await api.fetch(request(sample));assert.equal(r.status,503);assert.equal((await r.json()).provider,'template')}finally{globalThis.fetch=originalFetch;k?process.env.GEMINI_API_KEY=k:delete process.env.GEMINI_API_KEY;m?process.env.GEMINI_MODEL=m:delete process.env.GEMINI_MODEL}
});
test('model ungrounded summary fails closed',async()=>{let k=process.env.GEMINI_API_KEY,m=process.env.GEMINI_MODEL;process.env.GEMINI_API_KEY='test-key';process.env.GEMINI_MODEL='gemini-test';globalThis.fetch=async()=>new Response(JSON.stringify({candidates:[{content:{parts:[{text:JSON.stringify({...output,plainLanguageExplanation:'Your washing machine needs a replacement motor.'})}]}}]}),{status:200});
 try{let r=await api.fetch(request(sample));assert.equal(r.status,503)}finally{globalThis.fetch=originalFetch;k?process.env.GEMINI_API_KEY=k:delete process.env.GEMINI_API_KEY;m?process.env.GEMINI_MODEL=m:delete process.env.GEMINI_MODEL}
});
