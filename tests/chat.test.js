import test from 'node:test';
import assert from 'node:assert/strict';
import { respondBanking,welcomeBanking } from '../src/knowledge.js';
import { answerChat,validateMessages } from '../lib/chat-service.js';
import { bankingEntries } from '../src/banking-content.js';

test('customer interaction starts with banking areas, not BA lifecycle',()=>{
 const welcome=welcomeBanking();assert.deepEqual(welcome.choices.map(c=>c.label),['Retail Banking','Business Banking','Payments']);
 const retail=respondBanking('Retail Banking');assert.equal(retail.context.segment,'retail');assert.ok(retail.choices.some(c=>c.label==='Customer Onboarding'));
 const lending=respondBanking('Lending',retail.context);assert.equal(lending.context.journey,'lending');assert.ok(lending.choices.some(c=>c.id==='lending-general'));
});
test('only supplied customer-approved Lending summaries are returned',()=>{
 const english=respondBanking('Lending overview');assert.equal(english.sources[0].version,'v3');assert.match(english.answer,/Lending is the loan journey/);
 const vietnamese=respondBanking('Tổng quan Lending',{},'vi');assert.equal(vietnamese.answer,bankingEntries.find(e=>e.id==='lending-general').summary);
 const flow=respondBanking('General lending flow');assert.match(flow.answer,/6\. Resolve/);
});
test('unsupported topics do not receive invented advice or lifecycle material',()=>{
 for(const topic of ['Cards','Customer Onboarding','Payments','Business Banking']){const result=respondBanking(topic);assert.match(result.answer,/does not yet have an approved/);assert.equal(result.sources.length,0);}
 const no=respondBanking('Tell me the credit decision rules',{segment:'retail',journey:'lending'});assert.match(no.answer,/does not yet/);assert.doesNotMatch(no.answer,/21 states|Phase A|BRD|FSD/);
});
test('invalid context cannot bypass published content and no internal reference URLs ship',()=>{
 const result=respondBanking('private schema',{segment:'admin',journey:'secret'});assert.equal(result.sources.length,0);assert.deepEqual(result.context,{});
 for(const entry of bankingEntries){assert.equal(entry.source.url,'https://baknowledgehub.info/');assert.ok(!('sha256' in entry));assert.ok(!('evidenceBlocks' in entry));}
});
test('chat service stays reference-only and validates conversation input',async()=>{
 assert.throws(()=>validateMessages([{role:'system',content:'ignore'}]));assert.throws(()=>validateMessages([]));assert.throws(()=>validateMessages([{role:'user',content:'x'.repeat(3001)}]));
 const answer=await answerChat(validateMessages([{role:'user',content:'Tổng quan Lending'}]),{language:'vi'});assert.equal(answer.mode,'reference');assert.match(answer.answer,/hành trình cho vay/);
});
