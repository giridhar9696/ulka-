import { gsap } from 'gsap';
import type { Object3D } from 'three';

export function createCoinIdle(coin:Object3D,paused=false){
 const phase={value:0};
 return gsap.to(phase,{value:Math.PI*2,duration:24,ease:'sine.inOut',repeat:-1,paused,
  onUpdate:()=>{
   const a=phase.value;
   coin.position.set(.045*Math.sin(a),.065*Math.sin(2*a),0);
   coin.rotation.set(.05+.065*Math.sin(a),-.16+a,.025*Math.sin(2*a));
  }
 });
}
