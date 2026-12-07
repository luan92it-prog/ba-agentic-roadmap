import { phases } from './data.js';

const all=phases.flatMap(p=>p.states.map(s=>({...s,phase:p.name,implementationStatus:p.implementationStatus || "Planned"})));
const phaseHost=document.getElementById('phases');
const implementation = phases[0].implementation;
document.getElementById('phaseTimeline').innerHTML = `
 <div class="timeline-heading"><div><div class="eyebrow">PHASE A / AI AGENTIC IMPLEMENTATION</div><h2>Implementation timeline</h2></div><span class="timeline-range">${implementation.start} — ${implementation.end}</span></div>
 <p class="timeline-note">Proposed plan · Milestone dates and deliverables require BA Lead confirmation.</p>
 <div class="milestone-grid">${implementation.milestones.map((m,i)=>`<article class="milestone"><span class="milestone-number">0${i+1}</span><h3>${m.name}</h3><div class="milestone-date">${m.start} – ${m.end}</div><p>${m.deliverable}</p><span class="implementation-badge">Planned</span></article>`).join('')}</div>`;
phases.forEach((p, pi) => {
 const section = document.createElement('details');
 section.className = 'phase';
 section.open = false;
 const head = document.createElement('summary');
 head.className = 'phase-head';
 head.innerHTML = `<span class="phase-num">${String.fromCharCode(65 + pi)}</span><span class="phase-heading"><span class="phase-title">${p.name}</span>${p.implementation ? `<span class="phase-duration">${p.implementation.label} · <strong>${p.implementation.start} – ${p.implementation.end}</strong></span>` : ''}</span><span class="implementation-badge">${p.implementationStatus || 'Planned'}</span><span class="phase-toggle" aria-hidden="true"></span>`;
 section.appendChild(head);
 const grid = document.createElement('div');
 grid.className = 'states';
 p.states.forEach(s => {
  const button = document.createElement('button');
  button.className = 'state' + (s[0] === '01' ? ' ai-enabled' : '');
  button.dataset.id = s[0];
  button.innerHTML = `<b>${s[0]}</b><span>${s[1]}</span>`;
  button.addEventListener('click', () => select(s[0], true));
  grid.appendChild(button);
 });
 section.appendChild(grid);
 phaseHost.appendChild(section);
 let motion;
 let expanded = false;
 head.addEventListener('click', event => {
  event.preventDefault();
  expanded = motion ? !expanded : !section.open;
  const from = section.getBoundingClientRect().height;
  if (motion) { motion.onfinish = null; motion.cancel(); }
  section.style.height = '';
  section.open = true;
  section.classList.toggle('is-closing', !expanded);
  const to = expanded ? section.getBoundingClientRect().height :
   head.getBoundingClientRect().height + parseFloat(getComputedStyle(section).paddingTop) +
   parseFloat(getComputedStyle(section).paddingBottom) + 2;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
   section.open = expanded;
   section.classList.remove('is-closing');
   return;
  }
  motion = section.animate([{height: `${from}px`}, {height: `${to}px`}],
   {duration: 300, easing: 'cubic-bezier(.22,1,.36,1)'});
  motion.onfinish = () => {
   section.open = expanded;
   section.classList.remove('is-closing');
   motion = null;
  };
 });
 window.addEventListener('beforeprint', () => {
  if (motion) { motion.onfinish = null; motion.cancel(); motion = null; }
  section.classList.remove('is-closing');
 });
});
const nav=document.getElementById('stateNav');phases.forEach(p=>{const h=document.createElement('div');h.className='nav-phase';h.textContent=p.name;nav.appendChild(h);p.states.forEach(s=>{const b=document.createElement('button');b.className='nav-item';b.dataset.id=s[0];b.textContent=`${s[0]} · ${s[1]}`;b.onclick=()=>select(s[0],true);nav.appendChild(b)})});
function select(id, navigate = false){
 const s=all.find(x=>x[0]===id);
 document.querySelectorAll('[data-id]').forEach(x=>x.classList.toggle('active',x.dataset.id===id));
 const detail=document.getElementById('detail');
 const is01=s[0]==='01';
 const aiWorkflow=is01?`<section class="ai-plan wide" id="ai-mapped-workflow">
   <div class="ai-map-head"><div><div class="ai-kicker">STATE 01 · REQUIREMENT GATHERING</div><h4>AI workflow mapped to BA activities</h4><p>Đây là luồng hỗ trợ nằm bên trong State 01, không phải một quy trình độc lập. Mỗi AI step được nối trực tiếp với BA activity tương ứng.</p></div><span class="ai-chip">AI APPLICABILITY · CONFIRMED</span></div>
   <div class="mapping-legend"><span><i class="dot ai-dot"></i> AI Agent activity</span><span><i class="dot ba-dot"></i> BA-owned activity / decision</span></div>
   <div class="mapped-flow">
    <div class="mapped-row"><div class="ba-anchor"><b>BA 01.01 + 01.04</b><small>Receive request · Understand business objectives</small></div><div class="flow-link">→</div><div class="ai-node"><span class="ai-step-num">1</span><div><strong>General Q&amp;A with BA AI Agent</strong><small>Client asks general questions; Agent provides guided answers about the discovery process and general business capabilities.</small></div></div></div>
    <div class="mapped-row"><div class="ba-anchor"><b>BA 01.03 + 01.04</b><small>Collect existing references · Understand expected outcomes</small></div><div class="flow-link">→</div><div class="ai-node"><span class="ai-step-num">2</span><div><strong>Connect Trigger Knowledge Base (already built)</strong><small>BA AI Agent connects the client to the general Features Catalog and retrieves relevant existing feature information.</small></div></div></div>
    <div class="mapped-row"><div class="ba-anchor"><b>BA 01.04 + 01.06</b><small>Understand outcomes · Clarify initial ambiguity</small></div><div class="flow-link">→</div><div class="ai-node"><span class="ai-step-num">3</span><div><strong>Provide General Business Flow</strong><small>Agent presents a high-level generic business flow based on the general requirement context.</small></div></div></div>
    <div class="mapped-row"><div class="ba-anchor"><b>BA 01.04 + 01.06</b><small>Understand user journey · Clarify initial expectations</small></div><div class="flow-link">→</div><div class="ai-node"><span class="ai-step-num">4</span><div><strong>Provide General Mockup Screen / Screen Flow</strong><small>Agent generates indicative screen concepts or a high-level screen flow to help the client visualize the expected journey.</small></div></div></div>
    <div class="mapped-row handoff-row"><div class="ba-anchor"><b>BA 01.05 + 01.06 + 01.07</b><small>Internal workshop · Detailed clarification · Confirm understanding</small></div><div class="flow-link">→</div><div class="handoff-node"><span class="ai-step-num">5</span><div><strong>Redirect to Internal Team</strong><small>Handoff to the relevant internal BA / project team for detailed, project-specific clarification, feasibility, scope decisions and confirmation.</small></div></div></div>
   </div>
   <div class="ai-handoff"><strong>Boundary / ownership:</strong> AI handles general discovery only. Internal BA / project teams own detailed clarification, validation, scope decisions and confirmed requirements. AI output is reference material, not approved requirements.</div>
   <div class="transition-bridge"><span class="bridge-label">HANDOFF TRIGGER</span><b>Client’s general discovery context + relevant feature references + initial flow / mockup + open questions</b><span class="bridge-arrow">↓</span><span class="bridge-next">Internal BA continues detailed clarification → State 02 · Requirement Analysis</span></div>
  </section>`:`<section class="detail-card wide"><h4>AI Applicability · Pending BA Lead Decision</h4><div class="ai-field">Not assigned yet. AI Agent / Skill mapping and AI-assisted activities will be added only after confirmation.</div></section>`;
 detail.innerHTML=`<div class="detail-top"><h3>${s[0]}. ${s[1]}</h3><span class="tag">${s.phase}</span></div>
 <div class="state-status-strip"><span><small>IMPLEMENTATION</small><b class="implementation-badge">${s.implementationStatus}</b></span><span><small>AI APPLICABILITY</small><b class="applicability-badge ${is01?'confirmed':'pending'}">${is01?'Confirmed':'Pending'}</b></span></div>
 <div class="detail-grid">
  <section class="detail-card wide"><h4>Entry Trigger</h4><p>${s[2]}</p></section>
  <section class="detail-card"><h4>Required Inputs</h4><ul>${s[3].map(x=>`<li>${x}</li>`).join('')}</ul></section>
  <section class="detail-card"><h4>BA Activities · Ordered Steps</h4><ol>${s[4].map((x,i)=>`<li>${x}${is01&&[0,2,3,4,5,6].includes(i)?` <span class="activity-ref">${({0:'AI map: 01.01',2:'AI map: 02',3:'AI map: 01 / 03 / 04',4:'AI handoff: 05',5:'AI map: 03 / 04 / 05',6:'BA confirmation after handoff'})[i]}</span>`:''}</li>`).join('')}</ol></section>
  ${aiWorkflow}
  <section class="detail-card"><h4>Expected Deliverables</h4><ul>${s[5].map(x=>`<li>${x}</li>`).join('')}</ul></section>
  <section class="detail-card"><h4>Exit / Transition Trigger</h4><p>${s[6]}</p>${is01?`<p class="exit-extra"><b>AI handoff makes this trigger actionable:</b> General discovery pack is passed to internal BA; detailed clarification and confirmation are then completed before State 02 starts.</p>`:''}</section>
 </div>`;
 if (navigate) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  detail.setAttribute('tabindex', '-1');
  detail.focus({preventScroll:true});
  detail.scrollIntoView({behavior:reducedMotion ? 'instant' : 'smooth', block:'start'});
  detail.getAnimations().forEach(animation => animation.cancel());
  if (!reducedMotion) detail.animate([
   {outline:'3px solid transparent', outlineOffset:'3px'},
   {outline:'3px solid #398ce8', outlineOffset:'5px', offset:.35},
   {outline:'3px solid transparent', outlineOffset:'8px'}
  ], {duration:1500, easing:'ease-out'});
 }
}
const requestedState = new URLSearchParams(location.search).get('state');
select(all.some(state => state[0] === requestedState) ? requestedState : '01');

// Export a standalone HTML snapshot with inline styles and executable state data.
document.getElementById('exportHtml').addEventListener('click', async () => {
 const button = document.getElementById('exportHtml');
 button.disabled = true;
 try {
  const responses = await Promise.all(['./src/styles.css', './src/data.js', './src/app.js'].map(url => fetch(url)));
  if (responses.some(response => !response.ok)) throw new Error('Export source unavailable');
  const [css, data, app] = await Promise.all(responses.map(response => response.text()));
  const doc = document.documentElement.cloneNode(true);
  doc.querySelectorAll('script, link[rel="stylesheet"], [data-chat-ui]').forEach(node => node.remove());
  doc.querySelector('#phases').replaceChildren();
  doc.querySelector('#stateNav').replaceChildren();
  doc.querySelector('#detail').replaceChildren();
  doc.querySelectorAll('details.phase').forEach(node => node.remove());
  doc.querySelector('#exportHtml').disabled = false;
  // Export is available from localhost; the downloaded document stays standalone.
  doc.querySelector('#exportHtml').remove();
  const style = document.createElement('style');
  style.textContent = css;
  doc.querySelector('head').appendChild(style);
  const script = document.createElement('script');
  const runtime = app.replace(/^import .*?;\s*/m, '').split('// Export a standalone HTML snapshot')[0] + '\n' + app.slice(app.indexOf('// PDF export modes'));
  script.textContent = data.replace('export const phases', 'const phases') + '\n' + runtime;
  doc.querySelector('body').appendChild(script);
  const html = '<!doctype html>\n' + doc.outerHTML;
  const url = URL.createObjectURL(new Blob([html], {type:'text/html;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ba-agentic-roadmap.html';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
 } catch (error) {
  console.error(error);
  alert('Không thể xuất HTML. Vui lòng thử lại khi localhost đang chạy.');
 } finally { button.disabled = false; }
});

// PDF export modes
const printState = new Map();
let printPrepared = false;
document.getElementById('exportPdf').addEventListener('click', () => window.print());
window.addEventListener('beforeprint', () => {
 if (printPrepared) return;
 printPrepared = true;
 const mode = document.getElementById('pdfMode').value;
 document.body.dataset.printMode = mode;
 document.querySelectorAll('details.phase').forEach(phase => {
  printState.set(phase, phase.open);
  phase.open = true;
 });
 const output = document.getElementById('printDetails');
 output.replaceChildren();
 if (mode === 'full') {
  const detail = document.getElementById('detail');
  const original = detail.innerHTML;
  const selected = document.querySelector('.nav-item.active')?.dataset.id || '01';
  all.forEach(state => {
   select(state[0]);
   const page = document.createElement('article');
   page.className = 'print-state detail';
   page.innerHTML = detail.innerHTML;
   output.appendChild(page);
  });
  select(selected);
  detail.innerHTML = original;
 }
});
window.addEventListener('afterprint', () => {
 printState.forEach((open, phase) => { phase.open = open; });
 printState.clear();
 document.getElementById('printDetails').replaceChildren();
 delete document.body.dataset.printMode;
 printPrepared = false;
});
