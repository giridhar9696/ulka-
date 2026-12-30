const fs=require('node:fs'),assert=require('node:assert/strict'),{JSDOM}=require('jsdom');
function load(reduced=false){
 const timers=[];let id=1;
 const dom=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://ulka.test/',runScripts:'dangerously',pretendToBeVisual:true,beforeParse(w){
  w.performance.getEntriesByType=()=>[];w.matchMedia=()=>({matches:reduced,addEventListener(){},removeEventListener(){}});w.scrollTo=()=>{};
  w.HTMLDialogElement.prototype.close=function(){this.open=false};w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  const schedule=w.setTimeout.bind(w),cancel=w.clearTimeout.bind(w);
  w.setTimeout=(fn,delay)=>{if(delay!==1500&&delay!==170)return schedule(fn,delay);const timer={id:id++,fn,delay,cancelled:false};timers.push(timer);return timer;};
  w.clearTimeout=timer=>{if(timer&&typeof timer==='object')timer.cancelled=true;else cancel(timer);};
 }});
 return {dom,w:dom.window,d:dom.window.document,timers,advance(delay){const t=timers.find(t=>t.delay===delay&&!t.cancelled&&!t.done);assert(t,'Scheduled phase '+delay);t.done=true;t.fn();}};
}
let t=load();const splash=t.d.querySelector('.route-splash');assert(splash.hidden,'No transition on initial load');
t.w.ulkaRouter.navigate('/about');assert(!splash.hidden);assert.equal(t.d.querySelector('main').getAttribute('aria-busy'),'true');assert(splash.textContent.includes('vanilla'));
t.advance(1500);assert(splash.classList.contains('is-leaving'));t.advance(170);assert(splash.hidden);assert(!t.d.querySelector('main').hasAttribute('aria-busy'));
t.w.ulkaRouter.navigate('/collections');t.w.ulkaRouter.navigate('/cart');assert(!splash.hidden);assert(t.timers.some(v=>v.cancelled),'Rapid navigation cancels prior phases');t.advance(1500);t.advance(170);assert(splash.hidden);
t.w.history.replaceState({},'','/about');t.w.dispatchEvent(new t.w.PopStateEvent('popstate'));assert(!splash.hidden,'History navigation has transition');t.w.ulkaRouter.dispose();assert(!t.d.querySelector('.route-splash'));t.dom.window.close();
t=load(true);t.w.ulkaRouter.navigate('/collections');assert(t.d.querySelector('.route-splash').hidden,'Reduced motion skips overlay');t.dom.window.close();
t=load(true);t.w.ulkaRouter.navigate('/collections');for(const card of t.d.querySelectorAll('.product')){
 const image=card.querySelector('.product-preview img'),original=image.src;
 const next=card.querySelector('[data-photo-step="1"]'),previous=card.querySelector('[data-photo-step="-1"]');
 next.click();assert.notEqual(image.src,original);assert(image.alt.includes('box'));assert.equal(t.w.location.pathname,'/collections','Arrow must not open product page');previous.click();assert.equal(image.src,original);previous.click();assert.notEqual(image.src,original,'Previous wraps to box');
}
t.dom.window.close();console.log('Passed 1670ms route transition phases, rapid/history navigation, disposal, reduced motion and all card bottle/box arrows.');
