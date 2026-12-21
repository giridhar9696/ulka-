import { gsap } from 'gsap';

(() => {
 window.ulkaDisposeIntro?.();
 if(!window.ulkaIntroEligible)return;
 window.ulkaIntroEligible=false;
 const root=document.documentElement,motion=matchMedia('(prefers-reduced-motion: reduce)');
 let started=false,disposed=false,wordmark,curtain;
 let timeline;
 const cleanup=()=>{
  if(disposed)return;disposed=true;clearTimeout(fallback);clearTimeout(deadline);
  timeline?.kill();wordmark?.remove();curtain?.remove();delete root.dataset.entry;
  window.removeEventListener('ulka:coin-ready',start);window.removeEventListener('ulka:route',cleanup);window.removeEventListener('pagehide',cleanup);
  window.removeEventListener('resize',cleanup);document.removeEventListener('keydown',onKey);motion.removeEventListener('change',cleanup);
 };
 const onKey=event=>{if(event.key==='Escape'||event.key==='Tab')cleanup()};
 function start(){
  if(started||disposed)return;started=true;clearTimeout(fallback);
  const logo=document.querySelector('.hero-nav .editorial-wordmark'),hero=document.querySelector('.coin-hero'),coin=document.querySelector('.coin-stage');
  if(!logo||!hero||!coin||motion.matches){cleanup();return;}
  root.dataset.entry='playing';
  curtain=document.createElement('div');curtain.className='entry-curtain';curtain.setAttribute('aria-hidden','true');hero.append(curtain);
  const target=logo.getBoundingClientRect(),center=coin.getBoundingClientRect();
  wordmark=logo.cloneNode(true);wordmark.classList.add('entry-wordmark');wordmark.setAttribute('aria-hidden','true');document.body.append(wordmark);
  Object.assign(wordmark.style,{left:target.left+'px',top:target.top+'px',fontSize:getComputedStyle(logo).fontSize});
  const x=innerWidth/2-(target.left+target.width/2),y=center.top-target.top-72;
  gsap.set(wordmark,{x,y,scale:1.35,clipPath:'inset(0% 100% 0% 0%)'});
  timeline=gsap.timeline({onComplete:cleanup})
   .to(wordmark,{clipPath:'inset(0% 0% 0% 0%)',duration:1.1,ease:'power2.inOut'})
   .to(wordmark,{x:0,y:0,scale:1,duration:1.2,ease:'power3.inOut'},'+=.45')
   .to(curtain,{opacity:0,duration:.8,ease:'power2.inOut',onStart:()=>{root.dataset.entry='revealing';}},'-=.3');
 }
 window.ulkaDisposeIntro=cleanup;
 window.addEventListener('ulka:coin-ready',start,{once:true});window.addEventListener('ulka:route',cleanup,{once:true});
 window.addEventListener('pagehide',cleanup,{once:true});window.addEventListener('resize',cleanup,{once:true});
 document.addEventListener('keydown',onKey);motion.addEventListener('change',cleanup);
 const fallback=setTimeout(start,3500),deadline=setTimeout(cleanup,8000);
})();
