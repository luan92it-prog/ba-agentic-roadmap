import { referenceAnswer } from './knowledge.js';
import { chatApiBase } from './config.js';

const mount=document.createElement('div');
mount.dataset.chatUi='';
mount.innerHTML=`
 <button class="chat-launcher" aria-label="Open BA Discovery Agent" aria-expanded="false" aria-controls="chatPanel"><span>✧</span><b>Ask BA Agent</b><i></i></button>
 <section id="chatPanel" class="chat-panel" role="dialog" aria-labelledby="chatTitle" hidden>
  <header class="chat-header"><span class="chat-avatar">✧</span><div><h2 id="chatTitle">BA Discovery Agent</h2><p id="chatMode">Connecting…</p></div><button class="chat-reset" aria-label="Start new conversation" title="New conversation">↻</button><button class="chat-close" aria-label="Close chat">×</button></header>
  <div class="chat-context">Your starting point for business discovery.</div>
  <div class="chat-messages" role="log" aria-live="polite" aria-label="Conversation"></div>
  <div class="chat-suggestions"><button data-question="Help me start requirement gathering. Which inputs should I prepare?">Gather requirements ↗</button><button data-question="Show me the Phase A timeline and deliverables.">Phase A timeline ↗</button><button data-question="What should a handoff to the internal BA team include?">Prepare a handoff ↗</button></div>
  <div class="chat-tools"><button class="chat-download" title="Download a draft discovery brief from this conversation">↓ Discovery brief</button><span id="chatCount">0 messages</span></div>
  <form class="chat-form"><label for="chatInput" class="chat-sr-only">Your question</label><textarea id="chatInput" rows="1" maxlength="3000" placeholder="Tell me what you’re exploring…"></textarea><button type="submit" aria-label="Send message">↑</button></form>
  <p class="chat-boundary">Discovery guidance. Internal BA confirms scope and decisions.</p>
 </section>`;
document.body.appendChild(mount);
const panel=mount.querySelector('.chat-panel'),launcher=mount.querySelector('.chat-launcher'),input=mount.querySelector('textarea'),messages=mount.querySelector('.chat-messages'),form=mount.querySelector('form'),suggestions=mount.querySelector('.chat-suggestions');
const history=[];let busy=false,mode='reference',returnFocus=launcher;
const base=chatApiBase.replace(/\/$/,'');
const hostedStatic=!base && (location.hostname.endsWith('.github.io') || location.protocol === 'file:');
let apiAvailable=false;
async function checkMode(){
 try {
  if(hostedStatic)throw Error('Static hosting');
  const result=await fetch(`${base}/api/health`,{signal:AbortSignal.timeout(4000)});
  if(!result.ok)throw Error('Backend unavailable');
  const status=await result.json();apiAvailable=true;mode=status.aiConfigured?'ai':'reference';
 }catch{apiAvailable=false;mode='reference';}
 mount.querySelector('#chatMode').textContent=mode==='ai'?'AI mode · BA knowledge grounded':'Reference mode · BA knowledge lookup';
}
const ready=checkMode();
function openChat(){returnFocus=document.activeElement;panel.hidden=false;launcher.setAttribute('aria-expanded','true');input.focus();messages.scrollTop=messages.scrollHeight;}
function closeChat(){panel.hidden=true;launcher.setAttribute('aria-expanded','false');(returnFocus?.isConnected?returnFocus:launcher).focus();}
launcher.addEventListener('click',()=>panel.hidden?openChat():closeChat());
mount.querySelector('.chat-close').addEventListener('click',closeChat);
panel.addEventListener('keydown',event=>{if(event.key==='Escape')closeChat();});
document.addEventListener('click',event=>{
 const trigger=event.target.closest('[data-open-chat],[data-chat-prompt]');
 if(trigger){openChat();if(trigger.dataset.chatPrompt)send(trigger.dataset.chatPrompt);}
});
function addMessage(role,text,sources=[]){
 const article=document.createElement('article');article.className=`chat-message ${role}`;
 const label=document.createElement('small');label.textContent=role==='user'?'YOU':'BA AGENT';
 const body=document.createElement('div');body.className='chat-message-text';body.textContent=text;
 article.append(label,body);
 if(sources.length){const refs=document.createElement('div');refs.className='chat-sources';const heading=document.createElement('small');heading.textContent='REFERENCES';refs.appendChild(heading);for(const source of sources){const link=document.createElement('a');link.textContent=source.title+' ↗';link.href=source.href;refs.appendChild(link);}article.appendChild(refs);}
 messages.appendChild(article);messages.scrollTop=messages.scrollHeight;return article;
}
function welcome(){addMessage('assistant','Hello. Let’s bring your idea into focus.\n\nAsk about requirement discovery, the Phase A roadmap or preparing a handoff for your BA team.');}
welcome();
async function send(text){
 text=text.trim();if(!text||busy)return;
 busy=true;input.value='';form.querySelector('button').disabled=true;suggestions.hidden=true;
 addMessage('user',text);history.push({role:'user',content:text});
 const thinking=addMessage('assistant','Finding the right context…');thinking.classList.add('is-thinking');
 try{
  await ready;
  let result;
  if(apiAvailable){
   const response=await fetch(`${base}/api/chat`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history.slice(-12)}),signal:AbortSignal.timeout(40000)});
   if(!response.ok){const failure=await response.json().catch(()=>({}));throw Error(failure.error||'The agent is unavailable. Please try again.');}
   result=await response.json();
  }else result=referenceAnswer(text);
  thinking.remove();addMessage('assistant',result.answer,result.sources);history.push({role:'assistant',content:result.answer});
  mount.querySelector('#chatCount').textContent=`${history.length} messages`;
  if(history.length>=24){history.splice(0,history.length-24);}
 }catch(error){thinking.remove();history.pop();input.value=text;addMessage('assistant',error.name==='TimeoutError'?'The response took too long. Your question is ready to retry.':error.message);}
 finally{busy=false;form.querySelector('button').disabled=false;}
}
form.addEventListener('submit',event=>{event.preventDefault();send(input.value);});
input.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.shiftKey&&!event.isComposing){event.preventDefault();send(input.value);}});
suggestions.addEventListener('click',event=>{const button=event.target.closest('[data-question]');if(button)send(button.dataset.question);});
mount.querySelector('.chat-reset').addEventListener('click',()=>{if(busy)return;history.length=0;messages.replaceChildren();welcome();suggestions.hidden=false;mount.querySelector('#chatCount').textContent='0 messages';input.value='';input.focus();});
mount.querySelector('.chat-download').addEventListener('click',()=>{
 const text=['DRAFT DISCOVERY BRIEF','Status: reference only; internal BA review required.',`Created: ${new Date().toISOString().slice(0,10)}`,'','Conversation excerpts',...history.flatMap(item=>[`${item.role==='user'?'Client context':'Agent guidance'}:`,item.content,'']),'BA review checklist','- Confirm business objectives and success criteria.','- Identify users, stakeholders and impacted systems.','- Confirm scope, constraints, dependencies and open questions.','- Review relevant feature references and indicative flow/mockup.','- Assign an internal BA owner. No scope or feasibility approval is implied.'].join('\n');
 const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='draft-ba-discovery-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
