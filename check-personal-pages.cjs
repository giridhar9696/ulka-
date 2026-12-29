const assert=require('node:assert/strict'),fs=require('node:fs');
const {JSDOM,VirtualConsole}=require('jsdom');
function load(path='/collections',storage={}){
 const errors=[],log=new VirtualConsole();log.on('jsdomError',error=>errors.push(error.message));
 const dom=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://ulka.test'+path,runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:log,beforeParse(w){
  w.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});w.scrollTo=()=>{};w.HTMLMediaElement.prototype.pause=function(){};
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};w.HTMLDialogElement.prototype.close=function(){this.open=false};
  for(const [key,value]of Object.entries(storage))w.localStorage.setItem(key,value);
 }});
 return {dom,w:dom.window,d:dom.window.document,errors};
}
let {dom,w,d,errors}=load();
const click=selector=>{const target=d.querySelector(selector);assert(target,'Missing '+selector);target.click()};
click('[data-add="1"]');assert.equal(w.ulkaBag.getItems().length,1);assert.equal(d.querySelector('[data-add="1"]').getAttribute('aria-pressed'),'true');
click('[data-add="1"]');assert.equal(w.ulkaBag.getItems().length,0);assert.equal(d.querySelector('[data-add="1"]').getAttribute('aria-pressed'),'false');
click('[data-like="1"]');click('#wishlist');assert.equal(w.location.pathname,'/wishlist');assert.equal(d.querySelectorAll('#wishlist-products .product').length,1);assert(!d.querySelector('#wishlist-dialog'));
click('[data-add="1"]');click('#bag');assert.equal(w.location.pathname,'/cart');assert(d.querySelector('.cart-line'));assert.equal(d.querySelector('#bag-dialog').open,false);
click('[data-qty][data-delta="1"]');assert.equal(w.ulkaBag.getItems()[0].qty,2);assert.equal(d.querySelector('.cart-line-total').textContent,'₹2,998');
click('[data-cart-checkout]');assert.equal(w.location.pathname,'/checkout/address');assert(d.querySelector('#address-page-form'));click('[data-address-signin]');assert.equal(d.querySelector('#account-dialog').open,true);d.querySelector('#account-dialog').close();
w.ulkaRouter.navigate('/product/nude-vanilla');click('[data-add="1"]');assert.equal(w.ulkaBag.getItems().length,0,'Remove the whole edition, including quantity > 1');
d.querySelector('#detail-quantity').value='';click('[data-add="1"]');assert.equal(w.ulkaBag.getItems().length,0,'Reject an empty quantity instead of storing zero bottles');
d.querySelector('#detail-quantity').value='3';click('[data-add="1"]');assert.equal(w.ulkaBag.getItems()[0].qty,3);
const storage={'ulka.wishlist.v1':w.localStorage.getItem('ulka.wishlist.v1'),'ulka.demo.bag.v1':w.localStorage.getItem('ulka.demo.bag.v1')};
assert.equal(errors.length,0,errors.join('\n'));dom.window.close();
({dom,w,d,errors}=load('/wishlist',storage));assert.equal(d.querySelectorAll('#wishlist-products .product').length,1);assert.equal(w.ulkaBag.getItems()[0].qty,3);
click('[data-like="1"]');assert(d.querySelector('.personal-empty'));assert.equal(d.querySelector('#wishlist-count').textContent,'0 saved fragrances');
w.ulkaRouter.navigate('/cart');click('[data-remove-bag="1"]');assert.equal(w.ulkaBag.getItems().length,0);assert(d.querySelector('#cart-content .personal-empty'));
assert.equal(errors.length,0,errors.join('\n'));dom.window.close();
({dom,w,d}=load('/wishlist',{'ulka.wishlist.v1':'[99,"1",null]'}));assert.equal(d.querySelectorAll('#wishlist-products .product').length,0);dom.window.close();
for(const path of ['wishlist','cart'])assert(fs.existsSync('dist/'+path+'/index.html'),'Static entry for '+path);
console.log('Passed: wishlist/cart direct routes, saved-item persistence, synchronized add/remove toggles, quantities, checkout handoff and empty states.');
