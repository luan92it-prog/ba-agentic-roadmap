import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { datumBrand } from '../src/datum-brand.js';
import { datumArticles } from '../src/datum-articles.js';
import { datumArticlesVi } from '../src/datum-articles-vi.js';

test('approved landing is office and inline banking chat, without roadmap or generated imagery',()=>{
 const html=readFileSync('index.html','utf8');
 assert.match(html,/Datum Consulting Studio/);assert.match(html,/Datum Banking Assistant/);assert.match(html,/<canvas id="world"/);
 assert.doesNotMatch(html,/workspace\.html|BA Workspace|BA Roadmap|21 states|Phase A|generated_images/);
 for(const [,file] of html.matchAll(/<img[^>]*src="([^"]+)/g)) {
   assert.ok(Object.values(datumBrand.logo).includes(file));
   assert.ok(existsSync(file));
 }
 for(const label of ['Our Services','Our Solutions','Industries','Success Stories','About Us','Contact Us'])assert.ok(html.includes(label));
});
test('public JavaScript has no BA lifecycle data or internal source metadata',()=>{
 const knowledge=readFileSync('src/banking-content.js','utf8');
 assert.doesNotMatch(knowledge,/\/admin\/|revisionId|sha256|evidenceBlocks/);
 assert.doesNotMatch(readFileSync('src/knowledge.js','utf8'),/data\.js|phases|21 states/);
});

test('official articles are bilingual and retain their corresponding source URLs', () => {
  const ids = Object.keys(datumArticles);
  assert.equal(ids.length, 15);
  assert.deepEqual(Object.keys(datumArticlesVi), ids);
  for (const id of ids) {
    const english = datumArticles[id];
    const vietnamese = datumArticlesVi[id];
    assert.match(english.source, /^https:\/\/datumhq\.com\/en\//);
    assert.equal(vietnamese.source, english.source.replace('/en/', '/vi/'));
    assert.ok(english.sections.length && vietnamese.sections.length);
  }
});
