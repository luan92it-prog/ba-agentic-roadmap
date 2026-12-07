import test from 'node:test';
import assert from 'node:assert/strict';
import {createOfficeSimulation,findOfficePath,isBlocked} from '../src/office-motion.js';
const homes=[[-4.5,-2.38],[-.5,-2.38],[4,-2.38],[-4.5,1.82],[-.5,1.82],[4,1.82],[-4.5,5.42],[-2.5,5.42]];
test('office routes go around furniture rather than crossing it',()=>{
 const route=findOfficePath(homes[0],[2.4,3.5]);assert.ok(route?.length);
 let previous=homes[0];for(const point of route){for(let i=1;i<=30;i++){const x=previous[0]+(point[0]-previous[0])*i/30,z=previous[1]+(point[1]-previous[1])*i/30;assert.equal(isBlocked(x,z),false,`${x},${z}`);}previous=point;}
 assert.equal(findOfficePath(homes[0],[-4.5,-3.5]),null);
});
test('eight agents autonomously work, walk and return with a limited number in motion',()=>{
 const sim=createOfficeSimulation(homes);const moving=new Set(),returned=new Set();let lastStages=sim.actors.map(a=>a.stage);
 for(let frame=0;frame<12000;frame++){
  sim.step(.05);assert.ok(sim.actors.filter(a=>a.stage!=='desk').length<=3);
  for(const actor of sim.actors){assert.equal(isBlocked(actor.x,actor.z),false,`Actor ${actor.id} entered furniture`);if(actor.stage==='out')moving.add(actor.id);if(lastStages[actor.id]==='sit'&&actor.stage==='desk')returned.add(actor.id);assert.ok(Number.isFinite(actor.heading));}
  lastStages=sim.actors.map(a=>a.stage);
 }
 assert.equal(moving.size,8);assert.ok(returned.size>=6,`Only ${returned.size} returned`);
});
test('pause freezes animation state and resuming does not teleport agents',()=>{
 const sim=createOfficeSimulation(homes);for(let i=0;i<200;i++)sim.step(.05);sim.paused=true;const before=JSON.stringify(sim.actors);sim.step(1000);assert.equal(JSON.stringify(sim.actors),before);sim.paused=false;const positions=sim.actors.map(a=>[a.x,a.z]);sim.step(30);sim.actors.forEach((a,i)=>assert.ok(Math.hypot(a.x-positions[i][0],a.z-positions[i][1])<.1));
});
