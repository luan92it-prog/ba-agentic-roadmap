import { respondBanking, welcomeBanking } from './knowledge.js';
import { chatApiBase } from './config.js';
const messages=document.getElementById('chatMessages'),input=document.getElementById('message'),form=document.getElementById('bankingChat'),send=document.getElementById('sendMessage'),status=document.getElementById('chatStatus');
let language='en',context={},busy=false,history=[];
const base=chatApiBase.replace(/\/$/,'');
const localStatic=!base&&(location.hostname.endsWith('.github.io')||location.protocol==='file:');
let backend=false;
const ready=(async()=>{try{if(localStatic)return;const response=await fetch(`${base}/api/health`,{signal:AbortSignal.timeout(3000)});backend=response.ok;}catch{backend=false;}})();
const text=()=>language==='vi'?{you:'Bạn',source:'Nguồn',busy:'Đang tra cứu nội dung được duyệt…',send:'Gửi',placeholder:'Bạn cần hỗ trợ vấn đề Banking nào hôm nay?',new:'Cuộc trao đổi mới',subtitle:'Tư vấn tổng quan · Theo Knowledge Hub',mode:'Chế độ tham chiếu',foot:'Tư vấn tổng quan. Đội dự án xác nhận phạm vi và yêu cầu.'}:{you:'You',source:'Knowledge Hub',busy:'Looking up approved guidance…',send:'Send',placeholder:'Tell us what you need help with…',new:'New conversation',subtitle:'General guidance from Knowledge Hub',mode:'Reference mode',foot:'General discovery only. Your project team confirms scope and requirements.'};
function updateLabels(){const t=text();send.textContent=t.send;input.placeholder=t.placeholder;document.getElementById('newConversation').textContent=t.new;document.getElementById('assistantSubtitle').textContent=t.subtitle;document.getElementById('assistantMode').textContent=t.mode;document.getElementById('chatFootnote').textContent=t.foot;}
function addMessage(role,content,sources=[]){
 const row=document.createElement('article');row.className=`chat-message ${role}`;
 const author=document.createElement('span');author.textContent=role==='user'?text().you:'Datum Consulting';
 const body=document.createElement('p');body.textContent=content;row.append(author,body);
 for(const source of sources){const ref=document.createElement('a');ref.className='source-label';ref.href='https://baknowledgehub.info/';ref.target='_blank';ref.rel='noopener';ref.textContent=`${text().source} · ${source.title} · ${source.version}`;row.append(ref);}
 messages.append(row);return row;
}
function showChoices(row,choices){
 if(!choices?.length)return;
 const group=document.createElement('div');group.className='chat-choices';group.setAttribute('aria-label',language==='vi'?'Chọn nhu cầu tư vấn':'Choose a banking topic');
 choices.forEach(choice=>{const button=document.createElement('button');button.type='button';button.textContent=choice.label;button.addEventListener('click',()=>submit(choice.label));group.append(button);});row.append(group);
}
function welcome(){const result=welcomeBanking(language);context={};history=[];messages.replaceChildren();showChoices(addMessage('assistant',result.answer),result.choices);updateLabels();status.textContent='';input.value='';}
async function submit(value){
 const question=value.trim();if(!question||busy)return;
 busy=true;send.disabled=true;document.getElementById('languageToggle').disabled=true;input.readOnly=true;status.textContent=text().busy;
 const previousChoices=messages.querySelector('.chat-choices:not([hidden])');if(previousChoices)previousChoices.hidden=true;
 const userRow=addMessage('user',question);history.push({role:'user',content:question});input.value='';input.style.height='43px';messages.scrollTop=messages.scrollHeight;
 try{
  await ready;let result;
  if(backend){const response=await fetch(`${base}/api/chat`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history.slice(-12),context,language}),signal:AbortSignal.timeout(15000)});if(!response.ok)throw Error('Please try again.');result=await response.json();}
  else result=respondBanking(question,context,language);
  context=result.context;history.push({role:'assistant',content:result.answer});showChoices(addMessage('assistant',result.answer,result.sources),result.choices);status.textContent='';
 }catch{history.pop();userRow.remove();if(previousChoices)previousChoices.hidden=false;input.value=question;status.textContent=language==='vi'?'Chưa nhận được phản hồi. Nội dung được giữ lại để gửi lại.':'Unable to get a response. Your question is ready to retry.';}
 finally{busy=false;send.disabled=false;document.getElementById('languageToggle').disabled=false;input.readOnly=false;messages.scrollTop=messages.scrollHeight;}
}
form.addEventListener('submit',event=>{event.preventDefault();submit(input.value);});
input.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.shiftKey&&!event.isComposing){event.preventDefault();submit(input.value);}});
input.addEventListener('input',()=>{input.style.height='43px';input.style.height=Math.min(input.scrollHeight,105)+'px';});
document.getElementById('newConversation').addEventListener('click',()=>{if(busy)return;if(history.length&&!confirm(language==='vi'?'Bắt đầu cuộc trao đổi mới? Nội dung hiện tại sẽ được xóa.':'Start a new conversation? Current messages will be cleared.'))return;welcome();input.focus();});
document.addEventListener('datum:language',event=>{if(busy)return;language=event.detail.language;if(!history.length)welcome();else{updateLabels();status.textContent=language==='vi'?'Các phản hồi tiếp theo sẽ dùng tiếng Việt.':'Future replies will use English.';}});
document.getElementById('focusAssistant').addEventListener('click',()=>{document.getElementById('experience').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});input.focus({preventScroll:true});});
welcome();
