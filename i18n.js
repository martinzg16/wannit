// Language: the visitor's system language if the site has it, else English. A choice made with
// the switcher is remembered on this device. English is the source; Spanish is applied on top.
(() => {
  const SUPPORTED = ['en', 'es'];
  const STORAGE_KEY = 'wannit-lang';
  const MOUNT = {"selector": ".header .nav > .button.small", "before": true}; // where the switcher goes: { selector, before }
  const ES = {
 "3 products": "3 productos",
 "4 sample products": "4 productos de ejemplo",
 "A LITTLE SILENCE": "UN POCO DE SILENCIO",
 "A PLACE FOR EVERY IDEA": "UN LUGAR PARA CADA IDEA",
 "A chair for that corner": "Silla para ese rincón",
 "A little silence": "Un poco de silencio",
 "A place for every idea": "Un lugar para cada idea",
 "ALWAYS ONE CLICK AWAY.": "SIEMPRE A UN CLIC.",
 "ARE YOURS.": "SON TUYOS.",
 "AS MANY LISTS": "TANTAS LISTAS",
 "AS PLANS.": "COMO PLANES.",
 "Add to Chrome": "Añade a Chrome",
 "Address copied. Paste it into Chrome’s address bar.": "Dirección copiada. Pégala en la barra de Chrome.",
 "All": "Todas",
 "All at hand. Zero rush.": "Todo a mano. Cero prisa.",
 "Already have wannit installed?": "¿Ya tienes wannit instalada?",
 "And your next finds ↗": "Y tus próximos hallazgos ↗",
 "At your own pace. Jump between steps and come back later.": "A tu ritmo. Puedes saltar entre pasos y volver más tarde.",
 "Back": "Atrás",
 "Budget and list export": "Presupuesto y exportación de tu lista",
 "Categories": "Categorías",
 "Categories are suggested as you save. Pick more than one: those sneakers are clothing, sport and your next treat.": "Las categorías se sugieren al guardar. Puedes elegir más de una: esas zapatillas son ropa, deporte y tu próximo capricho.",
 "Chair illustration": "Ilustración de silla",
 "Check the photo, price and categories. Pick a list and get on with your day.": "Revisa foto, precio y categorías. Elige una lista y sigue con tu vida.",
 "Choosing is hard. Saving is easy.": "Lo difícil es elegir. Guardarlo es fácil.",
 "Chrome extensions address": "Dirección de las extensiones de Chrome",
 "Click the puzzle piece in Chrome’s toolbar. Find wannit and click the pin to keep it within reach.": "Pulsa la pieza de puzle en la barra de Chrome. Busca wannit y pulsa la chincheta para tenerla siempre a mano.",
 "Clothing": "Ropa",
 "Clothing · Sport": "Ropa · Deporte",
 "Come back to this guide whenever you like. Pinning happens in Chrome, on your side.": "Puedes volver a esta guía cuando quieras. Fijarla en la barra lo haces tú desde Chrome.",
 "Continue": "Continuar",
 "Continue on a computer ↗": "Continuar en ordenador ↗",
 "Copied. Paste it into a new Chrome tab.": "Copiada. Pégala en una nueva pestaña de Chrome.",
 "Copy address": "Copiar dirección",
 "Copy link for another computer ↗": "Copiar enlace para otro ordenador ↗",
 "Copy the address below into a Chrome tab. Turn on “Developer mode”, click “Load unpacked” and choose the wannit folder.": "Copia la dirección de abajo en una pestaña de Chrome. Activa «Modo de desarrollador», pulsa «Cargar descomprimida» y elige la carpeta de wannit.",
 "Copy this address: chrome://extensions": "Copia esta dirección: chrome://extensions",
 "Create lists for your plans. One product can live in several. Inside a list, “Add saved items” gathers what you already had.": "Crea listas para tus planes. Un mismo producto puede estar en varias. Dentro de una lista, «Añadir guardados» reúne lo que ya tenías.",
 "Create my first list": "Crear mi primera lista",
 "Daily sneakers": "Zapatillas de diario",
 "Deals": "Ofertas",
 "Demo with sample products and prices. Your real collection lives in the extension.": "Demo con productos y precios de ejemplo. Tu colección real vive en la extensión.",
 "Detected discounts": "Descuentos detectados",
 "Detection depends on each site. You can always review the details before saving.": "La detección depende de cada web. Siempre puedes revisar los datos antes de guardar.",
 "Developer mode  ●": "Modo de desarrollador  ●",
 "Does it work on any store?": "¿Funciona en cualquier tienda?",
 "Download": "Descarga",
 "Download for Chrome": "Descargar para Chrome",
 "Download for Chrome — free": "Descargar para Chrome — gratis",
 "Download free ↓": "Descargar gratis ↓",
 "Download started. Look for the ZIP in your downloads.": "Descarga solicitada. Busca el ZIP en tus descargas.",
 "Download the ZIP, unzip it and open chrome://extensions in Chrome. Turn on “Developer mode”, click “Load unpacked” and select the folder that contains manifest.json.": "Descarga el ZIP, descomprímelo y abre chrome://extensions en Chrome. Activa «Modo de desarrollador», pulsa «Cargar descomprimida» y selecciona la carpeta que contiene manifest.json.",
 "Download wannit": "Descargar wannit",
 "Download wannit for Chrome on your computer. We’ll walk you through to your first save.": "Descarga wannit para Chrome en tu ordenador. Te acompañamos hasta tu primer guardado.",
 "Download wannit — free": "Descargar wannit — gratis",
 "EACH THING": "CADA COSA",
 "EVERYTHING": "TODO LO QUE",
 "Early version for Chrome": "Versión inicial para Chrome",
 "Every plan starts with something you love.": "Un plan empieza con algo que te gusta.",
 "Everyday sneakers": "Zapatillas para todos los días",
 "Everything you need to save": "Todo lo que necesitas para guardar",
 "Export a copy of your products as JSON from your wishlist. Your collection, outside the browser too.": "Exporta una copia de tus productos en JSON desde tu wishlist. Tu colección, también fuera del navegador.",
 "Extensions": "Extensiones",
 "FAIR QUESTIONS.": "DUDAS RAZONABLES.",
 "FAQ": "Preguntas frecuentes",
 "FOR EVERY DAY": "PARA TODOS LOS DÍAS",
 "FOR THE HOME": "PARA CASA",
 "FREE.": "GRATIS.",
 "FROM DIFFERENT STORES. IN ONE LIST.": "DE TIENDAS DISTINTAS. EN UNA MISMA LISTA.",
 "FROM DOWNLOAD TO FIRST SAVE": "DE LA DESCARGA AL PRIMER GUARDADO",
 "FROM “I WANT IT” TO “IT'S SAVED”": "DEL «LO QUIERO» AL «YA LO TENGO GUARDADO»",
 "Fewer tabs. More clarity. Your shopping wishlist, free and with no account.": "Menos pestañas. Más claridad. Tu wishlist de compras, gratis y sin cuenta.",
 "Filter down to discounted products.": "Filtra los productos con descuento.",
 "Filter the demo": "Filtrar la demo",
 "Filter your collection, compare, and go back to the store once you're sure.": "Filtra tu colección, compara y vuelve a la tienda cuando lo tengas claro.",
 "Footer": "Pie de página",
 "For the home": "Para casa",
 "Free · No account · For Chrome": "Gratis · Sin cuenta · Para Chrome",
 "Free, no account": "Gratis y sin cuenta",
 "Free, no sign-up, at your own pace.": "Gratis, sin registro y a tu ritmo.",
 "GOOD IDEAS, GOOD LIGHT": "BUENAS IDEAS, BUENA LUZ",
 "Get started with wannit": "Empezar con wannit",
 "Getting started": "Pasos para empezar",
 "GitHub privacy ↗": "Privacidad de GitHub ↗",
 "Guide step": "Paso de la guía",
 "HOW IT WORKS": "CÓMO FUNCIONA",
 "Headphones illustration": "Ilustración de auriculares",
 "Hide extra categories": "Ocultar más categorías",
 "Home": "Hogar",
 "Home  ·  Gifts  ·  Someday": "Casa  ·  Regalos  ·  Algún día",
 "How it works": "Cómo funciona",
 "IF IT'S ON SALE,": "SI ESTÁ DE OFERTA,",
 "IN CASE YOU WERE WONDERING": "POR SI TE LO ESTABAS PREGUNTANDO",
 "IN ITS PLACE.": "EN SU SITIO.",
 "If your computer is managed and won’t allow it, check with its administrator.": "Si tu ordenador está gestionado y no permite instalarla, consulta con su administrador.",
 "Illustrated chair and lamp": "Silla y lámpara ilustradas",
 "Illustrated headphones": "Auriculares ilustrados",
 "Illustrated sneakers": "Zapatillas ilustradas",
 "Illustrative example": "Ejemplo ilustrativo",
 "Illustrative lists. Your real lists are saved in your browser from the extension.": "Listas ilustrativas. Tus listas reales se guardan en el navegador desde la extensión.",
 "In the extension's local storage, in your browser profile. wannit has no accounts and no sync server. Photos load from the stores. This site sets no cookies of its own; GitHub Pages serves it and may process technical access data.": "En el almacenamiento local de la extensión, en tu perfil de navegador. Wannit no tiene cuentas ni servidor de sincronización. Las fotos se cargan desde las tiendas. Esta landing no incluye analítica ni cookies propias; GitHub Pages sirve la web y puede procesar datos técnicos de acceso.",
 "Install the extension.": "Instala la extensión.",
 "Install, save, browse. The extension reads the page only when you open it, to pick up that product.": "Instala, guarda y mira. La extensión lee la página cuando tú la abres, para recoger ese producto.",
 "Is it on the Chrome Web Store?": "¿Está en la Chrome Web Store?",
 "I’ve got the folder": "Ya tengo la carpeta",
 "I’ve loaded it": "Ya la he cargado",
 "Just a demo.": "Solo una demo.",
 "Just you": "Solo tú",
 "Keep it handy": "Tenla a mano",
 "Lamp illustration": "Ilustración de lámpara",
 "Later, pick the folder that contains manifest.json, not the ZIP.": "Elige después la carpeta que contiene el archivo manifest.json, no el ZIP.",
 "Link copied ✓": "Enlace copiado ✓",
 "Lists": "Listas",
 "Load the folder": "Carga la carpeta",
 "Load unpacked": "Cargar descomprimida",
 "MAKE ROOM FOR IT IN CHROME.": "HAZLE UN HUECO EN CHROME.",
 "Main": "Principal",
 "Make it yours": "Hazlo tuyo",
 "Manual install · Not on the Chrome Web Store yet.": "Instalación manual · Aún no está en Chrome Web Store.",
 "Multiple categories and search": "Categorías múltiples y búsqueda",
 "NEVER LOSE A THING.": "NO PIERDES NADA.",
 "NO ACCOUNT.": "SIN CUENTA.",
 "NO SMALL PRINT.": "Y SIN LETRA PEQUEÑA.",
 "NO STRINGS.": "SIN RODEOS.",
 "Next getaway": "Próxima escapada",
 "Next: my lists": "Siguiente: mis listas",
 "No account. No card.": "Sin cuenta. Sin tarjeta.",
 "No deals here.": "Por aquí no hay ofertas.",
 "No links lost in your notes. No screenshots you never open again. No fourteen tabs left open “just in case”.": "Sin enlaces perdidos en notas. Sin capturas que nunca vuelves a abrir. Sin catorce pestañas «por si acaso».",
 "Not showing up after loading the folder?": "¿No aparece al cargar la carpeta?",
 "Not yet. You can download the early version and install it manually from Chrome's extensions page. There's a step-by-step guide below. For now it's built for Chrome on desktop; there's no Safari version yet.": "Aún no. Puedes descargar la versión inicial e instalarla manualmente desde la página de extensiones de Chrome. Abajo tienes una guía paso a paso. Por ahora la instalación está pensada para Chrome en ordenador; Safari todavía no tiene una versión publicada.",
 "ON YOUR RADAR": "EN TU RADAR",
 "ONE": "SOLO",
 "ONE FOLDER. EVERYTHING INSIDE.": "UNA CARPETA. TODO DENTRO.",
 "One button in your browser toolbar. Your place to save things starts there.": "Un botón en la barra del navegador. Tu sitio para guardar empieza ahí.",
 "One click saves that find with its photo, price and link. You decide whether to buy it. Or leave it there for six months. No judgement.": "Un clic y guardas ese hallazgo con su foto, su precio y su enlace. Tú decides si lo compras. O si lo dejas ahí seis meses. Sin juzgar.",
 "One download and a few steps in Chrome.": "Una descarga y unos pasos en Chrome.",
 "One less tab in your head.": "Una pestaña menos en tu cabeza.",
 "One pin. Always within reach.": "Una chincheta. Siempre a mano.",
 "One product can live in several lists. Inside a list, “Add saved items” gathers what you already had. Covers are built from your products.": "Un mismo producto puede estar en varias listas. Dentro de una lista, «Añadir guardados» reúne lo que ya tenías. Las portadas se forman con tus productos.",
 "Open a product page in any store and click wannit. Check the detected details, pick one or more lists and click Save.": "Abre la ficha de un producto en una tienda y pulsa wannit. Revisa los datos detectados, elige una o varias listas y pulsa Guardar.",
 "Open the downloaded ZIP and unzip it. Keep the resulting folder somewhere permanent on your computer.": "Abre el ZIP descargado y descomprímelo. Guarda la carpeta resultante en un lugar fijo de tu ordenador.",
 "Open the folder": "Abre la carpeta",
 "Open wannit from Chrome’s toolbar and go to “Mis guardados” (your saved items) to create your list.": "Abre wannit desde la barra de Chrome y entra en «Mis guardados» para crear tu lista.",
 "Original price": "Precio original",
 "PLACE.": "SITIO.",
 "PRICES WITH CONTEXT": "PRECIOS CON CONTEXTO",
 "Personal lists with automatic covers": "Listas personales y portadas automáticas",
 "Photo, price and link": "Foto, precio y enlace",
 "Pin wannit to the toolbar": "Fija wannit en la barra",
 "Pin your favourites to the toolbar": "Fija tus favoritas en la barra",
 "Price": "Precio",
 "Privacy": "Privacidad",
 "Privacy, plainly": "Privacidad en claro",
 "Products are added without leaving their other lists. Your data is stored in this browser.": "Los productos se añaden sin salir de sus otras listas. Tus datos se guardan en este navegador.",
 "Products with photo, price and link": "Productos con foto, precio y enlace",
 "READY WHEN YOU ARE": "LISTO PARA ENCONTRARLO",
 "Replace the files in the same folder, click the reload button on wannit's card in Chrome's extensions page, and refresh your wishlist. Keep the folder and don't uninstall the extension, so your saved items stay put.": "Sustituye los archivos en la misma carpeta, pulsa «Recargar» en la tarjeta de wannit en las extensiones de Chrome y actualiza tu wishlist. Conserva la carpeta y no desinstales la extensión para mantener tus guardados.",
 "SAMPLE PRODUCT": "PRODUCTO DE EJEMPLO",
 "START HERE.": "EMPIEZA AQUÍ.",
 "STEP ILLUSTRATION · YOU DO THIS IN CHROME": "ILUSTRACIÓN DEL PASO · TÚ LO HACES EN CHROME",
 "Safely saved, no rush at all.": "Bien guardado, sin ninguna prisa.",
 "Safely saved.": "Bien guardado.",
 "Sample view": "Vista de ejemplo",
 "Sample wooden chair": "Silla de madera de ejemplo",
 "Save chair in the demo": "Guardar silla en la demo",
 "Save headphones in the demo": "Guardar auriculares en la demo",
 "Save lamp in the demo": "Guardar lámpara en la demo",
 "Save now. Decide later. © 2026": "Guarda ahora. Decide después. © 2026",
 "Save products from your favourite stores with photo, price and link. Organise your wishlist, spot detected discounts and decide calmly. Free, no account.": "Guarda productos de tus tiendas favoritas con foto, precio y enlace. Organiza tu wishlist, descubre los descuentos detectados y decide con calma. Gratis y sin cuenta.",
 "Save sneakers in the demo": "Guardar zapatillas en la demo",
 "Save something": "Guarda algo",
 "Save what you like.": "Guarda lo que te guste.",
 "Saved": "Guardados",
 "Saved in this demo. That easy.": "Guardado en esta demo. Así de fácil.",
 "Saved price": "Precio guardado",
 "See Chrome's steps ↗": "Ver los pasos de Chrome ↗",
 "See how to save again": "Ver cómo guardar otra vez",
 "See it all together.": "Míralo todo junto.",
 "See my saved items": "Ver mis guardados",
 "See what your list adds up to before you decide.": "Mira cuánto suma tu lista antes de decidir.",
 "Selected. Copy it and paste it into a new Chrome tab.": "Seleccionada. Cópiala y pégala en una nueva pestaña de Chrome.",
 "Show more categories": "Mostrar más categorías",
 "Skip to content": "Saltar al contenido",
 "Sneakers illustration": "Ilustración de zapatillas",
 "Someday": "Algún día",
 "Sport": "Deporte",
 "Start your first list": "Empieza tu primera lista",
 "TAKE IT WITH YOU": "LLÉVATELO",
 "THE EASIEST PRICE TO COMPARE": "EL PRECIO MÁS FÁCIL DE COMPARAR",
 "THREE STEPS AND YOU": "TRES PASOS Y YA",
 "TRY YOUR FUTURE WISHLIST": "PRUEBA TU FUTURA WISHLIST",
 "Table lamp": "Lámpara de mesa",
 "Tech": "Tecnología",
 "Tech · Wellbeing": "Tecnología · Salud",
 "That corner you're already picturing.": "Ese rincón que ya te estás imaginando.",
 "The chair for your next cosy corner": "La silla de tu próximo rincón",
 "The current price, the previous one and what you save. When a store publishes a discount and wannit spots it, it's right there in front of you.": "El precio actual, el anterior y lo que te ahorras. Cuando la tienda publica un descuento y wannit lo detecta, lo tienes a la vista.",
 "The extension installs in Chrome on a computer. Save this link to pick up there. Meanwhile, you can try the demo.": "La extensión se instala en Chrome para ordenador. Guarda este enlace para continuar allí. Mientras tanto, puedes probar la demo.",
 "The new flat, the gifts, that “someday”. Create a list from the extension or your wishlist and save each find where it belongs.": "El piso nuevo, los regalos o ese «algún día». Crea una lista desde la extensión o tu wishlist y guarda cada hallazgo donde tenga sentido.",
 "They're stored in your browser. You don't need to send us your list or create an account to use wannit.": "Se guardan en tu navegador. No necesitas enviarnos tu lista ni crear una cuenta para usar wannit.",
 "Try another category or turn off “Deals only”.": "Prueba otra categoría o desactiva «Solo ofertas».",
 "Try the demo": "Prueba la demo",
 "Try the sample button. It’s a demo: it won’t add anything to your collection.": "Prueba el botón del ejemplo. Es una demo: no añadirá productos a tu colección.",
 "Try “Save”": "Probar «Guardar»",
 "Turn on alerts for Nike Spain and Everyday Better Club. On other stores, save again to refresh the price.": "Activa alertas en Nike España y Everyday Better Club. En otras tiendas, vuelve a guardar para actualizar el precio.",
 "Undo in the demo": "Deshacer en la demo",
 "Unsaved in the demo. Your real wishlist doesn’t change.": "Desmarcado en la demo. Tu wishlist real no cambia.",
 "Unzip the ZIP": "Descomprime el ZIP",
 "Unzip the ZIP first and select the folder that contains manifest.json. If Chrome shows an error, check you didn't select the outer folder.": "Descomprime primero el ZIP y selecciona la carpeta que contiene manifest.json. Si Chrome indica un error, comprueba que no has seleccionado la carpeta exterior.",
 "Unzip → keep the folder": "Descomprime → conserva la carpeta",
 "WANT IT? SAVE IT.": "LO QUIERES. GUÁRDALO.",
 "WE'LL WALK YOU THROUGH.": "TE ACOMPAÑAMOS.",
 "WHENEVER YOU LIKE.": "CUANDO QUIERAS.",
 "Want it? Save it.": "Lo quieres. Guárdalo.",
 "Wellbeing": "Salud",
 "Where is my data stored?": "¿Dónde se guardan mis datos?",
 "Will it tell me when a price drops?": "¿Me avisará si baja un precio?",
 "Wireless headphones": "Auriculares inalámbricos",
 "Wooden chair": "Silla de madera",
 "YOU WANT, IN": "QUIERES, EN UN",
 "YOU'LL KNOW.": "QUE SE NOTE.",
 "YOUR NEXT COSY CORNER": "TU PRÓXIMO RINCÓN",
 "YOUR NEXT FAVOURITE": "TU PRÓXIMO FAVORITO",
 "YOUR NEXT FIND STARTS HERE.": "TU PRÓXIMO HALLAZGO EMPIEZA AQUÍ.",
 "YOUR SAVED ITEMS": "TUS GUARDADOS",
 "YOUR SPACE, FOR REAL": "TU ESPACIO, DE VERDAD",
 "YOUR THINGS. YOUR WAY.": "TUS COSAS. A TU MANERA.",
 "YOU’VE GOT WANNIT": "YA TIENES WANNIT",
 "You can turn on an alert per product on supported stores: Nike Spain and Everyday Better Club. wannit checks the price while Chrome is open and shows drops in your wishlist. On other stores, save the product again to refresh it.": "Puedes activar una alerta por producto en las tiendas compatibles: Nike España y Everyday Better Club. Wannit comprueba el precio mientras Chrome está abierto y muestra las bajadas en la wishlist. En otras tiendas, vuelve a guardar el producto para actualizarlo.",
 "You save": "Te ahorras",
 "Your favourites. All here.": "Tus favoritos. Todos aquí.",
 "Your new favourite button ↑": "Tu nuevo botón favorito ↑",
 "Your next find": "Tu próximo hallazgo",
 "Your space · wannit": "Tu espacio · wannit",
 "Your wishlist starts here": "Tu wishlist empieza aquí",
 "manifest.json · icons · all set": "manifest.json · iconos · todo listo",
 "no subscription": "sin suscripción",
 "smarter and decide calmly.": "mejor y decidir con calma.",
 "that-store-you-love.com": "esa-tienda-que-te-gusta.com",
 "wannit icon": "Icono de wannit",
 "wannit tries to read the product from the page you have open. Some stores publish their data better than others: check the photo, price and category before saving. If the price or name is missing, you can fill it in.": "Wannit intenta leer el producto de la página que tienes abierta. Algunas tiendas publican mejor sus datos que otras: revisa la foto, el precio y la categoría antes de guardar. Si falta el precio o el nombre, puedes completarlo.",
 "wannit — Everything you want, in one place.": "wannit — Todo lo que quieres, en un solo sitio.",
 "wannit, back to top": "wannit, volver al inicio",
 "wannit, home": "wannit, inicio",
 "↘ Deals only": "↘ Solo ofertas",
 "● Discount detected": "● Descuento detectado",
 "✓ Saved to Home · This is how saving looks": "✓ Guardado en Casa · Así se verá al guardar",
 "✓ Your data, in your browser": "✓ Tus datos, en tu navegador",
 "✓ Zero subscriptions": "✓ Cero suscripciones",
 "✓   Saved to Clothing": "✓   Guardado en Ropa",
 "＋ Add saved items": "＋ Añadir guardados"
};
  const RULES = [
    [/^(\d+) sample products?$/, m => `${m[1]} ${m[1] === '1' ? 'producto de ejemplo' : 'productos de ejemplo'}`],
    [/^Step (\d+) of (\d+)$/, m => `Paso ${m[1]} de ${m[2]}`],
    [/^(\d+) \/ (.+)$/, (m, t) => `${m[1]} / ${t(m[2]) ?? m[2]}`],
  ];

  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const detect = () => {
    const saved = read(STORAGE_KEY);
    if (SUPPORTED.includes(saved)) return saved;
    const system = ((navigator.languages && navigator.languages[0]) || navigator.language || '').slice(0, 2).toLowerCase();
    return SUPPORTED.includes(system) ? system : 'en';
  };

  const lang = detect();
  const root = document.documentElement;
  root.lang = lang;

  const UPPER = {};
  for (const [en, es] of Object.entries(ES)) UPPER[en.toLocaleUpperCase('en')] = es.toLocaleUpperCase('es');
  const translate = text => {
    if (ES[text] !== undefined) return ES[text];
    if (UPPER[text] !== undefined) return UPPER[text];
    for (const [pattern, replace] of RULES) {
      const match = text.match(pattern);
      if (match) return replace(match, translate);
    }
    return null;
  };

  const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT']);
  const ATTRS = ['aria-label', 'alt', 'title', 'placeholder'];
  const textNode = node => {
    const raw = node.nodeValue, key = raw.trim();
    if (!key) return;
    const value = translate(key);
    if (value !== null && value !== key) node.nodeValue = raw.replace(key, value);
  };
  const element = el => {
    for (const name of ATTRS) {
      const raw = el.getAttribute(name);
      if (!raw) continue;
      const value = translate(raw.trim());
      if (value !== null && value !== raw) el.setAttribute(name, value);
    }
    if (el.matches('meta[name="description"]')) {
      const value = translate(el.content);
      if (value) el.content = value;
    }
  };
  const walk = start => {
    if (start.nodeType === Node.TEXT_NODE) return textNode(start);
    if (start.nodeType !== Node.ELEMENT_NODE || SKIP.has(start.tagName)) return;
    element(start);
    const walker = document.createTreeWalker(start, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: n => n.nodeType === Node.ELEMENT_NODE && SKIP.has(n.tagName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) n.nodeType === Node.TEXT_NODE ? textNode(n) : element(n);
  };

  const switcher = () => {
    const mount = document.querySelector(MOUNT.selector);
    if (!mount) return;
    const group = document.createElement('div');
    group.className = 'lang-switch';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', lang === 'es' ? 'Idioma' : 'Language');
    for (const [code, name] of [['en', 'English'], ['es', 'Español']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.lang = code;
      button.textContent = code.toUpperCase();
      button.title = name;
      button.setAttribute('aria-label', name);
      button.setAttribute('aria-pressed', String(code === lang));
      button.addEventListener('click', () => {
        if (code === lang) return;
        write(STORAGE_KEY, code);
        location.reload();
      });
      group.append(button);
    }
    MOUNT.before ? mount.before(group) : mount.prepend(group);
  };

  if (lang !== 'es') { document.addEventListener('DOMContentLoaded', switcher); return; }

  // Hide until the Spanish copy is in place, so English never flashes. Fail open after 1.5 s.
  root.style.visibility = 'hidden';
  const reveal = () => { root.style.visibility = ''; };
  const failsafe = setTimeout(reveal, 1500);
  document.addEventListener('DOMContentLoaded', () => {
    walk(root);
    switcher();
    new MutationObserver(records => {
      for (const r of records) {
        if (r.type === 'childList') r.addedNodes.forEach(walk);
        else if (r.type === 'characterData') textNode(r.target);
        else if (r.type === 'attributes' && r.target.nodeType === Node.ELEMENT_NODE) element(r.target);
      }
    }).observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    clearTimeout(failsafe);
    reveal();
  });
})();
