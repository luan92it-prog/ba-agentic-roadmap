import { respondBanking } from '../src/knowledge.js';
export function validateMessages(value){
 if(!Array.isArray(value)||!value.length||value.length>12)throw Error('Send between 1 and 12 messages.');
 if(value.some(m=>!m||!['user','assistant'].includes(m.role)||typeof m.content!=='string'||!m.content.trim()||m.content.length>(m.role==='user'?3000:12000)))throw Error('Invalid message format or length.');
 if(value.at(-1).role!=='user')throw Error('The last message must be a user question.');
 return value.map(({role,content})=>({role,content:content.trim()}));
}
// Only packaged customer-general summaries may leave this service.
// Office characters are visual simulations; they neither call tools nor change conversation data.
export async function answerChat(messages,{context={},language='en'}={}){
 return respondBanking(messages.at(-1).content,context,language);
}
