import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { watch, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answerChat, validateMessages } from './lib/chat-service.js';

const root=path.dirname(fileURLToPath(import.meta.url));
// Optional local environment file; secrets never enter the static file allowlist.
try {
 const env=readFileSync(path.join(root,'.env'),'utf8');
 for(const line of env.split(/\r?\n/)) {
  const match=line.match(/^([A-Z][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
  if(match && process.env[match[1]]===undefined) process.env[match[1]]=match[2].replace(/^(['"])(.*)\1$/,'$2');
 }
}catch(error){if(error.code!=='ENOENT')throw error;}
const port=Number(process.env.PORT || 3000),host=process.env.HOST || '127.0.0.1';
const production=process.env.NODE_ENV==='production';
const clients=new Set(),limits=new Map();
const allowedOrigins=new Set((process.env.ALLOWED_ORIGINS||'').split(',').map(s=>s.trim()).filter(Boolean));
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.webp':'image/webp','.avif':'image/avif','.jpeg':'image/jpeg','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2'};
const reload=`<script>const events=new EventSource('/__reload');events.onmessage=()=>location.reload();</script>`;
function json(res,status,body){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(body));}
async function readJson(req){
 const chunks=[];let bytes=0;
 for await (const chunk of req){bytes+=chunk.length;if(bytes>96000){const e=new Error('Request is too large.');e.status=413;throw e;}chunks.push(chunk);}
 try{return JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{const e=new Error('Invalid JSON.');e.status=400;throw e;}
}
const server=http.createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');
 try{
  const url=new URL(req.url,'http://localhost');
  if(url.pathname.startsWith('/api/')){
   const origin=req.headers.origin;
   const sameOrigin=origin && [ `http://${req.headers.host}`,`https://${req.headers.host}` ].includes(origin);
   if(origin && !sameOrigin && !allowedOrigins.has(origin)){json(res,403,{error:'This origin is not allowed.'});return;}
   if(origin && allowedOrigins.has(origin)){res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Vary','Origin');res.setHeader('Access-Control-Allow-Headers','Content-Type');res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS');}
   if(req.method==='OPTIONS'){res.writeHead(204).end();return;}
   if(url.pathname==='/api/health' && req.method==='GET'){json(res,200,{ok:true,mode:'reference',knowledge:'customer-general-banking',aiConfigured:false});return;}
   if(url.pathname!=='/api/chat'){json(res,404,{error:'Not found.'});return;}
   if(req.method!=='POST'){res.setHeader('Allow','POST');json(res,405,{error:'Use POST.'});return;}
   if(!req.headers['content-type']?.startsWith('application/json')){json(res,415,{error:'Use application/json.'});return;}
   const now=Date.now(),ip=req.socket.remoteAddress;
   if(limits.size>5000)for(const [key,value] of limits)if(value.until<now)limits.delete(key);
   const limit=limits.get(ip);
   if(limit && limit.until>now && limit.count>=20){res.setHeader('Retry-After',Math.ceil((limit.until-now)/1000));json(res,429,{error:'Too many questions. Please try again in a few minutes.'});return;}
   limits.set(ip,limit&&limit.until>now?{...limit,count:limit.count+1}:{count:1,until:now+600000});
   const body=await readJson(req);
   let messages;
   try{messages=validateMessages(body.messages);}catch(error){json(res,400,{error:error.message});return;}
   try{json(res,200,await answerChat(messages,{context:body.context,language:body.language}));}catch(error){json(res,error.status||502,{error:error.name==='TimeoutError'?'The AI service timed out. Please try again.':error.status?error.message:'The AI service is unavailable. Please try again later.'});}
   return;
  }
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'}).end();return;}
  if(url.pathname==='/__reload' && !production){res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-cache',Connection:'keep-alive'});res.write(': connected\n\n');clients.add(res);req.on('close',()=>clients.delete(res));return;}
  const relative=decodeURIComponent(url.pathname).replace(/^\/+/, '')||'index.html';
  if(!/^(?:index|detail)\.html$|^src\/[a-zA-Z0-9_-]+\.(js|css)$|^assets\/datum\/[a-zA-Z0-9_-]+\.(png|webp|avif|jpe?g|svg|woff2)$/.test(relative)){res.writeHead(404).end('Not found');return;}
  let body=await readFile(path.join(root,relative));
  if(relative.endsWith('.html')&&!production)body=body.toString().replace('</body>',`${reload}</body>`);
  res.writeHead(200,{'Content-Type':types[path.extname(relative)],'Cache-Control':'no-store'});res.end(req.method==='HEAD'?undefined:body);
 }catch(error){if(!res.headersSent){json(res,error.status||404,{error:error.status?error.message:'Not found.'});}else res.end();}
});
server.requestTimeout=45000;
if(!production){let timer;const refresh=()=>{clearTimeout(timer);timer=setTimeout(()=>clients.forEach(client=>client.write('data: reload\n\n')),120);};watch(path.join(root,'src'),refresh);watch(root,(_,name)=>{if(name==='index.html' || name==='detail.html')refresh();});}
server.listen(port,host,()=>console.log(`Datum Consulting: http://${host}:${port} · Reference mode`));
