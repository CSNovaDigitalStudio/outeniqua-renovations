'use strict';
const viewer=document.querySelector('#photo-viewer');
const photos=[...document.querySelectorAll('.photo-open')];
if(viewer&&typeof viewer.showModal==='function'&&photos.length){
 let idx=0, opener=null;
 const img=viewer.querySelector('#viewer-image'),caption=viewer.querySelector('#viewer-caption'),position=viewer.querySelector('#photo-position'),close=viewer.querySelector('#photo-close');
 function show(i){idx=(i+photos.length)%photos.length;const p=photos[idx];img.src=p.href;img.alt=p.dataset.caption;caption.textContent=p.dataset.caption;position.textContent=(idx+1)+' / '+photos.length;}
 photos.forEach((p,i)=>p.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();opener=p;show(i);viewer.showModal();close.focus();}));
 viewer.querySelector('#photo-prev').addEventListener('click',()=>show(idx-1));
 viewer.querySelector('#photo-next').addEventListener('click',()=>show(idx+1));
 close.addEventListener('click',()=>viewer.close());
 viewer.addEventListener('close',()=>{opener?.focus();img.removeAttribute('src');});
 viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(idx-1);}if(e.key==='ArrowRight'){e.preventDefault();show(idx+1);}});
}
