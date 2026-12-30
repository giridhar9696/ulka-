import { gsap } from 'gsap';
import type { Object3D } from 'three';

export function createCoinIdle(coin:Object3D,paused=false){
 const phase={value:0};let seed=Math.random()*Math.PI*2;
 return gsap.to(phase,{value:Math.PI*2,duration:24,ease:'sine.inOut',repeat:-1,paused,onRepeat:()=>{seed=Math.random()*Math.PI*2;},
  onUpdate:()=>{
   const a=phase.value;
   coin.position.set(.045*Math.sin(a),.065*Math.sin(2*a),0);
   const envelope=Math.sin(a/2)**2;
   coin.rotation.set(.05+envelope*.7*Math.sin(2*a+seed),-.16+envelope*1.3*Math.sin(a+seed),envelope*.3*Math.sin(3*a+seed));
  }
 });
}
