const perfumes=[
 {
  id:1,
  slug:'nude-vanilla',
  name:'Nude Vanilla',
  category:'Unisex',
  collection:'Warm',
  price:1499,
  originalPrice:1899,
  sizes:[50],
  concentration:'Extrait de Parfum',
  volumeLabel:'50 ml · 1.7 fl.oz',
  notes:'Creamy vanilla, subtle florals, warm musk',
  description:'A warm, sophisticated fragrance that blends creamy vanilla with subtle florals and a hint of musk, creating a long-lasting, signature scent.',
  detailedDescription:'A warm, sophisticated fragrance that blends creamy vanilla with subtle florals and a hint of musk, creating a long-lasting, signature scent. Presented in 50 ml cut crystal glass paired with the textured ULKA embossed box.',
  image:'/products/nude-vanilla-cutout.png',
  boxImage:'/products/nude-vanilla-box.jpg',
  imageAlt:'ULKA Nude Vanilla 50 ml Extrait de Parfum bottle',
  boxImageAlt:'ULKA Nude Vanilla 50 ml presentation box',
  imageWidth:1024,
  imageHeight:1280,
  source:'supplied'
 },
 {
  id:2,
  slug:'oeno-water',
  name:'Oeno Water',
  category:'Unisex',
  collection:'Fresh',
  price:1499,
  originalPrice:1899,
  sizes:[50],
  concentration:'Extrait de Parfum',
  volumeLabel:'50 ml · 1.7 fl.oz',
  notes:'Cool aquatic accord, airy cedar, clean musk',
  description:'A clean, cool and composed fragrance — fresh, airy and effortless, made for every day and every room you walk into.',
  detailedDescription:'A clean, cool and composed fragrance — fresh, airy and effortless, made for every day and every room you walk into. Presented in 50 ml cut crystal glass paired with the sky-blue ULKA embossed box.',
  image:'/products/oeno-water-cutout.png',
  boxImage:'/products/oeno-water-box.jpg',
  imageAlt:'ULKA Oeno Water 50 ml Extrait de Parfum bottle',
  boxImageAlt:'ULKA Oeno Water 50 ml presentation box',
  imageWidth:1024,
  imageHeight:1280,
  source:'supplied'
 },
 {
  id:3,
  slug:'candy-boo',
  name:'Candy Boo',
  category:'Unisex',
  collection:'Playful',
  price:1499,
  originalPrice:1899,
  sizes:[50],
  concentration:'Extrait de Parfum',
  volumeLabel:'50 ml · 1.7 fl.oz',
  notes:'Playful berry accord, velvet petals, sweet amber',
  description:'A sweet, playful and bold fragrance with a confident personality — made to be noticed and remembered.',
  detailedDescription:'A sweet, playful and bold fragrance with a confident personality — made to be noticed and remembered. Presented in 50 ml cut crystal glass paired with the mauve-plum ULKA embossed box.',
  image:'/products/candy-boo-cutout.png',
  boxImage:'/products/candy-boo-box.jpg',
  imageAlt:'ULKA Candy Boo 50 ml Extrait de Parfum bottle',
  boxImageAlt:'ULKA Candy Boo 50 ml presentation box',
  imageWidth:1024,
  imageHeight:1280,
  source:'supplied'
 }
];

window.ulkaProducts=perfumes;
window.ulkaHeroSlides=perfumes.map(p=>({
 productId:p.id,
 slug:p.slug,
 src:p.image,
 alt:p.imageAlt,
 title:p.name,
 caption:`${p.volumeLabel} · ${p.concentration} · ₹1,499`,
 tags:['Unisex','50 ml','Extrait']
}));
window.ulkaShowcaseSlides=[
 {productId:1,src:'/products/nude-vanilla-cutout.png',alt:'ULKA Nude Vanilla 50 ml Extrait de Parfum bottle',word:'VANILLA',title:'Nude Vanilla',caption:'50 ml Extrait de Parfum · Warm & creamy',colour:'radial-gradient(ellipse at 28% 14%,#fff5de 0%,transparent 48%),linear-gradient(125deg,#7b5835 0%,#d7b98c 30%,#f5e5c8 48%,#b78b53 68%,#725033 100%)',ink:'#241b20'},
 {productId:2,src:'/products/oeno-water-cutout.png',alt:'ULKA Oeno Water 50 ml Extrait de Parfum bottle',word:'OENO',title:'Oeno Water',caption:'50 ml Extrait de Parfum · Clean & cool',colour:'radial-gradient(ellipse at 28% 14%,#effdff 0%,transparent 48%),linear-gradient(125deg,#426f82 0%,#a8d4e3 30%,#e2f5fc 48%,#76aabd 68%,#345f75 100%)',ink:'#241b20'},
 {productId:3,src:'/products/candy-boo-cutout.png',alt:'ULKA Candy Boo 50 ml Extrait de Parfum bottle',word:'CANDY',title:'Candy Boo',caption:'50 ml Extrait de Parfum · Sweet & bold',colour:'radial-gradient(ellipse at 28% 14%,#fff0f7 0%,transparent 48%),linear-gradient(125deg,#87566f 0%,#dca7c2 30%,#fce1ed 48%,#bb7b9d 68%,#76435f 100%)',ink:'#241b20'}
];

const REVIEWS_KEY='ulka.demo.reviews.v1';
const money=n=>'₹'+n.toLocaleString('en-IN');
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset=path=>window.ulkaAssets?.[path]||path;
let cart=[],current='All',toastTimer;
const liked=new Set();
try{const saved=JSON.parse(localStorage.getItem('ulka.wishlist.v1')||'[]');if(Array.isArray(saved))saved.forEach(id=>{if(perfumes.some(p=>p.id===id))liked.add(id)});}catch{}
const selectedSizes=new Map();
const $=s=>document.querySelector(s);

function readReviews(){
 try{const list=JSON.parse(localStorage.getItem(REVIEWS_KEY));return Array.isArray(list)?list:[]}catch{return []}
}
function saveReviews(list){
 try{localStorage.setItem(REVIEWS_KEY,JSON.stringify(list));return true}catch{return false}
}

function productPrice(p){return p.price}
function priceMarkup(p){
 return `<span class="price-row"><s class="price-original">${money(p.originalPrice||1899)}</s> <strong class="price-current">${money(p.price)}</strong></span>`;
}
function productCard(p,index=0){
 const photo=asset(p.image);
 return `<article class="product" data-product-id="${p.id}" data-slug="${p.slug}" data-source="${p.source||'supplied'}" style="--reveal-delay:${(index%3)*55}ms">
  <div class="product-photo">
   <span class="product-badge">Save ₹${(p.originalPrice||1899)-p.price}</span>
   <button class="product-preview" data-product-open="${p.id}" aria-label="View ${esc(p.name)}"><img src="${photo}" alt="${esc(p.imageAlt)}" width="${p.imageWidth}" height="${p.imageHeight}" loading="lazy" decoding="async"></button>
   <div class="card-photo-controls" role="group" aria-label="${esc(p.name)} photos">${[-1,1].map(direction=>`<button type="button" data-card-photo="${p.id}" data-photo-step="${direction}" aria-label="${direction<0?'Previous':'Next'} photo of ${esc(p.name)}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="${direction<0?'m14 6-6 6 6 6':'m10 6 6 6-6 6'}"/></svg></button>`).join('')}</div>
   <button class="heart" data-like="${p.id}" aria-label="${liked.has(p.id)?'Remove '+esc(p.name)+' from wishlist':'Save '+esc(p.name)}" aria-pressed="${liked.has(p.id)}">${liked.has(p.id)?'♥':'♡'}</button>
  </div>
  <div class="product-info">
   <h3><button class="product-name" data-product-open="${p.id}">${esc(p.name)}</button></h3>
   <span class="price">${priceMarkup(p)}</span>
  </div>
  <p class="product-meta-line">${esc(p.category)} · ${esc(p.volumeLabel)} · ${esc(p.concentration)}</p>
  <select hidden aria-hidden="true" data-size="${p.id}"><option value="50" selected>50 ml</option></select>
  <div class="product-card-actions">
   <button type="button" class="add" data-add="${p.id}">Add to bag</button>
   <button type="button" class="buy-now" data-buy-now="${p.id}">Buy now</button>
  </div>
 </article>`;
}

function render(filter='All'){
 const target=$('#products');if(!target)return;current=filter;
 const config=window.ulkaPageConfig||{};
 let items=perfumes.filter(p=>!config.category||p.category===config.category).filter(p=>filter==='All'||p.category===filter||p.collection===filter);
 const title=$('#collection-title');
 if(title){
  title.textContent=config.featured?'The Unisex Collection':config.category?'Unisex Extrait de Parfum':filter==='All'?'The Unisex Collection':filter+' fragrances';
 }
 document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
 const count=$('#collection-count');if(count)count.textContent=`${items.length} unisex ${items.length===1?'fragrance':'fragrances'}`;
 target.innerHTML=items.length?items.map(productCard).join(''):'<p class="empty-collection">No fragrances match this filter. Choose All to view all three unisex launches.</p>';
 updateAddButtons();
}

function renderReviewsSection(p){
 const reviews=readReviews().filter(r=>r.productId===p.id).slice().reverse();
 const avg=reviews.length?(reviews.reduce((sum,r)=>sum+Number(r.rating||5),0)/reviews.length).toFixed(1):null;
 const stars=n=>'★'.repeat(Math.max(1,Math.min(5,Number(n)||5)))+'☆'.repeat(5-Math.max(1,Math.min(5,Number(n)||5)));
 return `<section class="product-reviews-section" aria-labelledby="reviews-heading">
  <div>
   <h2 id="reviews-heading">Customer Reviews</h2>
   <p class="reviews-summary">${reviews.length?`${avg} / 5 average across ${reviews.length} saved ${reviews.length===1?'review':'reviews'}`:'No reviews yet for '+esc(p.name)+'. Share your impressions below.'}</p>
   <div class="reviews-list">${reviews.length?reviews.map(r=>`<article class="review-card"><div class="review-card-top"><strong>${esc(r.author)}</strong><span class="review-stars" aria-label="${r.rating} out of 5 stars">${stars(r.rating)}</span></div><p>${esc(r.comment)}</p><small>${new Date(r.createdAt).toLocaleDateString('en-IN')}</small></article>`).join(''):'<p class="commerce-hint">Customer reviews submitted here are saved for new visitors and your future database sync.</p>'}</div>
  </div>
  <div class="review-form-box">
   <h3>Write a review</h3>
   <form id="product-review-form" data-review-product="${p.id}">
    <label class="commerce-field">Your name<input name="author" maxlength="80" placeholder="Enter your name" required></label>
    <label class="commerce-field">Rating<select name="rating"><option value="5">5 ★ — Exceptional</option><option value="4">4 ★ — Loved it</option><option value="3">3 ★ — Good</option><option value="2">2 ★ — Fair</option><option value="1">1 ★ — Poor</option></select></label>
    <label class="commerce-field">Your review<textarea name="comment" maxlength="600" placeholder="Share how ${esc(p.name)} wears on skin, longevity, or packaging..." required></textarea></label>
    <button type="submit" class="commerce-primary">Save review</button>
   </form>
  </div>
 </section>`;
}

function renderProductPage(slugOrId){
 const host=document.getElementById('product-page-root');if(!host)return false;
 const p=perfumes.find(item=>item.slug===slugOrId||item.id===Number(slugOrId))||perfumes[0];
 const others=perfumes.filter(item=>item.id!==p.id);
 const bottleSrc=asset(p.image),boxSrc=asset(p.boxImage);
 const homeHref=window.ulkaRouter?window.ulkaRouter.href('/'):'/';
 const colHref=window.ulkaRouter?window.ulkaRouter.href('/collections'):'/collections';
 host.innerHTML=`
  <nav class="product-breadcrumb" aria-label="Breadcrumb"><a href="${homeHref}">Home</a><span aria-hidden="true">/</span><a href="${colHref}">Collections</a><span aria-hidden="true">/</span><span>${esc(p.name)}</span></nav>
  <div class="product-page-hero" data-product-id="${p.id}">
   <div class="product-gallery">
    <div class="product-gallery-stage"><img id="product-main-image" data-box="${boxSrc}" data-bottle="${bottleSrc}" src="${bottleSrc}" alt="${esc(p.imageAlt)}"></div>

   </div>
   <div class="product-page-copy">
    <p class="product-page-kicker">${esc(p.category)} · ${esc(p.concentration)} · 50 ml</p>
    <h1>${esc(p.name)}</h1>
    <div class="product-page-price">${priceMarkup(p)} <span class="product-save-tag">Save ₹${(p.originalPrice||1899)-p.price}</span></div>
    <p class="product-page-desc">${esc(p.detailedDescription||p.description)}</p>
    <dl class="product-page-specs">
     <div><dt>Volume</dt><dd>${esc(p.volumeLabel)}</dd></div>
     <div><dt>Category</dt><dd>Unisex</dd></div>
     <div><dt>Notes</dt><dd>${esc(p.notes)}</dd></div>
     <div><dt>Dispatch</dt><dd>Ekart &amp; Shiprocket</dd></div>
    </dl>
    <select hidden aria-hidden="true" data-size="${p.id}"><option value="50" selected>50 ml</option></select>
    <div class="product-page-qty-row">
     <label class="product-page-qty-label" for="detail-quantity">Quantity</label>
     <div class="product-quantity">
      <button type="button" data-product-qty="-1" aria-label="Decrease product quantity">−</button>
      <input id="detail-quantity" type="number" value="1" min="1" max="99" step="1" inputmode="numeric" aria-label="Product quantity">
      <button type="button" data-product-qty="1" aria-label="Increase product quantity">+</button>
     </div>
    </div>
    <div class="product-page-actions">
     <button type="button" class="add" data-add="${p.id}">Add to bag</button>
     <button type="button" class="buy-now" data-buy-now="${p.id}">Buy now</button>
    </div>
   </div>
  </div>
  ${renderReviewsSection(p)}
  <section class="remaining-products-section" aria-labelledby="remaining-heading">
   <h2 id="remaining-heading">Explore the other two fragrances</h2>
   <p>Every ULKA unisex launch edition is crafted in 50 ml Extrait de Parfum at ₹1,499.</p>
   <div class="remaining-products-grid">${others.map((o,i)=>productCard(o,i)).join('')}</div>
  </section>`;
 updateAddButtons();
 return true;
}

function openProduct(id,options={}){
 const p=perfumes.find(item=>item.id===id);if(!p)return;
 if(!options.modalOnly&&window.ulkaRouter){
  window.ulkaRouter.navigate('/product/'+p.slug);
  return;
 }
 const dialog=$('#product-dialog');if(!dialog)return;
 const bottleSrc=asset(p.image),boxSrc=asset(p.boxImage);
 const size='50';
 $('#product-detail-content').innerHTML=`<div class="product-detail-grid" data-product-id="${p.id}">
  <div class="product-detail-photo">
   <img id="dialog-main-image" src="${bottleSrc}" alt="${esc(p.imageAlt)}">
   <div class="detail-thumbs"><button type="button" data-dialog-photo="${bottleSrc}" aria-pressed="true">Bottle</button><button type="button" data-dialog-photo="${boxSrc}" aria-pressed="false">Box packing</button></div>
  </div>
  <div class="product-detail-copy">
   <h2 id="product-dialog-title">${esc(p.name)}</h2>
   <p class="detail-price">${priceMarkup(p)}</p>
   <p class="detail-spec">${esc(p.volumeLabel)} · ${esc(p.concentration)}</p>
   <p>${esc(p.detailedDescription||p.description)}</p>
   <select hidden aria-hidden="true" data-size="${p.id}"><option value="${size}" selected>50 ml</option></select>
   <label class="quantity-label" for="detail-quantity">Quantity</label>
   <div class="product-quantity"><button type="button" data-product-qty="-1" aria-label="Decrease product quantity">−</button><input id="detail-quantity" type="number" value="1" min="1" max="99" step="1" inputmode="numeric" aria-label="Product quantity"><button type="button" data-product-qty="1" aria-label="Increase product quantity">+</button></div>
   <div class="product-card-actions"><button type="button" class="add" data-add="${p.id}">Add to bag</button><button type="button" class="buy-now" data-buy-now="${p.id}">Buy now</button></div>
  </div>
 </div>`;
 updateAddButtons();if(!dialog.open)dialog.showModal();
}

document.addEventListener('click',event=>{
 const photoArrow=event.target.closest('[data-card-photo]');
 if(photoArrow){
  const p=perfumes.find(item=>item.id===Number(photoArrow.dataset.cardPhoto));
  const image=photoArrow.closest('.product')?.querySelector('.product-preview img');
  if(!p||!image)return;
  const next=((Number(image.dataset.photoIndex)||0)+Number(photoArrow.dataset.photoStep)+2)%2;
  image.dataset.photoIndex=String(next);image.src=asset(next?p.boxImage:p.image);image.alt=next?p.boxImageAlt:p.imageAlt;
  image.classList.toggle('is-box-photo',next===1);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)image.animate([{opacity:.25},{opacity:1}],{duration:220,easing:'ease-out'});
  return;
 }
 const thumb=event.target.closest('.product-gallery-thumb');
 if(thumb){
  const mainImg=document.getElementById('product-main-image');
  if(mainImg){mainImg.src=thumb.dataset.gallerySrc;mainImg.alt=thumb.dataset.galleryAlt||''}
  thumb.parentElement.querySelectorAll('.product-gallery-thumb').forEach(b=>b.setAttribute('aria-pressed',String(b===thumb)));
  return;
 }
 const dThumb=event.target.closest('[data-dialog-photo]');
 if(dThumb){
  const img=document.getElementById('dialog-main-image');if(img)img.src=dThumb.dataset.dialogPhoto;
  dThumb.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===dThumb)));
  return;
 }
 const buyBtn=event.target.closest('[data-buy-now]');
 if(buyBtn){
  const p=perfumes.find(item=>item.id===Number(buyBtn.dataset.buyNow));if(!p)return;
  const qtyInput=buyBtn.closest('[data-product-id]')?.querySelector('#detail-quantity');
  const qty=qtyInput?Math.max(1,Math.min(99,Number(qtyInput.value)||1)):1;
  if(!cart.some(item=>item.id===p.id)){cart.push({...p,size:'50',qty,price:p.price});updateBag();}
  window.ulkaRouter?.navigate('/cart');
  return;
 }
 const trigger=event.target.closest('[data-product-open]');
 if(trigger){openProduct(Number(trigger.dataset.productOpen));return}
 const card=event.target.closest('.product');
 if(card&&!event.target.closest('button,a,input,select,option,textarea,label'))openProduct(Number(card.dataset.productId));
});

document.addEventListener('submit',event=>{
 const form=event.target.closest('#product-review-form');
 if(!form)return;
 event.preventDefault();
 if(!form.reportValidity())return;
 const productId=Number(form.dataset.reviewProduct);
 const p=perfumes.find(item=>item.id===productId);if(!p)return;
 const data=Object.fromEntries(new FormData(form));
 const author=String(data.author||'').trim(),comment=String(data.comment||'').trim(),rating=Number(data.rating||5);
 if(!author||!comment)return;
 const reviews=readReviews();
 reviews.push({id:'REV-'+Date.now(),productId,productName:p.name,author,rating,comment,createdAt:new Date().toISOString()});
 saveReviews(reviews);
 renderProductPage(p.slug);
 toast('Thank you. Your review for '+p.name+' has been saved.');
});

window.ulkaOpenProduct=openProduct;
window.ulkaRenderProductPage=renderProductPage;
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2400)}
window.ulkaToast=toast;

function updateAddButtons(){
 document.querySelectorAll('button[data-add]').forEach(button=>{
  const p=perfumes.find(item=>item.id===Number(button.dataset.add));if(!p)return;
  const size='50';
  const added=cart.some(item=>item.id===p.id&&item.size===size);
  button.textContent=added?'Remove from bag':'Add to bag';button.dataset.added=String(added);
  button.setAttribute('aria-pressed',String(added));
  button.setAttribute('aria-label',added?'Remove '+p.name+' from bag':'Add '+p.name+' to bag');
 });
}
function updateBag(){
 updateAddButtons();
 renderCartPage();
 const count=cart.reduce((s,p)=>s+p.qty,0);
 $('#bag-count').textContent=count;
 $('#bag').setAttribute('aria-label',`Open shopping bag, ${count} ${count===1?'item':'items'}`);
 $('#bag-items').innerHTML=cart.length?cart.map((i,n)=>`<div class="bag-row"><div><strong>${esc(i.name)}</strong><small>${i.size} ml · ${money(i.price)} <s class="price-original">${money(i.originalPrice||1899)}</s></small></div><div class="qty"><button data-qty="${n}" data-delta="-1" aria-label="Remove one ${esc(i.name)}">−</button><span>${i.qty}</span><button data-qty="${n}" data-delta="1" aria-label="Add one ${esc(i.name)}">+</button></div></div>`).join(''):'<p class="dialog-note">Your bag is waiting for your first fragrance.</p>';
 $('#subtotal').textContent=money(cart.reduce((s,p)=>s+p.price*p.qty,0));
 document.dispatchEvent?.(new CustomEvent('ulka:bag'));
}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-add]');
 if(a){
  const p=perfumes.find(p=>p.id===+a.dataset.add);if(!p)return;
  const size='50',existing=cart.find(i=>i.id===p.id&&i.size===size);
  if(existing){cart=cart.filter(item=>item!==existing);updateBag();toast(p.name+' removed from your bag');return;}
  selectedSizes.set(p.id,size);
  const quantityInput=a.closest?.('[data-product-id]')?.querySelector('#detail-quantity');
  if(quantityInput&&!quantityInput.reportValidity())return;
  const quantity=quantityInput?Number(quantityInput.value):1;
  if(!Number.isInteger(quantity)||quantity<1||quantity>99){toast('Choose a quantity from 1 to 99.');quantityInput?.focus();return;}
  cart.push({...p,size,qty:quantity,price:productPrice(p)});
  updateBag();toast(p.name+' added to your bag');
 }
 const l=e.target.closest('[data-like]');
 if(l){
  const id=+l.dataset.like;if(!perfumes.some(p=>p.id===id))return;
  liked.has(id)?liked.delete(id):liked.add(id);
  try{localStorage.setItem('ulka.wishlist.v1',JSON.stringify([...liked]));}catch{}
  document.querySelectorAll('[data-like]').forEach(button=>{const product=perfumes.find(p=>p.id===Number(button.dataset.like));if(!product)return;const saved=liked.has(product.id);button.textContent=saved?'♥':'♡';button.setAttribute('aria-pressed',String(saved));button.setAttribute('aria-label',saved?'Remove '+product.name+' from wishlist':'Save '+product.name);});
  renderWishlist();
 }
 const q=e.target.closest('[data-qty]');
 if(q){const item=cart[+q.dataset.qty];if(!item)return;item.qty=Math.min(99,item.qty+Number(q.dataset.delta));cart=cart.filter(i=>i.qty>0);updateBag();document.getElementById('cart-content')?.querySelector(`[data-qty="${q.dataset.qty}"][data-delta="${q.dataset.delta}"]`)?.focus()}
 const remove=e.target.closest('[data-remove-bag]');
 if(remove){cart=cart.filter(item=>item.id!==Number(remove.dataset.removeBag));updateBag();toast('Fragrance removed from your bag');}
 if(e.target.closest('[data-cart-checkout]'))document.getElementById('checkout-start')?.click();
 if(e.target.closest('[data-close]'))e.target.closest('dialog').close();
});
$('#bag').onclick=()=>window.ulkaRouter?.navigate('/cart');
$('#account').onclick=()=>$('#account-dialog').showModal();
$('#menu').onclick=()=>{const open=$('nav')?.classList.toggle('open');$('#menu').setAttribute('aria-expanded',String(Boolean(open)))};
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
updateBag();

window.ulkaBag={
 getItems:()=>cart.map(p=>({id:p.id,slug:p.slug,name:p.name,size:p.size,qty:p.qty,price:p.price,originalPrice:p.originalPrice||1899,image:p.image,boxImage:p.boxImage})),
 restore(items){
  cart=[];
  for(const item of Array.isArray(items)?items:[]){
   const p=perfumes.find(p=>p.id===item?.id),size=String(item?.size||'50');
   if(!p||!(p.sizes||[50]).includes(Number(size))||!Number.isInteger(item.qty)||item.qty<1||item.qty>99||cart.some(i=>i.id===p.id&&i.size===size))continue;
   cart.push({...p,size,qty:item.qty,price:productPrice(p)});
  }
  updateBag();
 },
 clear(){cart=[];updateBag()}
};
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-product-qty]');
 if(!button)return;
 const input=document.getElementById('detail-quantity');if(!input)return;
 input.value=String(Math.max(1,Math.min(99,(Number(input.value)||1)+Number(button.dataset.productQty))));
});

function renderWishlist(){
 const host=document.getElementById('wishlist-products');if(!host)return;
 const saved=perfumes.filter(p=>liked.has(p.id));
 document.getElementById('wishlist-count').textContent=`${saved.length} saved ${saved.length===1?'fragrance':'fragrances'}`;
 host.innerHTML=saved.length?saved.map(productCard).join(''):'<div class="personal-empty"><p>Your next signature is waiting.</p><span>Tap a heart on any fragrance to save it here.</span><a href="/collections">Explore the collection <span aria-hidden="true">↗</span></a></div>';
 updateAddButtons();
}
window.ulkaRenderWishlist=renderWishlist;
document.getElementById('wishlist')?.addEventListener('click',()=>window.ulkaRouter?.navigate('/wishlist'));

function renderCartPage(){
 const host=document.getElementById('cart-content');if(!host)return;
 const total=cart.reduce((sum,item)=>sum+item.price*item.qty,0);
 const count=cart.reduce((sum,item)=>sum+item.qty,0);
 document.getElementById('cart-count').textContent=`${count} ${count===1?'bottle':'bottles'} in your bag`;
 host.innerHTML=cart.length?`<div class="cart-lines">${cart.map((item,index)=>`<article class="cart-line"><a href="/product/${esc(item.slug)}" class="cart-bottle"><img src="${esc(asset(item.image))}" alt="${esc(item.name)} bottle"></a><div class="cart-item-copy"><a href="/product/${esc(item.slug)}"><h2>${esc(item.name)}</h2></a><p>Unisex · ${esc(item.size)} ml · Extrait de Parfum</p><span>${money(item.price)}</span><div class="cart-quantity"><button data-qty="${index}" data-delta="-1" aria-label="Decrease ${esc(item.name)} quantity">−</button><output aria-label="${esc(item.name)} quantity">${item.qty}</output><button data-qty="${index}" data-delta="1" aria-label="Increase ${esc(item.name)} quantity" ${item.qty>=99?'disabled':''}>+</button></div><button class="cart-remove" data-remove-bag="${item.id}" aria-label="Remove ${esc(item.name)} from cart">Remove</button></div><strong class="cart-line-total">${money(item.price*item.qty)}</strong></article>`).join('')}</div><aside class="cart-summary"><p class="personal-eyebrow">Your selection</p><h2>Order summary</h2><dl><dt>Subtotal</dt><dd>${money(total)}</dd></dl><p>Delivery details are confirmed at checkout.</p><button data-cart-checkout class="commerce-primary">Continue to checkout <span aria-hidden="true">↗</span></button><a href="/collections">Continue exploring</a></aside>`:'<div class="personal-empty"><p>Make room for your signature.</p><span>Your bag is waiting for its first fragrance.</span><a href="/collections">Explore the collection <span aria-hidden="true">↗</span></a></div>';
}
window.ulkaRenderCartPage=renderCartPage;

let photoIndex=0;
setInterval(()=>{
 if(document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const image=document.querySelector('#product-main-image, #story > img');
 if(!image)return;
 photoIndex++;
 const sources=image.id==='product-main-image'?[image.dataset.bottle,image.dataset.box]:perfumes.map(p=>asset(p.image));
 const next=sources[photoIndex%sources.length];
 const preload=new Image();preload.src=next;
 preload.onload=()=>{if(!image.isConnected)return;image.animate([{opacity:1,filter:'blur(0px)'},{opacity:0,filter:'blur(5px)'}],{duration:350,fill:'forwards'}).onfinish=()=>{image.src=next;image.alt=image.id==='product-main-image'?(photoIndex%2?'Fragrance presentation box':'Fragrance bottle'):'ULKA '+perfumes[photoIndex%3].name+' bottle';image.animate([{opacity:0,filter:'blur(5px)'},{opacity:1,filter:'blur(0px)'}],{duration:650,fill:'forwards'});};};
},4000);
