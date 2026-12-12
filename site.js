'use strict';
const toggle=document.querySelector('#toggle'), nav=document.querySelector('#main-nav');
const setOpen=open=>{toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close':'Menu';nav.classList.toggle('open',open);};
toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setOpen(false);toggle.focus();}});
const form=document.querySelector('#quote');
if(form){
 const service=form.querySelector('#service');
 const preset=new URLSearchParams(location.search).get('service');
 if([...service.options].some(o=>o.value===preset))service.value=preset;
 const compose=()=>{if(!form.reportValidity())return;const f=new FormData(form);const value='Hello Norris, I’d like a quote from Outeniqua Renovations.\n\nTown: '+f.get('town').trim()+'\nService: '+service.selectedOptions[0].text+'\nJob: '+f.get('details').trim();location.assign('https://wa.me/27607202693?text='+encodeURIComponent(value));};
 form.querySelector('#draft').addEventListener('click',compose);
 form.addEventListener('submit',e=>{e.preventDefault();compose();});
}
