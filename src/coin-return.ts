import { gsap } from 'gsap';
import type { Quaternion } from 'three';

export function createCoinReturn(orientation:Quaternion,home:Quaternion,reduced:()=>boolean,onReturned:()=>void=()=>{}){
 let tween:gsap.core.Tween|undefined;
 const cancel=()=>{tween?.kill();tween=undefined;};
 return {cancel,schedule(){
  cancel();const from=orientation.clone(),progress={value:0};
  tween=gsap.to(progress,{value:1,delay:reduced()?0:.85,duration:reduced()?0:1.15,ease:'power2.inOut',
   onStart:()=>{from.copy(orientation);},
   onUpdate:()=>orientation.slerpQuaternions(from,home,progress.value),
   onComplete:()=>{orientation.copy(home);onReturned();}
  });
  return tween;
 }};
}
