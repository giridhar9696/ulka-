// Owner-approved preview only: opt-in browser overrides, with a full restore path.
(() => {
 const defaults=perfumes.map(p=>({id:p.id,price:p.price,originalPrice:p.originalPrice}));
 const bar=document.querySelector('.announcement-bar'),text=bar.querySelector('span').textContent;
 function apply(){
  for(const product of perfumes){Object.assign(product,defaults.find(p=>p.id===product.id));product.previewHidden=false;}
  bar.hidden=false;bar.querySelectorAll('span').forEach(span=>{span.textContent=text;});
  try{
   if(localStorage.getItem('ulka.admin.apply.v1')!=='true')return;
   const value=JSON.parse(localStorage.getItem('ulka.admin.preview.v1')||'null');if(!value)return;
   for(const draft of value.products||[]){const product=perfumes.find(p=>p.id===draft.id);if(product&&Number.isFinite(draft.price)&&draft.price>0&&Number.isFinite(draft.originalPrice)&&draft.originalPrice>=draft.price){product.price=draft.price;product.originalPrice=draft.originalPrice;product.previewHidden=draft.published===false;}}
   const announcement=value.announcement;if(!announcement||typeof announcement.text!=='string')return;
   bar.hidden=announcement.enabled===false;
   bar.querySelectorAll('span').forEach(span=>{span.textContent='';const link=announcement.link;if(typeof link==='string'&&(link.startsWith('/')&&!link.startsWith('//')||/^https:\/\//i.test(link))){const a=document.createElement('a');a.href=link;a.textContent=announcement.text;a.style.color='inherit';span.append(a)}else span.textContent=announcement.text;});
  }catch{}
 }
 apply();window.addEventListener('ulka:admin-preview',apply);
})();
