import { createOfficeSimulation } from './office-motion.js';
import { vietnamese } from './site-locale.js';

(()=>{
const canvas=document.getElementById('world'),gl=canvas.getContext('webgl',{antialias:true,alpha:true});if(!gl){document.getElementById('officeFallback').hidden=false;canvas.hidden=true;document.querySelector('.office-controls').hidden=true;document.querySelector('.office-footer').hidden=true;return;}
const vs=`attribute vec3 p;attribute vec3 n;uniform mat4 vp;uniform vec3 offset;uniform vec3 tint;uniform float yaw;uniform float pitch;varying vec3 col;void main(){float c=cos(yaw),s=sin(yaw),cp=cos(pitch),sp=sin(pitch);mat3 rot=mat3(c,0.,-s,0.,1.,0.,s,0.,c)*mat3(1.,0.,0.,0.,cp,sp,0.,-sp,cp);vec3 normal=rot*n;float light=.58+.42*max(dot(normal,normalize(vec3(-.5,1.,.7))),0.);col=tint*light;gl_Position=vp*vec4(rot*p+offset,1.);}`;
const fs=`precision mediump float;varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}`;
function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}let program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vs));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);gl.useProgram(program);
let loc={};for(let k of ['vp','offset','tint','yaw','pitch'])loc[k]=gl.getUniformLocation(program,k);let pLoc=gl.getAttribLocation(program,'p'),nLoc=gl.getAttribLocation(program,'n');
function mesh(vertices){let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);return {b,count:vertices.length/6};}
let v=[];function tri(a,b,c,normal){for(let q of [a,b,c])v.push(...q,...normal);}for(let [normal,axis,u,w] of [[[1,0,0],0,1,2],[[-1,0,0],0,2,1],[[0,1,0],1,2,0],[[0,-1,0],1,0,2],[[0,0,1],2,0,1],[[0,0,-1],2,1,0]]){let a=[];for(let [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]]){let q=[0,0,0];q[axis]=normal[axis]*.5;q[u]=i*.5;q[w]=j*.5;a.push(q);}tri(a[0],a[1],a[2],normal);tri(a[0],a[2],a[3],normal);}const cube=mesh(v);
function sphereMesh(){v=[];for(let i=0;i<10;i++)for(let j=0;j<16;j++){function point(a,b){let lat=a*Math.PI/10,lon=b*Math.PI*2/16;return [Math.sin(lat)*Math.cos(lon)*.5,Math.cos(lat)*.5,Math.sin(lat)*Math.sin(lon)*.5]}let a=point(i,j),b=point(i+1,j),c=point(i+1,j+1),d=point(i,j+1);let norm=a.map((x,k)=>(x+b[k]+c[k])*2/3);tri(a,b,c,norm);tri(a,c,d,norm);}return mesh(v)}const ball=sphereMesh();
// Scale is applied on the CPU to keep mesh lighting independent of dimensions.
const cache=new Map();function shape(base,sx,sy,sz){let key=[base===cube?'c':'s',sx,sy,sz].join();if(cache.has(key))return cache.get(key);gl.bindBuffer(gl.ARRAY_BUFFER,base.b);let data;if(base===cube){data=[];for(let [normal,axis,u,w] of [[[1,0,0],0,1,2],[[-1,0,0],0,2,1],[[0,1,0],1,2,0],[[0,-1,0],1,0,2],[[0,0,1],2,0,1],[[0,0,-1],2,1,0]]){let a=[];for(let [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]]){let q=[0,0,0];q[axis]=normal[axis]*.5;q[u]=i*.5;q[w]=j*.5;a.push(q);}for(let q of [a[0],a[1],a[2],a[0],a[2],a[3]])data.push(q[0]*sx,q[1]*sy,q[2]*sz,...normal);}}else{data=[];for(let i=0;i<10;i++)for(let j=0;j<16;j++){let pt=(a,b)=>{let t=a*Math.PI/10,l=b*Math.PI*2/16;return [Math.sin(t)*Math.cos(l)*.5,Math.cos(t)*.5,Math.sin(t)*Math.sin(l)*.5]};let a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1);for(let q of [a,b,c,a,c,d])data.push(q[0]*sx,q[1]*sy,q[2]*sz,q[0]*2,q[1]*2,q[2]*2);}}let m=mesh(data);cache.set(key,m);return m;}
let objects=[];function color(hex){return hex.match(/\w\w/g).map(x=>parseInt(x,16)/255)}function box(x,y,z,w,h,d,c){objects.push({x,y,z,m:shape(cube,w,h,d),c:color(c),yaw:0});}function orb(x,y,z,w,h,d,c){objects.push({x,y,z,m:shape(ball,w,h,d),c:color(c),yaw:0});}
// A fully modelled miniature office: raised plinth, open walls, workstations and furniture.
box(0,-.35,0,18,.6,13,'172c4c');box(0,-.02,0,17.7,.12,12.7,'7997ae');box(0,.06,0,17.4,.08,12.4,'b8cbd2');for(let x=-8;x<=8;x+=1)box(x,.108,0,.015,.005,12,'9ab4c2');for(let z=-6;z<=6;z+=1)box(0,.108,z,17,.005,.015,'9ab4c2');
box(0,1.65,-6.2,17.6,3.1,.22,'e7e9e3');box(-8.7,1.65,-1.4,.22,3.1,9.8,'e9eae4');box(0,3.25,-6.2,17.8,.14,.35,'252a2b');box(-8.7,3.25,-1.4,.35,.14,9.8,'252a2b');
// Photo reference: white shell, black framed meeting rooms, frosted glass and an exposed charcoal ceiling.
box(0,1.65,-6.2,17.6,3.1,.25,'e7e9e3');
box(-8.7,1.65,-1.4,.25,3.1,9.8,'e9eae4');
box(0,3.25,-6.2,17.8,.18,.4,'252a2b');box(-8.7,3.25,-1.4,.4,.18,9.8,'252a2b');
for(const [left,right] of [[-5.6,-1.9],[-1.7,2],[2.2,7.9]]){
 const mid=(left+right)/2,w=right-left;
 box(mid,1.7,-5.98,w,2.8,.06,'abc3c3');
 box(mid,1.2,-5.91,w,1.15,.045,'d4dfda');
 box(mid,2.45,-5.91,w,.5,.025,'bed1cb');
 for(const x of [left,right])box(x,1.7,-5.82,.09,2.9,.13,'202729');
 for(const y of [.28,3.1])box(mid,y,-5.82,w,.09,.13,'202729');
 // Meeting-room door, black jambs and narrow handle.
 const door=right-.65;box(door,1.7,-5.78,.065,2.8,.1,'202729');box(door+.24,1.5,-5.72,.04,.45,.05,'596361');
 box(mid,2.45,-6.01,w-.3,.035,.04,'fff4d5');
}
// Cutaway ceiling rails keep the office visible from above.
for(const x of [-5,0,5]){box(x,3.35,-5.5,.11,.13,1.25,'22282b');box(x,3.27,-5.25,.07,.045,.7,'fff5de');}
box(-7.3,2.1,-5.83,2.35,1.35,.11,'f4f2e8');
box(-7.3,2.1,-5.74,2.2,1.2,.035,'e8efe9');
// Neutral stone floor and warm daylight; Datum blue remains an accent.
box(-3,.185,1,6.8,.035,7.3,'b7bcba');box(4.7,.18,-.2,6,.035,8.7,'c0c3bf');
function desk(x,z,enabled){box(x,1.12,z,3.1,.18,1.4,enabled?'d8bc8b':'d8bc8b');for(let dx of [-1.2,1.2])box(x+dx,.55,z,.12,1.1,1.05,'303738');box(x,1.67,z-.34,1.22,.74,.1,'15243e');box(x,1.68,z-.275,1.07,.59,.025,enabled?'719ce4':'62758d');box(x,1.3,z-.35,.09,.32,.08,'263d55');box(x,1.22,z-.28,.55,.04,.35,'263d55');box(x,1.24,z+.35,.85,.035,.27,'3b5270');box(x+.72,1.24,z+.36,.15,.045,.2,'233b55');box(x+.99,1.36,z+.1,.19,.27,.19,'edf6e6');box(x, .88,z+1.12,.8,.15,.8,'243c5b');box(x,1.19,z+1.43,.85,.7,.13,'303738');box(x,.3,z+1.12,.1,.55,.1,'283c53');box(x,.15,z+1.12,.85,.08,.7,'283c53');}
const desks=[[-4.5,-3.5],[-.5,-3.5],[4,-3.5],[-4.5,.7],[-.5,.7],[4,.7]];
for(const [x,z] of desks){desk(x,z,true);box(x,1.53,z-.61,3.08,.72,.055,'373e40');for(let i=0;i<4;i++)box(x+.95,1.24+i*.04,z+.2,.37,.03,.29,'f5f1e8');}
// Datum blue accents, collaboration bench, presentation screen and document station.
box(6.95,1.4,-1.4,1.1,2.6,.65,'e7edf6');box(6.95,2,-1.03,.85,.8,.04,'315be0');
box(6.95,1.2,-1.03,.85,.45,.04,'b7caed');
box(5.2,.6,4.7,3.2,.8,.8,'315be0');box(5.2,1.1,5.02,3.2,.7,.2,'1b3464');
box(2.4,.7,4.7,.9,1.1,.8,'e9eff9');box(2.4,1.28,4.7,.95,.1,.85,'7899d2');
for(let i=0;i<4;i++)box(2.4,1.36+i*.045,4.7,.55,.035,.4,'ffffff');
// Knowledge shelves, meeting table and whiteboard.
box(-7.8,1.4,-2,1.05,2.6,3.1,'e0d6c0');for(let y of [.4,1.2,2]){box(-7.7,y,-2,1.1,.09,3.1,'53718b');for(let z=-3.2;z<-.7;z+=.24)box(-7.65,y+.29,z,.72,.48,.16,['315cd4','64c6c9','e8a775','99b7d8'][Math.floor((z+4)*5)%4]);}
box(-8.5,1.9,1.1,.12,1.5,2.7,'e6f1ef');for(let z=.2;z<2.2;z+=.6)for(let y of [1.6,2.05])box(-8.41,y,z,.025,.22,.38,y===1.6?'8cac99':'d4b578');
box(-3.5,.88,4.3,3.4,.18,1.5,'d8bc8b');for(let x of [-4.7,-2.3])box(x,.45,4.3,.15,.8,1,'37526c');
function plant(x,z){box(x,.36,z,.65,.65,.65,'e3d9ca');box(x,.9,z,.08,.8,.08,'3f6a56');for(let i=0;i<7;i++)orb(x+Math.sin(i*2)*.25,1.05+i*.08,z+Math.cos(i*2)*.23,.45,.7,.4,i%2?'398b79':'57b097');}plant(-7,4.8);plant(7.7,-5);plant(.7,-4.8);plant(7.8,4.8);
// White plant troughs and broad leaves echo the greenery beside the desks in the reference.
for(const [x,z] of [[8.35,-2.9],[8.35,.1],[8.35,3.1]]){
 box(x,.48,z,.55,.75,2.2,'f3f1e8');
 for(let n=0;n<5;n++){const zz=z-.8+n*.4;box(x,.98,zz,.025,.65,.025,'53784d');for(let side of [-1,1]){orb(x+side*.16,1.15+(n%2)*.18,zz,.42,.19,.42,n%2?'668c62':'8da578');}}
}
// Two additional seats at the collaboration table.
for(const x of [-4.5,-2.5]){box(x,.88,5.42,.75,.13,.72,'283644');box(x,1.18,5.78,.78,.63,.1,'34434e');box(x,.31,5.42,.08,.55,.08,'26333c');}
// Water station.
box(-6.3,.73,-4.9,.72,1.3,.65,'e8eef8');box(-6.3,1.62,-4.9,.48,.55,.48,'93bfdf');box(-6.3,1.08,-4.55,.35,.18,.06,'355a8a');
const homes=[...desks.map(([x,z])=>[x,z+1.12]),[-4.5,5.42],[-2.5,5.42]];
const roles=vietnamese
 ? ['Chiến lược bán lẻ','Ngân hàng số','Giải pháp SME','Tư vấn doanh nghiệp','Thiết kế hành trình','Dữ liệu và tích hợp','Nghiên cứu ngân hàng','Tư vấn giải pháp']
 : ['Retail strategy','Digital banking','SME solutions','Enterprise advisory','Journey design','Data & integration','Banking research','Solution consulting'];
const suits=['263b59','414b58','304359','505764','293b50','3c4658','293c4f','485363'];
const skins=['d9ab89','c59271','e1b392','c98f6f','e3ba99','b98263','d4a684','cfa07e'];
const hairs=['282b31','41302c','302d30','5e4635','292b30','44392e','30363b','4c3c33'];
const simulation=createOfficeSimulation(homes);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');simulation.paused=reduced.matches;
const setPause=(paused)=>{simulation.paused=paused;const button=document.getElementById('pauseActivity');button.textContent=vietnamese?(paused?'Tiếp tục':'Tạm dừng'):(paused?'Resume activity':'Pause activity');button.setAttribute('aria-pressed',String(paused));};
setPause(reduced.matches);document.getElementById('pauseActivity').onclick=()=>setPause(!simulation.paused);reduced.addEventListener('change',event=>setPause(event.matches));
let selected=-1;
const rigs=homes.map((home,index)=>{
 const pieces=[];
 const add=(type,position,size,tint,part='body',extra={})=>pieces.push({m:shape(type==='box'?cube:ball,...size),c:color(tint),position,part,...extra});
 // Proportions are restrained; tailored jacket, white shirt, lapels and leather shoes.
 add('box',[0,1.41,0],[.57,.59,.33],suits[index]);
 add('sphere',[0,1.66,0],[.60,.18,.32],suits[index]);
 add('box',[0,1.45,-.175],[.17,.47,.025],'edf0ed');
 add('box',[-.14,1.48,-.19],[.105,.40,.025],suits[index]);
 add('box',[.14,1.48,-.19],[.105,.40,.025],suits[index]);
 add('box',[0,1.44,-.199],[.044,.31,.018],index%2?'49627d':'26364a');
 add('box',[.18,1.52,-.186],[.075,.025,.022],'dce3eb');
 for(const y of [1.29,1.35])add('sphere',[.045,y,-.184],[.022,.022,.012],'8b97a2');
 add('sphere',[0,1.91,0],[.46,.53,.43],skins[index],'head');
 add('sphere',[0,2.115,.025],[.475,.23,.44],hairs[index],'head');
 add('box',[0,2.04,.18],[.43,.20,.075],hairs[index],'head');
 for(const side of [-1,1]){
  add('sphere',[side*.23,1.92,0],[.065,.11,.09],skins[index],'head');
  add('sphere',[side*.103,1.94,-.207],[.031,.039,.018],'343840','head');
  add('box',[side*.103,1.99,-.206],[.065,.015,.012],hairs[index],'head');
  add('box',[side*.16,1.06,0],[.25,.22,.32],suits[index],'hips');
  add('box',[side*.17,.76,-.17],[.23,.48,.25],suits[index],'thigh',{side});
  add('box',[side*.17,.48,-.42],[.22,.48,.24],suits[index],'shin',{side});
  add('box',[side*.17,.20,-.53],[.24,.16,.42],index%3?'292b30':'42352d','shoe',{side});
  add('sphere',[side*.365,1.37,-.08],[.20,.40,.23],suits[index],'upperarm',{side});
  add('sphere',[side*.365,1.225,-.32],[.185,.18,.39],suits[index],'forearm',{side});
  add('sphere',[side*.365,1.235,-.55],[.145,.10,.19],skins[index],'hand',{side});
 }
 add('sphere',[0,1.875,-.226],[.06,.085,.07],skins[index],'head');
 add('box',[0,1.80,-.205],[.085,.012,.012],'9d665b','head');
 return pieces;
});
function sub(a,b){return a.map((x,i)=>x-b[i]);}function norm(a){let l=Math.hypot(...a)||1;return a.map(x=>x/l);}function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}function dot(a,b){return a.reduce((sum,x,i)=>sum+x*b[i],0);}function mul(a,b){let out=Array(16).fill(0);for(let j=0;j<4;j++)for(let i=0;i<4;i++)for(let k=0;k<4;k++)out[j*4+i]+=a[k*4+i]*b[j*4+k];return out;}
const initialDistance=24.5;
let az=.68,el=.71,dist=initialDistance,drag=false,lastX=0,lastY=0,moved=0,vp=[];
const target=[0,.45,0],stage=document.querySelector('.office-stage');
const signs=[{text:'Datum',sub:'Consulting',x:-7.3,y:2.3,z:-5.65,brand:true},{text:'Caring',x:-3.7,y:1.5,z:-5.68},{text:'Sharing',x:.1,y:1.5,z:-5.68},{text:'Board Room',x:5,y:1.5,z:-5.68}].map(sign=>{const el=document.createElement('div');el.className='room-sign'+(sign.brand?' datum-wall-logo':'');el.textContent=sign.text;if(sign.sub){const small=document.createElement('small');small.textContent=sign.sub;el.append(small);}document.getElementById('labels').append(el);return {...sign,el};});
const tooltip=document.createElement('button');tooltip.className='map-label';tooltip.hidden=true;tooltip.type='button';tooltip.innerHTML='<b></b><small></small>';tooltip.onclick=()=>{selected=-1;};document.getElementById('labels').append(tooltip);
const roster=document.getElementById('teamRoster');
roles.forEach((role,index)=>{const button=document.createElement('button');button.type='button';button.textContent=role;button.onclick=()=>{selected=index;roster.hidden=true;document.getElementById('teamToggle').setAttribute('aria-expanded','false');};roster.append(button);});
document.getElementById('teamToggle').onclick=event=>{roster.hidden=!roster.hidden;event.currentTarget.setAttribute('aria-expanded',String(!roster.hidden));};
function project(x,y,z){const input=[x,y,z,1],q=[0,0,0,0];for(let i=0;i<4;i++)for(let j=0;j<4;j++)q[i]+=vp[j*4+i]*input[j];return [(q[0]/q[3]*.5+.5)*canvas.clientWidth,(-q[1]/q[3]*.5+.5)*canvas.clientHeight];}
function draw(object){gl.bindBuffer(gl.ARRAY_BUFFER,object.m.b);gl.enableVertexAttribArray(pLoc);gl.enableVertexAttribArray(nLoc);gl.vertexAttribPointer(pLoc,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(nLoc,3,gl.FLOAT,false,24,12);gl.uniform3f(loc.offset,object.x,object.y,object.z);gl.uniform3fv(loc.tint,object.c);gl.uniform1f(loc.yaw,object.yaw||0);gl.uniform1f(loc.pitch,object.pitch||0);gl.drawArrays(gl.TRIANGLES,0,object.m.count);}
let last=0,visible=true,seconds=0,frame=0;
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;},{threshold:0}).observe(canvas);
function render(t){
 requestAnimationFrame(render);const dt=Math.min(.05,Math.max(0,(t-last)/1000));last=t;
 const width=canvas.clientWidth,height=canvas.clientHeight;if(!width||!height||!visible||document.hidden)return;
 simulation.step(dt);if(!simulation.paused)seconds+=dt;
 const ratio=Math.min(devicePixelRatio||1,1.75,Math.sqrt(2500000/(width*height))),w=Math.round(width*ratio),h=Math.round(height*ratio);
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
 gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);
 const eye=[Math.sin(az)*Math.cos(el)*dist,Math.sin(el)*dist,Math.cos(az)*Math.cos(el)*dist],f=norm(sub(eye,target)),r=norm(cross([0,1,0],f)),u=cross(f,r),view=[r[0],u[0],f[0],0,r[1],u[1],f[1],0,r[2],u[2],f[2],0,-dot(r,eye),-dot(u,eye),-dot(f,eye),1];
 const aspect=w/h,size=dist*.38*Math.max(1,1.27/aspect),projection=[1/(size*aspect),0,0,0,0,1/size,0,0,0,0,-2/100,0,0,0,-1,1];vp=mul(projection,view);gl.uniformMatrix4fv(loc.vp,false,new Float32Array(vp));
 for(const object of objects)draw(object);
 simulation.actors.forEach((actor,index)=>{
  const pose=actor.pose,walking=['out','back'].includes(actor.stage)&&actor.speed>.05,gait=Math.sin(actor.stride),breath=Math.sin(seconds*1.5+index)*.006;
  const activity=actor.stage==='activity'?actor.destination.id:'';
  for(const part of rigs[index]){
   let [x,y,z]=part.position,pitch=0;
   if(['body','head'].includes(part.part))y+=pose*.18+breath;
   if(part.part==='hips')y+=pose*.12;
   if(['thigh','shin','shoe'].includes(part.part)){
    const side=part.side,angle=(1-pose)*.95+(walking?gait*side*.37:0),hip=1.04+pose*.15,kneeY=hip-.48*Math.cos(angle),kneeZ=-.48*Math.sin(angle);
    const lower=walking?angle*.65-Math.max(0,gait*side)*.15:0;
    if(part.part==='thigh'){y=hip-.24*Math.cos(angle);z=-.24*Math.sin(angle);pitch=angle;}
    if(part.part==='shin'){y=kneeY-.24*Math.cos(lower);z=kneeZ-.24*Math.sin(lower);pitch=lower;}
    if(part.part==='shoe'){y=kneeY-.48*Math.cos(lower)-.04;z=kneeZ-.48*Math.sin(lower)-.1;pitch=lower*.3;}
   }
   if(['upperarm','forearm','hand'].includes(part.part)){
    const side=part.side,swing=walking?gait*-side*.18:0;
    if(part.part==='upperarm'){y+=pose*.12;z=z*(1-pose)+swing*.5;pitch=swing;}
    if(part.part==='forearm'){y=y*(1-pose)+1.21*pose;z=z*(1-pose)+swing;pitch=pose*Math.PI/2+swing;}
    if(part.part==='hand'){y=y*(1-pose)+1.03*pose;z=z*(1-pose)+swing*1.4;}
    if(!pose&&part.part==='hand')y+=Math.sin(seconds*12+side*2+index)*.012;
    if(activity==='whiteboard'&&side===1){y+=part.part==='hand'?.78:part.part==='forearm'?.48:.1;z-=.2;}
    if(['discussion','presentation'].includes(activity)&&side===1){y+=(.12+Math.sin(seconds*2.3)*.045)*(part.part==='upperarm'?.3:1);z-=.13;}
    if(activity==='water'&&side===1){y+=part.part==='hand'?.67:part.part==='forearm'?.4:.06;z-=.17;}
   }
   if(walking)y+=Math.sin(actor.stride*2)*.014;
   const yaw=actor.heading;
   draw({...part,x:actor.x+Math.cos(yaw)*x+Math.sin(yaw)*z,y,z:actor.z-Math.sin(yaw)*x+Math.cos(yaw)*z,yaw,pitch});
  }
 });
 for(const sign of signs){const [x,y]=project(sign.x,sign.y,sign.z);sign.el.style.left=x+'px';sign.el.style.top=y+'px';sign.el.style.fontSize=(sign.brand?Math.max(11,width*.023):Math.max(8,width*.0115))+'px';sign.el.hidden=x<0||x>width||y<0||y>height;}
 if(selected>=0){const actor=simulation.actors[selected],[x,y]=project(actor.x,2.7,actor.z);tooltip.hidden=false;tooltip.style.left=Math.max(90,Math.min(width-90,x))+'px';tooltip.style.top=Math.max(55,y)+'px';tooltip.querySelector('b').textContent=roles[selected];tooltip.querySelector('small').textContent='Simulation · '+actor.activity;}else tooltip.hidden=true;
 if(frame++%60===0)window.datumOfficeSimulation={count:8,paused:simulation.paused,actors:simulation.actors.map(actor=>({role:roles[actor.id],x:actor.x,z:actor.z,activity:actor.activity,stage:actor.stage}))};
}
requestAnimationFrame(render);
canvas.addEventListener('pointerdown',event=>{drag=true;moved=0;lastX=event.clientX;lastY=event.clientY;canvas.setPointerCapture(event.pointerId);});
canvas.addEventListener('pointermove',event=>{if(!drag)return;const dx=event.clientX-lastX,dy=event.clientY-lastY;moved+=Math.abs(dx)+Math.abs(dy);az-=dx*.005;el=Math.max(.4,Math.min(1.1,el+dy*.004));lastX=event.clientX;lastY=event.clientY;});
canvas.addEventListener('pointerup',event=>{drag=false;if(moved>8)return;const rect=canvas.getBoundingClientRect();let nearest=-1,distance=40;simulation.actors.forEach(actor=>{const [x,y]=project(actor.x,1.4,actor.z),d=Math.hypot(event.clientX-rect.left-x,event.clientY-rect.top-y);if(d<distance){nearest=actor.id;distance=d;}});selected=selected===nearest?-1:nearest;});
canvas.addEventListener('pointercancel',()=>drag=false);
const zoom=amount=>{dist=Math.max(17,Math.min(32,dist+amount));};
document.getElementById('zoomOut').onclick=()=>zoom(2);document.getElementById('zoomIn').onclick=()=>zoom(-2);document.getElementById('resetView').onclick=()=>{az=.68;el=.71;dist=initialDistance;selected=-1;};
canvas.addEventListener('wheel',event=>{if(!event.ctrlKey&&!event.metaKey)return;event.preventDefault();zoom(event.deltaY*.012);},{passive:false});
})();
