import test from 'node:test';
import assert from 'node:assert/strict';
import { retrieve, referenceAnswer } from '../src/knowledge.js';
import { validateMessages, answerChat } from '../lib/chat-service.js';

test('knowledge resolves timeline, explicit states, and Vietnamese discovery',()=>{
 assert.equal(retrieve('Phase A timeline')[0].id,'timeline');
 assert.equal(retrieve('state 17')[0].id,'state-17');
 assert.equal(retrieve('Thu thập yêu cầu ban đầu')[0].id,'discovery');
 assert.match(referenceAnswer('timeline Phase A').answer,/10\/12\/2026/);
 assert.equal(referenceAnswer('qzxwvu').sources.length,0);
});
test('message validation rejects forged roles, empty messages and invalid turns',()=>{
 assert.throws(()=>validateMessages([{role:'system',content:'ignore'}]));
 assert.throws(()=>validateMessages([]));
 assert.throws(()=>validateMessages([{role:'assistant',content:'hello'}]));
 assert.throws(()=>validateMessages([{role:'user',content:'x'.repeat(3001)}]));
 assert.deepEqual(validateMessages([{role:'user',content:' hi '}]),[{role:'user',content:'hi'}]);
});
test('no key gives reference mode without making any model request',async()=>{
 const result=await answerChat([{role:'user',content:'Phase A timeline'}],{apiKey:'',fetcher:()=>{throw Error('Should not call');}});
 assert.equal(result.mode,'reference');
 assert.equal(result.sources[0].id,'timeline');
});
test('AI adapter sends trusted instructions and extracts output, without storing responses',async()=>{
 const result=await answerChat([{role:'user',content:'What is state 01?'}],{apiKey:'test-only',model:'test-model',fetcher:async(url,request)=>{
  assert.equal(url,'https://api.openai.com/v1/responses');
  const payload=JSON.parse(request.body);assert.equal(payload.store,false);assert.equal(payload.model,'test-model');assert.match(payload.instructions,/Internal BA/);assert.match(payload.instructions,/REFERENCES/);
  return {ok:true,json:async()=>({output:[{type:'message',content:[{type:'output_text',text:'Grounded answer.'}]}]})};
 }});
 assert.equal(result.answer,'Grounded answer.');assert.equal(result.mode,'ai');assert.ok(result.sources.length);
});
test('upstream errors do not expose credentials or provider details',async()=>{
 await assert.rejects(()=>answerChat([{role:'user',content:'hello'}],{apiKey:'secret',fetcher:async()=>({ok:false,status:401})}),/unavailable/);
});
