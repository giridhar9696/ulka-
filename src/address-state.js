// Suggestions stay local; PIN lookup continues to provide the delivery location.
(() => {
 const states=['Andaman and Nicobar Islands','Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chandigarh','Chhattisgarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jammu and Kashmir','Jharkhand','Karnataka','Kerala','Ladakh','Lakshadweep','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Puducherry','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal'];
 let timer,field,list,active=-1;
 function close(){clearTimeout(timer);list?.remove();list=null;field?.setAttribute('aria-expanded','false');field?.removeAttribute('aria-activedescendant');active=-1;}
 function choose(value){field.value=value;field.dispatchEvent(new Event('change',{bubbles:true}));field.focus();close();}
 function show(query=''){
   close();if(!field?.isConnected)return;
   const matches=states.filter(state=>state.toLowerCase().startsWith(query.toLowerCase()));
   list=document.createElement('div');list.id='state-options';list.className='state-options';list.setAttribute('role','listbox');list.setAttribute('aria-label','Indian states and union territories');
   for(const [i,state]of matches.entries()){const option=document.createElement('button');option.type='button';option.tabIndex=-1;option.role='option';option.id='state-option-'+i;option.textContent=state;option.setAttribute('aria-selected','false');option.addEventListener('click',()=>choose(state));list.append(option)}
   if(!matches.length){const empty=document.createElement('p');empty.textContent='No matching state. You can enter it manually.';list.append(empty)}
   field.closest('label').append(list);field.setAttribute('aria-expanded','true');
 }
 document.addEventListener('focusin',event=>{
  if(event.target.name!=='state'||!event.target.closest('#address-page-form'))return;
  field=event.target;field.setAttribute('role','combobox');field.setAttribute('aria-autocomplete','list');field.setAttribute('aria-expanded','false');field.setAttribute('aria-controls','state-options');field.autocomplete='off';
  show();
 });
 document.addEventListener('input',event=>{
  const target=event.target,form=target.closest('#address-page-form');if(!form)return;
  target.removeAttribute('aria-invalid');const alert=form.querySelector('.address-alert');if(alert)alert.hidden=true;
  if(target.name==='pincode'){close();return}
  if(target.name!=='state')return;
  close();field=target;const query=field.value.trim();if(!query){show();return}if(!/^[a-zA-Z\s-]+$/.test(query))return;
  timer=setTimeout(()=>{
   if(!field.isConnected||document.activeElement!==field)return;
   show(query);
  },300);
 });
 document.addEventListener('keydown',event=>{
  if(event.target!==field)return;
  if(!list&&['ArrowDown','ArrowUp'].includes(event.key))show();
  if(event.key==='Escape'||event.key==='Tab'){close();return}
  if(!list)return;const options=[...list.querySelectorAll('[role=option]')];
  if(['ArrowDown','ArrowUp'].includes(event.key)&&options.length){event.preventDefault();active=(active+(event.key==='ArrowDown'?1:-1)+options.length)%options.length;options.forEach((option,i)=>option.setAttribute('aria-selected',String(i===active)));field.setAttribute('aria-activedescendant',options[active].id);options[active].scrollIntoView?.({block:'nearest'});}
  if(event.key==='Enter'&&active>=0){event.preventDefault();choose(options[active].textContent)}
 });
 document.addEventListener('pointerdown',event=>{if(!event.target.closest('.state-options')&&event.target!==field)close()});
 document.addEventListener('click',event=>{if(event.target===field&&!list)show();if(event.target.closest('[data-dismiss-address-alert]'))event.target.closest('.address-alert').hidden=true});
 window.addEventListener('ulka:route',close);
})();
