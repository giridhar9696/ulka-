const assert=require('node:assert/strict');
const fs=require('node:fs');
const {JSDOM}=require('jsdom');
const bootstrap=fs.readFileSync('src/brand-intro-bootstrap.js','utf8');
const intro=fs.readFileSync('src/brand-intro.js','utf8').replace("import { gsap } from 'gsap';",'const gsap=window.gsap;');
const engine=fs.readFileSync('node_modules/gsap/dist/gsap.min.js','utf8');
function page(path='/',reduced=false,type='reload'){
 const dom=new JSDOM('<header class="hero-nav"><span class="editorial-wordmark">ULKA</span></header><div class="coin-hero"><div class="coin-stage"></div></div>',{url:'https://ulka.test'+path,runScripts:'outside-only'});
 const w=dom.window;
 w.matchMedia=()=>({matches:reduced,addEventListener(){},removeEventListener(){}});
 w.performance.getEntriesByType=()=>[{type}];w.setTimeout=()=>1;w.clearTimeout=()=>{};
 w.eval(engine);w.gsap.ticker.sleep();
 w.eval(bootstrap);return {dom,w};
}
for(let refresh=0;refresh<2;refresh++){
 const {dom,w}=page();assert.equal(w.document.documentElement.dataset.entry,'waiting');
 w.eval(intro);assert.equal(w.document.querySelector('.entry-wordmark'),null,'Wait for coin readiness');
 w.dispatchEvent(new w.Event('ulka:coin-ready'));
 assert.equal(w.document.documentElement.dataset.entry,'playing');
 assert.equal(w.document.querySelectorAll('.entry-wordmark').length,1);
 assert.equal(w.document.querySelectorAll('.coin-stage').length,1,'Keep the original coin');
 const timeline=w.gsap.globalTimeline.getChildren(false,false,true)[0];
 const word=w.document.querySelector('.entry-wordmark');
 timeline.totalTime(.55);const middleClip=word.style.clipPath;
 assert.notEqual(middleClip,'inset(0% 100% 0% 0%)');assert.notEqual(middleClip,'inset(0% 0% 0% 0%)');
 const revealY=w.gsap.getProperty(word,'y');
 timeline.totalTime(1.3);assert.match(word.style.clipPath,/^inset\(0%(?: 0%){0,3}\)$/);assert.equal(w.gsap.getProperty(word,'y'),revealY,'Hold fully revealed without rising');
 timeline.totalTime(2);assert.notEqual(w.gsap.getProperty(word,'y'),revealY,'Glide only after reveal and hold');
 timeline.totalTime(2.6);assert.equal(w.document.documentElement.dataset.entry,'revealing');
 timeline.totalTime(timeline.duration());assert.equal(w.document.documentElement.dataset.entry,undefined);
 assert.equal(w.document.querySelector('.entry-wordmark'),null);assert.equal(w.document.querySelector('.entry-curtain'),null);dom.window.close();
}
for(const args of [['/',true],['/collections',false],['/',false,'back_forward']]){const {dom,w}=page(...args);w.eval(intro);assert.equal(w.document.documentElement.dataset.entry,undefined);dom.window.close();}
const {dom,w}=page();w.eval(intro);w.dispatchEvent(new w.Event('ulka:coin-ready'));w.dispatchEvent(new w.Event('ulka:route'));assert.equal(w.document.querySelector('.entry-wordmark'),null);assert.equal(w.document.documentElement.dataset.entry,undefined);dom.window.close();
console.log('Passed: real GSAP left-to-right reveal, full-word hold, header glide, refresh replay, route cleanup and reduced motion.');

const generated=fs.readFileSync('index.html','utf8');const header=generated.slice(generated.indexOf('<header'),generated.indexOf('</header>'));assert(header.includes('class="editorial-nav"'));assert(!header.includes('class="dock-item"'),'Initial markup must match mounted navigation');
