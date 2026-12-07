import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('approved landing is office and inline banking chat, without roadmap or generated imagery',()=>{
 const html=readFileSync('index.html','utf8');
 assert.match(html,/Datum Consulting Studio/);assert.match(html,/Datum Banking Assistant/);assert.match(html,/<canvas id="world"/);
 assert.doesNotMatch(html,/workspace\.html|BA Workspace|BA Roadmap|21 states|Phase A|<img|generated_images/);
 for(const label of ['Our Services','Our Solutions','Industries','Success Stories','About Us','Contact Us'])assert.ok(html.includes(label));
});
test('public JavaScript has no BA lifecycle data or internal source metadata',()=>{
 const knowledge=readFileSync('src/banking-content.js','utf8');
 assert.doesNotMatch(knowledge,/\/admin\/|revisionId|sha256|evidenceBlocks/);
 assert.doesNotMatch(readFileSync('src/knowledge.js','utf8'),/data\.js|phases|21 states/);
});
