import {mountOnboarding} from './onboarding.js';
const root=document.querySelector('#installation-guide');
const guide=mountOnboarding(root,{mark:'assets/wannit-symbol.png'});
const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const message=document.querySelector('#mobile-install-note');message.hidden=!mobile;
const acquisition=document.querySelector('#acquisition-bar');
for(const link of document.querySelectorAll('[data-start-install]')){
 if(mobile){link.removeAttribute('download');link.href='#instalar';link.textContent='Continuar en ordenador ↗';}
 link.addEventListener('click',event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;if(mobile){event.preventDefault();}else guide.startDownload();root.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});});
}
if('IntersectionObserver' in window){new IntersectionObserver(entries=>{acquisition.hidden=entries.some(e=>e.isIntersecting);},{threshold:0}).observe(root);}
const copy=document.querySelector('#copy-install-link');copy.addEventListener('click',async()=>{const url='https://martinzg16.github.io/wannit/#instalar';try{await navigator.clipboard.writeText(url);copy.textContent='Enlace copiado ✓';}catch{copy.textContent=url;}});
