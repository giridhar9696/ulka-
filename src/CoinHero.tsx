import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import * as THREE from 'three';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createMedallion } from './coin-model';
import { createCoinReturn } from './coin-return';
import { createCoinIdle } from './coin-idle';

gsap.registerPlugin(useGSAP,ScrollTrigger);

export function CoinHero({compact=false}:{compact?:boolean}){
 const host=useRef<HTMLDivElement>(null);
 const [failed,setFailed]=useState(false);
 useGSAP(()=>{
  const el=host.current!;
  let renderer:THREE.WebGLRenderer;
  try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});}catch{setFailed(true);return;}
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;el.appendChild(renderer.domElement);
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;renderer.outputColorSpace=THREE.SRGBColorSpace;
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(35,1,.1,100);camera.position.z=compact?3.6:5.5/.9;
  // Real reflected light cards give silver both bright bands and dark contrast.
  const studio=new THREE.Scene();studio.background=new THREE.Color(0x20242b);
  const cards:[number,number,number,number,number,number][]=[[-3,1,3,2,5,1.6],[3,.5,2,.65,4,3],[0,4,0,4,1,.9],[0,0,-4,3,3,.5]];
  for(const [x,y,z,w,h,intensity]of cards){const material=new THREE.MeshBasicMaterial({color:new THREE.Color().setRGB(intensity,intensity,intensity),side:THREE.DoubleSide});const card=new THREE.Mesh(new THREE.PlaneGeometry(w,h),material);card.position.set(x,y,z);card.lookAt(0,0,0);studio.add(card);}
  const pmrem=new THREE.PMREMGenerator(renderer),env=pmrem.fromScene(studio,.015);scene.environment=env.texture;
  studio.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();o.material.dispose();}});pmrem.dispose();
  scene.add(new THREE.HemisphereLight(0xeaf0fa,0x15181d,.35));
  const keyLight=new THREE.DirectionalLight(0xf4f7ff,1.8);keyLight.position.set(-3,4,3);keyLight.castShadow=true;
  keyLight.shadow.mapSize.set(1024,1024);Object.assign(keyLight.shadow.camera,{left:-1.3,right:1.3,top:1.3,bottom:-1.3,near:.5,far:12});keyLight.shadow.bias=-.00002;scene.add(keyLight);
  const rimLight=new THREE.DirectionalLight(0xe0e9f5,1.2);rimLight.position.set(4,-1,2);scene.add(rimLight);
  const {coin,dispose}=createMedallion(),scrollPose=new THREE.Group();scene.add(scrollPose);scrollPose.add(coin);coin.rotation.set(.05,-.16,0);
  // Scroll turns the carrier; dragging and its delayed return stay independent.
  const scrollMedia=gsap.matchMedia();
  if(compact)scrollMedia.add('(prefers-reduced-motion: no-preference)',()=>{
   const chapter=el.closest('.faq-chapters');
   if(chapter)gsap.to(scrollPose.rotation,{y:Math.PI*2,ease:'none',scrollTrigger:{trigger:chapter,start:'top center',end:'bottom center',scrub:.6,invalidateOnRefresh:true}});
  });
  const home=coin.quaternion.clone(),motion=matchMedia('(prefers-reduced-motion: reduce)');
  const idle=createCoinIdle(coin,compact||motion.matches);
  let positionReturn:gsap.core.Tween|undefined,dragFinish:gsap.core.Tween|undefined;
  const returning=createCoinReturn(coin.quaternion,home,()=>motion.matches,()=>{if(!compact&&!motion.matches)idle.restart();});
  let dragging=false,px=0,py=0,lastFrame=0;
  const dragTarget=coin.quaternion.clone();
  const cancelInteraction=()=>{idle.pause();returning.cancel();positionReturn?.kill();dragFinish?.kill();};
  const returnHome=()=>{returning.schedule();positionReturn?.kill();positionReturn=gsap.to(coin.position,{x:0,y:0,z:0,delay:motion.matches?0:.85,duration:motion.matches?0:1.15,ease:'power2.inOut'});};
  const down=(e:PointerEvent)=>{if(dragging||!e.isPrimary||e.button!==0)return;cancelInteraction();dragTarget.copy(coin.quaternion);dragging=true;px=e.clientX;py=e.clientY;el.setPointerCapture(e.pointerId);el.classList.add('dragging');};
  const move=(e:PointerEvent)=>{if(!dragging)return;const q=new THREE.Quaternion().setFromEuler(new THREE.Euler((e.clientY-py)*.009,(e.clientX-px)*.009,0));dragTarget.premultiply(q);px=e.clientX;py=e.clientY;};
  const up=()=>{if(!dragging)return;dragging=false;el.classList.remove('dragging');const from=coin.quaternion.clone(),to=dragTarget.clone(),progress={value:0};dragFinish=gsap.to(progress,{value:1,duration:motion.matches?0:.18,ease:'power2.out',onUpdate:()=>coin.quaternion.slerpQuaternions(from,to,progress.value)});returnHome();};
  const key=(e:KeyboardEvent)=>{
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;
   e.preventDefault();cancelInteraction();
   if(e.key==='Home'){coin.quaternion.copy(home);coin.position.set(0,0,0);if(!compact&&!motion.matches)idle.restart();}
   else{coin.quaternion.premultiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(e.key==='ArrowUp'?-.18:e.key==='ArrowDown'?.18:0,e.key==='ArrowLeft'?-.18:e.key==='ArrowRight'?.18:0,0)));returnHome();}
  };
  const reduce=()=>{cancelInteraction();coin.position.set(0,0,0);coin.quaternion.copy(home);coin.position.set(0,0,0);if(!compact&&!motion.matches)idle.restart();};
  el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('lostpointercapture',up);el.addEventListener('keydown',key);motion.addEventListener('change',reduce);
  const resize=new ResizeObserver(()=>{camera.aspect=el.clientWidth/el.clientHeight;camera.updateProjectionMatrix();renderer.setSize(el.clientWidth,el.clientHeight);});resize.observe(el);
  let announced=false;
  const visible=new IntersectionObserver(([entry])=>{renderer.setAnimationLoop(entry.isIntersecting?(now)=>{const dt=lastFrame?Math.min((now-lastFrame)/1000,.05):1/60;lastFrame=now;if(dragging){if(motion.matches)coin.quaternion.copy(dragTarget);else coin.quaternion.slerp(dragTarget,1-Math.exp(-30*dt));}renderer.render(scene,camera);if(!announced&&!compact){announced=true;window.dispatchEvent(new Event('ulka:coin-ready'));}}:null);});visible.observe(el);
  return()=>{
   positionReturn?.kill();dragFinish?.kill();idle.kill();returning.cancel();scrollMedia.revert();resize.disconnect();visible.disconnect();renderer.setAnimationLoop(null);
   el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);el.removeEventListener('lostpointercapture',up);el.removeEventListener('keydown',key);motion.removeEventListener('change',reduce);
   dispose();keyLight.shadow.map?.dispose();env.dispose();renderer.dispose();renderer.domElement.remove();
  };
 },{scope:host,dependencies:[compact],revertOnUpdate:true});
 return <div className={compact?'coin-mark':'coin-hero'}><div className="coin-stage" ref={host} tabIndex={0} role="img" aria-label={`Silver turtle medallion. ${compact?'Rotates as you scroll. ':'Gently rotates automatically. '}Drag to rotate; returns to its original orientation within two seconds of release. Arrow keys rotate; Home resets.`}>{failed&&<img src="/campaign/turtle-coin-fallback.svg" alt="Silver turtle medallion"/>}</div>{!compact&&<a className="coin-instruction" href="/collections">Shop now</a>}</div>;
}
