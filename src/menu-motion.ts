import { gsap } from 'gsap';

// Scoped to the menu: page scrolling and the existing reveal scenes stay unchanged.
export function revealMenu(menu:HTMLElement,reduced=false){
 let timeline:gsap.core.Timeline|undefined;
 const context=gsap.context(()=>{
  if(reduced)return;
  timeline=gsap.timeline()
   .fromTo(menu,{clipPath:'inset(0 0 100% 0)',y:-10},{clipPath:'inset(0 0 0% 0)',y:0,duration:.95,ease:'power4.out'})
   .fromTo(menu.querySelectorAll('.menu-top,nav>a,nav>button'),{y:20,opacity:0},{y:0,opacity:1,duration:.8,stagger:.08,ease:'power3.out'},.12);
 },menu);
 return {timeline,cancel:()=>context.revert()};
}
