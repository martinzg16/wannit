// Shared first-run guide. Illustrations are demonstrations, never browser controls.
const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const steps=[
 {label:'Download',meta:'Free, no account',title:'YOUR NEXT FIND STARTS HERE.',body:'Download wannit for Chrome on your computer. We’ll walk you through to your first save.',tip:'Manual install · Not on the Chrome Web Store yet.',action:'Download wannit — free',scene:'download'},
 {label:'Open the folder',meta:'Unzip the ZIP',title:'ONE FOLDER. EVERYTHING INSIDE.',body:'Open the downloaded ZIP and unzip it. Keep the resulting folder somewhere permanent on your computer.',tip:'Later, pick the folder that contains manifest.json, not the ZIP.',action:'I’ve got the folder',scene:'folder'},
 {label:'Add to Chrome',meta:'Load the folder',title:'MAKE ROOM FOR IT IN CHROME.',body:'Copy the address below into a Chrome tab. Turn on “Developer mode”, click “Load unpacked” and choose the wannit folder.',tip:'If your computer is managed and won’t allow it, check with its administrator.',action:'I’ve loaded it',scene:'install'},
 {label:'Keep it handy',meta:'Pin wannit to the toolbar',title:'ALWAYS ONE CLICK AWAY.',body:'Click the puzzle piece in Chrome’s toolbar. Find wannit and click the pin to keep it within reach.',tip:'Come back to this guide whenever you like. Pinning happens in Chrome, on your side.',action:'Continue',scene:'pin'},
 {label:'Save something',meta:'Photo, price and link',title:'WANT IT? SAVE IT.',body:'Open a product page in any store and click wannit. Check the detected details, pick one or more lists and click Save.',tip:'Try the sample button. It’s a demo: it won’t add anything to your collection.',action:'Next: my lists',scene:'save'},
 {label:'Make it yours',meta:'A place for every idea',title:'YOUR THINGS. YOUR WAY.',body:'Create lists for your plans. One product can live in several. Inside a list, “Add saved items” gathers what you already had.',tip:'Products are added without leaving their other lists. Your data is stored in this browser.',action:'See how to save again',scene:'lists'}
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
 const top=node('div',undefined,'ob-top'),status=node('span'),progress=node('progress');progress.max=installed?3:6;progress.setAttribute('aria-label','Guide step');
 const tag=node('span',installed?'YOU’VE GOT WANNIT':'FROM DOWNLOAD TO FIRST SAVE','ob-kicker');top.append(tag,status,progress);
 const body=node('div',undefined,'ob-body'),rail=node('nav',undefined,'ob-rail');rail.setAttribute('aria-label','Getting started');const content=node('div',undefined,'ob-content'),copy=node('div',undefined,'ob-copy'),visual=node('div',undefined,'ob-visual');
 const eyebrow=node('p',undefined,'ob-kicker'),title=node('h2'),description=node('p',undefined,'ob-description'),extra=node('div',undefined,'ob-extra'),actions=node('div',undefined,'ob-actions'),tip=node('p',undefined,'ob-tip');title.tabIndex=-1;
 copy.append(eyebrow,title,description,extra,actions,tip);content.append(copy,visual);body.append(rail,content);root.replaceChildren(top,body);
 const buttons=[];for(let i=first;i<steps.length;i++){const b=node('button',undefined,'ob-step');b.type='button';b.append(node('span',String(i-first+1).padStart(2,'0'),'ob-number'));const text=node('span');text.append(node('strong',steps[i].label),node('small',steps[i].meta));b.append(text);b.onclick=()=>show(i,true);rail.append(b);buttons.push(b);}
 rail.append(node('p','At your own pace. Jump between steps and come back later.','ob-rail-note'));
 function scene(s){
  visual.replaceChildren();const ghost=node('img',undefined,'ob-ghost');ghost.src=mark;ghost.alt='';visual.append(ghost);
  const browser=node('div',undefined,'ob-browser'),bar=node('div',undefined,'ob-browser-bar');bar.append(node('span','● ● ●','ob-dots'),node('span',s.scene==='install'?'chrome://extensions':'Your next find','ob-address'),node('span','✧','ob-toolbar-icon'));browser.append(bar);
  const canvas=node('div',undefined,'ob-canvas');browser.append(canvas);visual.append(browser,node('p','STEP ILLUSTRATION · YOU DO THIS IN CHROME','ob-caption'));
  if(s.scene==='download'||s.scene==='folder'){
   const folder=node('div',undefined,'ob-folder');folder.append(node('span','↓','ob-folder-arrow'),node('strong',s.scene==='download'?'wannit.zip':'wannit'),node('small',s.scene==='download'?'Your wishlist starts here':'manifest.json · icons · all set'));canvas.append(folder);
   canvas.append(node('div',s.scene==='download'?'No account. No card.':'Unzip → keep the folder','ob-mini-note'));
  }else if(s.scene==='install'){
   const row=node('div',undefined,'ob-chrome-row');row.append(node('strong','Extensions'),node('span','Developer mode  ●','ob-switch-demo'));canvas.append(row,node('div','Load unpacked','ob-load-demo'));const card=node('div',undefined,'ob-extension-card');const img=node('img');img.src=mark;img.alt='';card.append(img,node('strong','wannit'),node('small','Want it? Save it.'));canvas.append(card);
  }else if(s.scene==='pin'){
   const menu=node('div',undefined,'ob-pin-menu');menu.append(node('strong','Extensions'),node('p','Pin your favourites to the toolbar'));const row=node('div',undefined,'ob-pin-row'),img=node('img');img.src=mark;img.alt='';row.append(img,node('strong','wannit'),node('span','⌖','ob-pin-target'));menu.append(row);canvas.append(menu,node('div','One pin. Always within reach.','ob-mini-note'));
  }else{
   const product=node('div',undefined,'ob-demo-product'),photo=node('img');photo.src=art;photo.alt='Sample wooden chair';product.append(photo);const info=node('div');info.append(node('small','SAMPLE PRODUCT'),node('strong','A chair for that corner'),node('b','160,00 €'));product.append(info);canvas.append(product);
   if(s.scene==='save'){
    const save=node('button','Try “Save”','ob-primary');save.type='button';const feedback=node('p','Just a demo.','ob-demo-feedback');feedback.setAttribute('role','status');save.onclick=()=>{const saved=save.getAttribute('aria-pressed')!=='true';save.setAttribute('aria-pressed',String(saved));save.textContent=saved?'Undo in the demo':'Try “Save”';feedback.textContent=saved?'✓ Saved to Home · This is how saving looks':'Just a demo.';animate(product);};save.setAttribute('aria-pressed','false');canvas.append(save,feedback);
   }else{canvas.append(node('div','Home  ·  Gifts  ·  Someday','ob-list-chips'),node('div','＋ Add saved items','ob-load-demo'));}
  }
 }
 function show(next,focus=false){
  index=next;remember(index);const s=steps[index];status.textContent=`Step ${index-first+1} of ${steps.length-first}`;progress.value=index-first+1;
  buttons.forEach((b,i)=>{if(i+first===index)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
  eyebrow.textContent=`${String(index-first+1).padStart(2,'0')} / ${s.label.toLocaleUpperCase('es')}`;title.textContent=s.title;description.textContent=s.body;tip.textContent=s.tip;extra.replaceChildren();actions.replaceChildren();
  if(index===2){const address=node('input');address.value='chrome://extensions';address.readOnly=true;address.setAttribute('aria-label','Chrome extensions address');const copyButton=node('button','Copy address','ob-secondary');copyButton.type='button';const msg=node('p',undefined,'ob-copy-status');msg.setAttribute('role','status');copyButton.onclick=async()=>{try{await navigator.clipboard.writeText(address.value);msg.textContent='Copied. Paste it into a new Chrome tab.';}catch{address.focus();address.select();msg.textContent='Selected. Copy it and paste it into a new Chrome tab.';}};extra.append(address,copyButton,msg);}
  if(index===0){const link=node('a',s.action,'ob-primary');link.href=download;link.download='wannit-chrome.zip';link.onclick=()=>{show(1,true);announce('Download started. Look for the ZIP in your downloads.');};actions.append(link);}
  else if(installed&&index===5){const link=node('a','Create my first list','ob-primary');link.href='wishlist.html?onboarding=list';const view=node('a','See my saved items','ob-secondary');view.href='wishlist.html';actions.append(link,view);}
  else{const nextButton=node('button',s.action,'ob-primary');nextButton.type='button';nextButton.onclick=()=>show(index===5?4:index+1,true);actions.append(nextButton);}
  if(index>first){const back=node('button','Back','ob-secondary');back.type='button';back.onclick=()=>show(index-1,true);actions.append(back);}
  if(!installed&&index===5){tip.textContent='Open wannit from Chrome’s toolbar and go to “Mis guardados” (your saved items) to create your list.';}
  scene(s);animate(content);const active=buttons[index-first];if(rail.scrollWidth>rail.clientWidth)rail.scrollLeft=Math.max(0,active.offsetLeft-rail.offsetLeft-10);if(focus)title.focus({preventScroll:true});
 }
 const live=node('p',undefined,'ob-live');live.setAttribute('role','status');root.append(live);function announce(text){live.textContent=text;}
 show(index);
 return {startDownload(){show(1,true);announce('Download started. Look for the ZIP in your downloads.');},goTo:show};
}
