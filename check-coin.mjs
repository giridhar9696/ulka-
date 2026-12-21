import assert from 'node:assert/strict';
import { Quaternion, Euler } from 'three';
import { gsap } from 'gsap';
import { createCoinReturn } from './src/coin-return.ts';
import { createMedallion } from './src/coin-model.ts';

globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData(){}})})};
const model=createMedallion();
assert(model.coin.children.length>20,'Rim, raised shell, neck, eye, legs, studs and lower detail');
let hasRecessedShell=false;
let polishedSilver=false,brushedFace=false;
for(const mesh of model.coin.children){
 const vertices=mesh.geometry.attributes.position.array;
 assert([...vertices].every(Number.isFinite),'All medallion vertices must be finite');
 if(mesh.geometry.parameters.shapes?.holes?.length===6)hasRecessedShell=true;
 if(mesh.material.isMeshPhysicalMaterial){
  assert.equal(mesh.material.metalness,1,'Silver must reflect its environment as a conductor');
  if(mesh.material.roughness<.3)polishedSilver=true;
  if(mesh.material.roughness>.3&&mesh.material.anisotropy>0)brushedFace=true;
 }
}
assert(polishedSilver&&brushedFace,'Separate polished relief from the brushed silver backing');
assert(hasRecessedShell,'Preserve all six recessed shell sections over solid backing');model.dispose();

const home=new Quaternion().setFromEuler(new Euler(.05,-.16,0));
const current=new Quaternion().setFromEuler(new Euler(.5,2.8,.2));
const returning=createCoinReturn(current,home,()=>false);
const tween=returning.schedule();gsap.ticker.sleep();
assert.equal(tween.delay(),1.5);assert.equal(tween.duration(),1.15);
const original=current.clone();tween.progress(.5);assert(current.angleTo(home)<original.angleTo(home));
returning.cancel();assert.equal(tween.parent,null,'New drag detaches the return from the GSAP clock');
const next=returning.schedule();gsap.ticker.sleep();next.progress(1);assert(current.angleTo(home)<1e-7,'Return exactly to the original pose');
const reduced=createCoinReturn(current,home,()=>true);const snap=reduced.schedule();gsap.ticker.sleep();assert.equal(snap.duration(),0);reduced.cancel();returning.cancel();
console.log('Passed: solid detailed medallion geometry, 1.5s delay, eased return, new-drag cancellation and reduced motion.');
