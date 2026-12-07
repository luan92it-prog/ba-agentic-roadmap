import { phases } from './data.js';

const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g,'d');
export const knowledge = [
 {id:'overview',title:'BA operating model',href:'./workspace.html',text:'The BA lifecycle contains 5 phases and 21 states, from Requirement Gathering to Closure & Continuous Improvement. General BA End-to-End orchestrates entry and exit triggers. BA teams own validation, scope and acceptance.',tags:'lifecycle overview tong quan quy trinh phases states'},
 {id:'discovery',title:'State 01 · AI discovery & internal handoff',href:'./workspace.html#detail',text:'State 01 AI applicability is confirmed for general discovery only; implementation is Planned. The proposed sequence is general Q&A, retrieve relevant existing feature references from the Features Catalog, present an indicative business flow and mockup, then redirect to the internal BA team. Handoff includes business context, feature references, initial flow/mockup and open questions. No Features Catalog is connected in this prototype. Internal BA owns feasibility, detailed clarification, scope decisions and confirmation.',tags:'agent ai gathering thu thap yeu cau handoff ban giao discovery mockup features catalog chatbot'},
 {id:'timeline',title:'Phase A · Proposed implementation timeline',href:'./workspace.html#phaseTimeline',text:`Proposed implementation: ${phases[0].implementation.start} to ${phases[0].implementation.end}. ${phases[0].implementation.milestones.map(m=>`${m.name}: ${m.start}–${m.end}. Deliverable: ${m.deliverable}`).join('\n')} All milestones are Planned, pending BA Lead confirmation.`,tags:'timeline roadmap lich trinh ke hoach phase a implementation milestone thoi gian trien khai'},
 ...phases.flatMap(p=>p.states.map(s=>({id:`state-${s[0]}`,title:`State ${s[0]} · ${s[1]}`,href:`./workspace.html?state=${s[0]}#detail`,text:`${p.name}. Entry: ${s[2]} Inputs: ${s[3].join('; ')}. Activities: ${s[4].join('; ')}. Deliverables: ${s[5].join('; ')}. Exit: ${s[6]} Implementation: Planned. AI applicability: ${s[0]==='01'?'Confirmed for general discovery':'Pending'}.`,tags:s[1]})))
];
const translations = [
 [/thu thap|yeu cau ban dau|bat dau|start|software|product idea|san pham|cloud|transformation|phan mem/, 'gathering discovery inputs objectives context'],
 [/phan tich yeu cau/, 'requirement analysis'],[/kiem thu|testing/, 'test sit uat'],[/uu tien/, 'prioritization'],[/quy trinh|process|automation|tu dong/, 'business process analysis'],[/du lieu|mapping|integration|tich hop/, 'data integration'],[/xac nhan|phe duyet|sign.off/, 'validation approval'],[/handoff|ban giao/, 'handoff development handover']
];
export function retrieve(message, limit = 3) {
 let query = normalize(message);
 for (const [pattern, words] of translations) if (pattern.test(query)) query += ` ${words}`;
 const terms = [...new Set(query.match(/[a-z0-9]+/g)||[])].filter(w=>w.length>2 && !['the','and','for','can','what','with','help','please','minh','cho','toi','nhung','which','should','about'].includes(w));
 const stateNumber = query.match(/(?:state|trang thai)\s*0?(\d{1,2})\b/);
 return knowledge.map(doc=>{
  const title=normalize(doc.title+' '+doc.tags), body=normalize(doc.text);
  let score=terms.reduce((n,w)=>n+(title.includes(w)?4:body.includes(w)?1:0),0);
  if(stateNumber && doc.id===`state-${stateNumber[1].padStart(2,'0')}`) score+=100;
  if(/timeline|milestone|lich trinh|ke hoach|roadmap/.test(query)&&doc.id==='timeline')score+=40;
  if(/handoff|ban giao|mockup|chatbot|agent/.test(query)&&doc.id==='discovery')score+=20;
  return {...doc,score};
 }).filter(d=>d.score>0).sort((a,b)=>b.score-a.score).slice(0,limit);
}
export function referenceAnswer(message) {
 const docs=retrieve(message);
 const vi=/[ăâđêôơưàáảãạèéẻẽẹìíỉĩịòóỏõọùúủũụỳýỷỹỵ]|\b(toi|minh|yeu cau|ke hoach|ban giao|xin chao)\b/i.test(message);
 const hello=/^(hi|hello|hey|chao|xin chao)[! .]*$/.test(normalize(message));
 if(hello)return {mode:'reference',answer:vi?'Chào bạn. Mình có thể tra cứu lifecycle BA, timeline Phase A và đầu vào bàn giao. Bạn muốn tìm nội dung nào?':'Hello. I can look up the BA lifecycle, Phase A timeline and handoff inputs. What would you like to explore?',sources:[]};
 if(!docs.length)return {mode:'reference',answer:vi?'Chưa có tài liệu phù hợp trong knowledge base này. Bạn có thể hỏi về requirement gathering, timeline Phase A hoặc handoff cho BA.':'No matching reference was found in this knowledge base. Try requirement gathering, the Phase A timeline, or an internal BA handoff.',sources:[]};
 const primary=docs[0];
 return {mode:'reference',answer:(vi?'Nội dung tham chiếu từ BA operating model (tài liệu nguồn bằng tiếng Anh):\n\n':'From the BA operating model:\n\n')+primary.title+'\n'+primary.text,sources:docs.map(({id,title,href})=>({id,title,href}))};
}
