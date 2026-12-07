// Decorative simulation only. No AI requests, customer data or backend actions.
export const officeObstacles=[
 ...[[-4.5,-3.5],[-.5,-3.5],[4,-3.5],[-4.5,.7],[-.5,.7],[4,.7]].map(([x,z])=>[x-1.78,z-.94,x+1.78,z+.94]),
 [-5.5,3.2,-1.5,5.1],[-8.5,-3.9,-7,-.1],[-6.9,-5.5,-5.7,-4.3],[6.25,-2,7.65,-.8],[3.2,4.1,7,5.5],[1.7,4,3.1,5.5],[-7.6,4.2,-6.4,5.4],[7.1,-5.6,8.3,-4.4],[7.2,4.2,8.4,5.4]
];
export function isBlocked(x,z,obstacles=officeObstacles){return obstacles.some(([a,b,c,d])=>x>a&&x<c&&z>b&&z<d);}
const min=[-8,-5.5],max=[8,5.7],unit=.4;
export function findOfficePath(start,end,extra=[]){
 const obstacles=[...officeObstacles,...extra];
 if(isBlocked(...end,obstacles))return null;
 const cell=p=>p.map((n,i)=>Math.round((n-min[i])/unit));
 const world=p=>p.map((n,i)=>min[i]+n*unit);
 const from=cell(start),to=cell(end),key=p=>p.join(',');
 const queue=[from],previous=new Map([[key(from),null]]);let found=null;
 for(let q=0;q<queue.length;q++){
  const point=queue[q];if(key(point)===key(to)){found=point;break;}
  for(const [dx,dz] of [[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){
   const next=[point[0]+dx,point[1]+dz],p=world(next),k=key(next);
   if(previous.has(k)||p[0]<min[0]||p[0]>max[0]||p[1]<min[1]||p[1]>max[1]||isBlocked(...p,obstacles))continue;
   if(dx&&dz&&(isBlocked(...world([point[0]+dx,point[1]]),obstacles)||isBlocked(...world([point[0],point[1]+dz]),obstacles)))continue;
   previous.set(k,point);queue.push(next);
  }
 }
 if(!found)return null;
 const points=[];while(previous.get(key(found))){points.unshift(world(found));found=previous.get(key(found));}
 points.push(end);
 // Remove collinear intermediate cells without cutting furniture corners.
 return points.filter((point,index)=>{if(index===0||index===points.length-1)return true;const a=points[index-1],b=points[index+1];return Math.abs((point[0]-a[0])*(b[1]-point[1])-(point[1]-a[1])*(b[0]-point[0]))>.001;});
}
const activities=[
 {id:'documents',label:'Preparing documents',point:[2.4,3.5],hold:7,heading:Math.PI},
 {id:'whiteboard',label:'Sketching a solution',point:[-7.65,1.1],hold:9,heading:Math.PI/2},
 {id:'water',label:'Taking a short break',point:[-5.2,-4.8],hold:6,heading:Math.PI/2},
 {id:'research',label:'Reviewing references',point:[-6.5,-2],hold:8,heading:Math.PI/2},
 {id:'discussion',label:'Discussing an idea',point:[-1.0,5.5],hold:10,heading:Math.PI/2},
 {id:'presentation',label:'Presenting a solution',point:[5.9,-1.3],hold:8,heading:-Math.PI/2}
];
const wrap=angle=>Math.atan2(Math.sin(angle),Math.cos(angle));
export function createOfficeSimulation(homes,{seed=713,maxMoving=3}={}){
 let time=0,paused=false;
 const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const actors=homes.map(([x,z],index)=>({id:index,x,z,home:[x,z],heading:0,pose:0,speed:0,stride:random()*6.28,stage:'desk',activity:'Working at the desk',nextAt:2.5+index*4+random()*5,hold:0,route:[],routeIndex:0,destination:null,wait:0,duration:0}));
 function start(actor){
  const available=activities.filter(task=>!actors.some(other=>other!==actor&&other.destination===task));
  const task=available[Math.floor(random()*available.length)];if(!task)return;
  const route=findOfficePath([actor.x,actor.z],task.point);if(!route){actor.nextAt=time+3;return;}
  actor.destination=task;actor.route=route;actor.routeIndex=0;actor.stage='stand';actor.duration=0;actor.activity='Leaving the desk';
 }
 function step(dt){
  if(paused)return;dt=Math.max(0,Math.min(dt,.05));time+=dt;
  for(const actor of actors){
   actor.duration+=dt;
   if(actor.stage==='desk'){if(time>actor.nextAt&&actors.filter(a=>a.stage!=='desk').length<maxMoving)start(actor);continue;}
   if(actor.stage==='stand'){actor.pose=Math.min(1,actor.pose+dt*1.7);if(actor.pose===1){actor.stage='out';actor.activity='Walking to '+actor.destination.label.toLowerCase();}continue;}
   if(actor.stage==='sit'){actor.heading+=wrap(-actor.heading)*Math.min(1,dt*5);actor.pose=Math.max(0,actor.pose-dt*1.5);if(actor.pose===0){actor.stage='desk';actor.activity='Working at the desk';actor.nextAt=time+16+random()*32;actor.destination=null;actor.x=actor.home[0];actor.z=actor.home[1];}continue;}
   if(actor.stage==='activity'){
    actor.heading+=wrap(actor.destination.heading-actor.heading)*Math.min(1,dt*3);
    actor.hold+=dt;
    if(actor.hold>=actor.destination.hold){const route=findOfficePath([actor.x,actor.z],actor.home);if(route){actor.route=route;actor.routeIndex=0;actor.stage='back';actor.activity='Returning to the desk';actor.speed=0;}}
    continue;
   }
   let point=actor.route[actor.routeIndex];
   if(!point){actor.speed=0;if(actor.stage==='out'){actor.stage='activity';actor.activity=actor.destination.label;actor.hold=0;}else{actor.stage='sit';actor.activity='Taking a seat';}continue;}
   let dx=point[0]-actor.x,dz=point[1]-actor.z,distance=Math.hypot(dx,dz);
   if(distance<.025){actor.x=point[0];actor.z=point[1];actor.routeIndex++;continue;}
   const aim=Math.atan2(-dx,-dz),turn=Math.abs(wrap(aim-actor.heading));
   actor.heading+=wrap(aim-actor.heading)*Math.min(1,dt*6);
   const last=actor.routeIndex===actor.route.length-1;
   let desired=(.82+actor.id*.025)*(turn>.7?.55:1)*Math.min(1,last?Math.max(.25,distance*2.2):1);
   const future=[actor.x+dx/distance*dt*desired,actor.z+dz/distance*dt*desired];
   const inWay=actors.find(other=>other!==actor&&Math.hypot(future[0]-other.x,future[1]-other.z)<.58&&Math.hypot(future[0]-other.x,future[1]-other.z)<Math.hypot(actor.x-other.x,actor.z-other.z));
   if(inWay){desired=0;actor.wait+=dt;if(actor.wait>2.5){const extra=actors.filter(a=>a!==actor).map(a=>[a.x-.65,a.z-.65,a.x+.65,a.z+.65]);const route=findOfficePath([actor.x,actor.z],actor.stage==='out'?actor.destination.point:actor.home,extra);if(route){actor.route=route;actor.routeIndex=0;}actor.wait=0;}}
   else actor.wait=0;
   actor.speed+=(desired-actor.speed)*Math.min(1,dt*5);
   const advance=Math.min(distance,dt*actor.speed);
   // Never enter a colleague's space, including during deceleration.
   const next=[actor.x+dx/distance*advance,actor.z+dz/distance*advance];
   if(!actors.some(other=>other!==actor&&Math.hypot(next[0]-other.x,next[1]-other.z)<.52&&Math.hypot(next[0]-other.x,next[1]-other.z)<=Math.hypot(actor.x-other.x,actor.z-other.z))){actor.x=next[0];actor.z=next[1];actor.stride+=advance*6.5;}
  }
 }
 return {actors,step,get time(){return time;},get paused(){return paused;},set paused(value){paused=!!value;}};
}
