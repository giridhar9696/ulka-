import assert from 'node:assert/strict';
import { Quaternion, Euler, Raycaster, Vector3, Group } from 'three';
import { gsap } from 'gsap';
import { createCoinReturn } from './src/coin-return.ts';
import { createCoinIdle } from './src/coin-idle.ts';
import { createMedallion } from './src/coin-model.ts';

const model=createMedallion();
assert.equal(model.coin.children.length,2,'Pierced body and rounded outer rim only');
assert.equal(model.coin.children[1].name,'rounded-coin-rim');
assert.equal(model.coin.children[1].geometry.parameters.radialSegments,64);
assert.equal(model.coin.children[1].geometry.parameters.tubularSegments,512);
const body=model.coin.children[0];body.updateMatrixWorld(true);
assert.equal(body.material.metalness,1);assert(body.material.roughness<.3,'Polished grey on both sides');
assert([...body.geometry.attributes.position.array].every(Number.isFinite));
body.geometry.computeBoundingBox();
assert(body.geometry.boundingBox.max.z-body.geometry.boundingBox.min.z<.15,'Design cannot project above either coin face');
function hitPixel(x,y,back=false){
 const scale=1.55/1502;
 return new Raycaster(new Vector3((x-892)*scale,(441-y)*scale,back?-1:1),new Vector3(0,0,back?1:-1)).intersectObject(body).length;
}
// Independent positions sampled from the supplied reference's gold silhouette.
for(const point of [[820,50],[700,310],[1280,410],[340,645],[245,485],[1468,294],[540,620],[1101,616],[900,693],[1548,765]]){
 assert.equal(hitPixel(...point),0,'Turtle/shell/neck/legs/tail/eye/dots/base must pass through front');
 assert.equal(hitPixel(...point,true),0,'Same opening must pass through reverse');
}
for(const point of [[800,180],[800,420],[50,50]]){
 assert(hitPixel(...point)>0,'Keep metal around and between the cutouts');
 assert(hitPixel(...point,true)>0,'Reverse face must retain the same metal');
}
assert.equal(model.coin.scale.x,.85);model.dispose();

const home=new Quaternion().setFromEuler(new Euler(.05,-.16,0));
const current=new Quaternion().setFromEuler(new Euler(.5,2.8,.2));
let resumed=0;
const returning=createCoinReturn(current,home,()=>false,()=>resumed++);
const tween=returning.schedule();gsap.ticker.sleep();
assert.equal(tween.delay(),.85);assert.equal(tween.duration(),1.15);assert.equal(tween.delay()+tween.duration(),2);
const original=current.clone();tween.progress(.5);assert(current.angleTo(home)<original.angleTo(home));
returning.cancel();assert.equal(resumed,0,'Interrupted return must not resume automatic motion');assert.equal(tween.parent,null,'New drag detaches the return from the GSAP clock');
const next=returning.schedule();gsap.ticker.sleep();next.progress(1);assert(current.angleTo(home)<1e-7,'Return exactly to the original pose');
assert.equal(resumed,1,'Completed return resumes automatic motion exactly once');
const reduced=createCoinReturn(current,home,()=>true);const snap=reduced.schedule();gsap.ticker.sleep();assert.equal(snap.duration(),0);reduced.cancel();returning.cancel();
console.log('Passed: source-traced through-cut geometry on both faces, 2s total return, eased return, new-drag cancellation and reduced motion.');

const animated=new Group();animated.rotation.set(.05,-.16,0);const initial=animated.quaternion.clone();
const idle=createCoinIdle(animated,true);gsap.ticker.sleep();assert.equal(idle.duration(),24);assert.equal(idle.repeat(),-1);
idle.progress(.25);assert(animated.position.length()>.02,'Automatic motion floats the coin');assert(animated.quaternion.angleTo(initial)>.1,'Automatic motion rotates the coin');
const held=animated.quaternion.clone();idle.pause();gsap.ticker.tick();assert(animated.quaternion.angleTo(held)<1e-7,'Paused idle cannot override dragging');
idle.progress(1);assert(animated.quaternion.angleTo(initial)<1e-6,'Multi-axis loop closes seamlessly');assert(animated.position.length()<1e-7);idle.kill();
const release=new Quaternion().setFromEuler(new Euler(.2,.3,0));const delayed=createCoinReturn(release,home,()=>false);const delayedTween=delayed.schedule();gsap.ticker.sleep();release.setFromEuler(new Euler(.4,1.4,0));const finalDrag=release.clone();delayedTween.progress(.001);assert(release.angleTo(finalDrag)<.001,'Delayed return starts from the final eased drag pose');delayedTween.progress(1);assert(release.angleTo(home)<1e-7);delayed.cancel();
console.log('Passed smooth floating/full-turn idle loop, pause takeover and deferred drag-return handoff.');
