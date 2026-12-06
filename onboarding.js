// Shared first-run guide. Illustrations are demonstrations, never browser controls.
const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const steps=[
 {label:'Descarga',meta:'Gratis y sin cuenta',title:'TU PRÓXIMO HALLAZGO EMPIEZA AQUÍ.',body:'Descarga wannit para Chrome en tu ordenador. Te acompañamos hasta tu primer guardado.',tip:'Instalación manual · Aún no está en Chrome Web Store.',action:'Descargar wannit — gratis',scene:'download'},
 {label:'Abre la carpeta',meta:'Descomprime el ZIP',title:'UNA CARPETA. TODO DENTRO.',body:'Abre el ZIP descargado y descomprímelo. Guarda la carpeta resultante en un lugar fijo de tu ordenador.',tip:'Elige después la carpeta que contiene el archivo manifest.json, no el ZIP.',action:'Ya tengo la carpeta',scene:'folder'},
 {label:'Añade a Chrome',meta:'Carga la carpeta',title:'HAZLE UN HUECO EN CHROME.',body:'Copia la dirección de abajo en una pestaña de Chrome. Activa «Modo de desarrollador», pulsa «Cargar descomprimida» y elige la carpeta de wannit.',tip:'Si tu ordenador está gestionado y no permite instalarla, consulta con su administrador.',action:'Ya la he cargado',scene:'install'},
 {label:'Tenla a mano',meta:'Fija wannit en la barra',title:'SIEMPRE A UN CLIC.',body:'Pulsa la pieza de puzle en la barra de Chrome. Busca wannit y pulsa la chincheta para tenerla siempre a mano.',tip:'Puedes volver a esta guía cuando quieras. Fijarla en la barra lo haces tú desde Chrome.',action:'Continuar',scene:'pin'},
 {label:'Guarda algo',meta:'Foto, precio y enlace',title:'LO QUIERES. GUÁRDALO.',body:'Abre la ficha de un producto en una tienda y pulsa wannit. Revisa los datos detectados, elige una o varias listas y pulsa Guardar.',tip:'Prueba el botón del ejemplo. Es una demo: no añadirá productos a tu colección.',action:'Siguiente: mis listas',scene:'save'},
 {label:'Hazlo tuyo',meta:'Un lugar para cada idea',title:'TUS COSAS. A TU MANERA.',body:'Crea listas para tus planes. Un mismo producto puede estar en varias. Dentro de una lista, «Añadir guardados» reúne lo que ya tenías.',tip:'Los productos se añaden sin salir de sus otras listas. Tus datos se guardan en este navegador.',action:'Ver cómo guardar otra vez',scene:'lists'}
];
const key='wannit-guide-v1';
let keyboard=false;
document.addEventListener('keydown',()=>keyboard=true,true);document.addEventListener('pointerdown',()=>keyboard=false,true);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function animate(n){if(keyboard)return;n.getAnimations().forEach(a=>a.cancel());const easing=getComputedStyle(n).getPropertyValue('--ease-out').trim()||'cubic-bezier(.23,1,.32,1)';n.animate(reduced.matches?[{opacity:.5},{opacity:1}]:[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:240,easing});}
function remember(value){try{localStorage.setItem(key,String(value));}catch{}}
function remembered(){try{return Number(localStorage.getItem(key))||0;}catch{return 0;}}
export function mountOnboarding(root,{installed=false,download='downloads/wannit-chrome.zip',art='illustrations/chair.svg',mark='brand/wannit-symbol.png'}={}){
 const first=installed?3:0;let index=Math.max(first,Math.min(5,remembered()));
 root.classList.add('onboard');
 const top=node('div',undefined,'ob-top'),status=node('span'),progress=node('progress');progress.max=installed?3:6;progress.setAttribute('aria-label','Paso de la guía');
 const tag=node('span',installed?'YA TIENES WANNIT':'DE LA DESCARGA AL PRIMER GUARDADO','ob-kicker');top.append(tag,status,progress);
 const body=node('div',undefined,'ob-body'),rail=node('nav',undefined,'ob-rail');rail.setAttribute('aria-label','Pasos para empezar');const content=node('div',undefined,'ob-content'),copy=node('div',undefined,'ob-copy'),visual=node('div',undefined,'ob-visual');
 const eyebrow=node('p',undefined,'ob-kicker'),title=node('h2'),description=node('p',undefined,'ob-description'),extra=node('div',undefined,'ob-extra'),actions=node('div',undefined,'ob-actions'),tip=node('p',undefined,'ob-tip');title.tabIndex=-1;
 copy.append(eyebrow,title,description,extra,actions,tip);content.append(copy,visual);body.append(rail,content);root.replaceChildren(top,body);
 const buttons=[];for(let i=first;i<steps.length;i++){const b=node('button',undefined,'ob-step');b.type='button';b.append(node('span',String(i-first+1).padStart(2,'0'),'ob-number'));const text=node('span');text.append(node('strong',steps[i].label),node('small',steps[i].meta));b.append(text);b.onclick=()=>show(i,true);rail.append(b);buttons.push(b);}
 rail.append(node('p','A tu ritmo. Puedes saltar entre pasos y volver más tarde.','ob-rail-note'));
 function scene(s){
  visual.replaceChildren();const ghost=node('img',undefined,'ob-ghost');ghost.src=mark;ghost.alt='';visual.append(ghost);
  const browser=node('div',undefined,'ob-browser'),bar=node('div',undefined,'ob-browser-bar');bar.append(node('span','● ● ●','ob-dots'),node('span',s.scene==='install'?'chrome://extensions':'Tu próximo hallazgo','ob-address'),node('span','✧','ob-toolbar-icon'));browser.append(bar);
  const canvas=node('div',undefined,'ob-canvas');browser.append(canvas);visual.append(browser,node('p','ILUSTRACIÓN DEL PASO · TÚ LO HACES EN CHROME','ob-caption'));
  if(s.scene==='download'||s.scene==='folder'){
   const folder=node('div',undefined,'ob-folder');folder.append(node('span','↓','ob-folder-arrow'),node('strong',s.scene==='download'?'wannit.zip':'wannit'),node('small',s.scene==='download'?'Tu wishlist empieza aquí':'manifest.json · iconos · todo listo'));canvas.append(folder);
   canvas.append(node('div',s.scene==='download'?'Sin cuenta. Sin tarjeta.':'Descomprime → conserva la carpeta','ob-mini-note'));
  }else if(s.scene==='install'){
   const row=node('div',undefined,'ob-chrome-row');row.append(node('strong','Extensiones'),node('span','Modo de desarrollador  ●','ob-switch-demo'));canvas.append(row,node('div','Cargar descomprimida','ob-load-demo'));const card=node('div',undefined,'ob-extension-card');const img=node('img');img.src=mark;img.alt='';card.append(img,node('strong','wannit'),node('small','Lo quieres. Guárdalo.'));canvas.append(card);
  }else if(s.scene==='pin'){
   const menu=node('div',undefined,'ob-pin-menu');menu.append(node('strong','Extensiones'),node('p','Fija tus favoritas en la barra'));const row=node('div',undefined,'ob-pin-row'),img=node('img');img.src=mark;img.alt='';row.append(img,node('strong','wannit'),node('span','⌖','ob-pin-target'));menu.append(row);canvas.append(menu,node('div','Una chincheta. Siempre a mano.','ob-mini-note'));
  }else{
   const product=node('div',undefined,'ob-demo-product'),photo=node('img');photo.src=art;photo.alt='Silla de madera de ejemplo';product.append(photo);const info=node('div');info.append(node('small','PRODUCTO DE EJEMPLO'),node('strong','Silla para ese rincón'),node('b','160,00 €'));product.append(info);canvas.append(product);
   if(s.scene==='save'){
    const save=node('button','Probar «Guardar»','ob-primary');save.type='button';const feedback=node('p','Solo una demo.','ob-demo-feedback');feedback.setAttribute('role','status');save.onclick=()=>{const saved=save.getAttribute('aria-pressed')!=='true';save.setAttribute('aria-pressed',String(saved));save.textContent=saved?'Deshacer en la demo':'Probar «Guardar»';feedback.textContent=saved?'✓ Guardado en Casa · Así se verá al guardar':'Solo una demo.';animate(product);};save.setAttribute('aria-pressed','false');canvas.append(save,feedback);
   }else{canvas.append(node('div','Casa  ·  Regalos  ·  Algún día','ob-list-chips'),node('div','＋ Añadir guardados','ob-load-demo'));}
  }
 }
 function show(next,focus=false){
  index=next;remember(index);const s=steps[index];status.textContent=`Paso ${index-first+1} de ${steps.length-first}`;progress.value=index-first+1;
  buttons.forEach((b,i)=>{if(i+first===index)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
  eyebrow.textContent=`${String(index-first+1).padStart(2,'0')} / ${s.label.toLocaleUpperCase('es')}`;title.textContent=s.title;description.textContent=s.body;tip.textContent=s.tip;extra.replaceChildren();actions.replaceChildren();
  if(index===2){const address=node('input');address.value='chrome://extensions';address.readOnly=true;address.setAttribute('aria-label','Dirección de las extensiones de Chrome');const copyButton=node('button','Copiar dirección','ob-secondary');copyButton.type='button';const msg=node('p',undefined,'ob-copy-status');msg.setAttribute('role','status');copyButton.onclick=async()=>{try{await navigator.clipboard.writeText(address.value);msg.textContent='Copiada. Pégala en una nueva pestaña de Chrome.';}catch{address.focus();address.select();msg.textContent='Seleccionada. Cópiala y pégala en una nueva pestaña de Chrome.';}};extra.append(address,copyButton,msg);}
  if(index===0){const link=node('a',s.action,'ob-primary');link.href=download;link.download='wannit-chrome.zip';link.onclick=()=>{show(1,true);announce('Descarga solicitada. Busca el ZIP en tus descargas.');};actions.append(link);}
  else if(installed&&index===5){const link=node('a','Crear mi primera lista','ob-primary');link.href='wishlist.html?onboarding=list';const view=node('a','Ver mis guardados','ob-secondary');view.href='wishlist.html';actions.append(link,view);}
  else{const nextButton=node('button',s.action,'ob-primary');nextButton.type='button';nextButton.onclick=()=>show(index===5?4:index+1,true);actions.append(nextButton);}
  if(index>first){const back=node('button','Atrás','ob-secondary');back.type='button';back.onclick=()=>show(index-1,true);actions.append(back);}
  if(!installed&&index===5){tip.textContent='Abre wannit desde la barra de Chrome y entra en «Mis guardados» para crear tu lista.';}
  scene(s);animate(content);const active=buttons[index-first];if(rail.scrollWidth>rail.clientWidth)rail.scrollLeft=Math.max(0,active.offsetLeft-rail.offsetLeft-10);if(focus)title.focus({preventScroll:true});
 }
 const live=node('p',undefined,'ob-live');live.setAttribute('role','status');root.append(live);function announce(text){live.textContent=text;}
 show(index);
 return {startDownload(){show(1,true);announce('Descarga solicitada. Busca el ZIP en tus descargas.');},goTo:show};
}
