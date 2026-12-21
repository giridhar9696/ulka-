"use client";
import '@fontsource/hanken-grotesk/400.css';
import '@fontsource/hanken-grotesk/500.css';
import '@fontsource/hanken-grotesk/600.css';
import '@fontsource/figtree/400.css';
import '@fontsource/figtree/500.css';
import '@fontsource/figtree/600.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CoinHero } from '@/src/CoinHero';

gsap.registerPlugin(useGSAP,ScrollTrigger);
const REACH=420,WIDTH=96;
const CHAPTER=[
 {number:'I',word:'Ingredients',left:['Where can I find the','full ingredient list?'],right:['Fragrance notes describe a scent,','not its complete formula. For a','confirmed ingredient or allergen','list, please contact ULKA before','choosing your fragrance.']},
 {number:'II',word:'Delivery',left:['How will my order','reach me?'],right:['Delivery is arranged through','Ekart or Shiprocket. Contact','ULKA to confirm availability','and estimated timing for your','delivery PIN code.']},
 {number:'III',word:'The editions',left:['What size and concentration','are the fragrances?'],right:['Each signature is a unisex','50 ml Extrait de Parfum.','Choose Nude Vanilla, Oeno Water','or Candy Boo. Bottle and box','photographs are on each page.']},
 {number:'IV',word:'Care',left:['How should I store','my fragrance?'],right:['Keep your bottle upright in a','cool, dry place, away from direct','sunlight and heat. Replace the','cap after use and retain the','presentation box for storage.']}
];

export function ChapterDriftColumns(){
 const root=useRef<HTMLElement>(null);
 useGSAP(()=>{
  const el=root.current!;
  const scroller=el.closest<HTMLElement>('[data-demo-scroll]')??undefined;
  const mm=gsap.matchMedia();
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)',()=>{
   const lines=Array.from(el.querySelectorAll<HTMLElement>('[data-line]'));
   const setters=lines.map(line=>gsap.quickSetter(line,'x','px'));
   const directions=lines.map(line=>line.dataset.line==='left'?-1:1);
   const slide=()=>{
    const center=el.querySelector('.faq-coin-carrier')!.getBoundingClientRect().top;
    const gaps=lines.map(line=>{const r=line.getBoundingClientRect();return Math.abs(center-r.top-r.height/2);});
    gaps.forEach((distance,i)=>setters[i](directions[i]*WIDTH*(distance>=REACH?0:.5*(1+Math.cos(Math.PI*distance/REACH)))));
   };
   ScrollTrigger.create({trigger:el,scroller,start:'top bottom',end:'bottom top',onUpdate:slide,onRefresh:slide});
   slide();window.addEventListener('resize',slide);
   return()=>{window.removeEventListener('resize',slide);setters.forEach(set=>set(0));};
  },el);
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   gsap.from(el.querySelectorAll('[data-sentence]'),{opacity:0,y:22,duration:.9,ease:'power3.out',stagger:.08,scrollTrigger:{scroller,trigger:el.querySelector('[data-end]'),start:'top 85%',once:true}});
  },el);
  void document.fonts.ready.then(()=>{if(el.isConnected&&root.current===el)ScrollTrigger.refresh();});
  return()=>mm.revert();
 },{scope:root});
 return <section ref={root} className="chapter-drift-section" aria-labelledby="faq-title">
  <div className="faq-head"><span>ULKA · The details</span><span>Good questions. Clear answers.</span></div>
  <h2 id="faq-title">A little more to know.</h2>
  <div className="faq-chapters">
   <div className="faq-coin-carrier"><div className="faq-coin-wrap"><CoinHero compact/></div></div>
   {CHAPTER.map(chapter=><div className="faq-chapter" data-chapter key={chapter.number}>
    <div className="faq-question"><span className="faq-topic">{chapter.number} · {chapter.word}</span><h3>{chapter.left.map(line=><span key={line} data-line="left">{line}</span>)}</h3></div>
    <span className="faq-gap" aria-hidden="true"/>
    <p className="faq-answer">{chapter.right.map(line=><span key={line} data-line="right">{line}</span>)}</p>
   </div>)}
  </div>
  <div className="faq-closing" data-end><h2><span data-sentence>Your signature.</span><span data-sentence>Every detail considered.</span></h2><p data-sentence>Need help choosing? We’re here to answer your questions.</p><button type="button" data-sentence onClick={()=>document.getElementById('query-tab')?.click()}>Ask ULKA <span aria-hidden="true">↗</span></button></div>
 </section>;
}
export default ChapterDriftColumns;
