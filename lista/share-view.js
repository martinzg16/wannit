import { decodeFragment, money, hostOf } from './share-codec.js';
const $ = selector => document.querySelector(selector);
const el = (tag, text, className) => { const n = document.createElement(tag); if (text) n.textContent = text; if (className) n.className = className; return n; };
const ILLUSTRATIONS = ['shoe', 'headphones', 'lamp', 'chair'];

function placeholder(visual, index) {
  const img = el('img', null, 'sv-illustration'); img.src = `illustrations/${ILLUSTRATIONS[index % 4]}.svg`; img.alt = ''; visual.append(img);
}
function card(item, index) {
  const card = el('article', null, 'sv-card');
  const visual = el('a', null, 'sv-visual'); visual.href = item.url; visual.target = '_blank'; visual.rel = 'noopener noreferrer'; visual.setAttribute('aria-label', `Ver ${item.title} en la tienda`);
  if (item.image) { const img = el('img'); img.src = item.image; img.alt = ''; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer'; img.onerror = () => { img.remove(); placeholder(visual, index); }; visual.append(img); }
  else placeholder(visual, index);
  if (item.originalPrice) visual.append(el('span', `−${Math.round((1 - item.price / item.originalPrice) * 100)} %`, 'sv-badge'));
  const body = el('div', null, 'sv-body');
  body.append(el('p', hostOf(item.url), 'sv-store'), el('h2', item.title));
  if (item.price !== null) { const line = el('p', null, 'sv-price'); line.append(el('strong', money(item.price, item.currency))); if (item.originalPrice) line.append(el('del', money(item.originalPrice, item.currency))); body.append(line); }
  if (item.notes) { const note = el('p', null, 'sv-note'); note.append(el('span', 'Nota'), document.createTextNode(item.notes)); body.append(note); }
  const shop = el('a', 'Ver en la tienda ↗', 'sv-button'); shop.href = item.url; shop.target = '_blank'; shop.rel = 'noopener noreferrer'; body.append(shop);
  card.append(visual, body); return card;
}
function dateLabel(value) { try { return new Date(value + 'T12:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }); } catch { return ''; } }
async function show() {
  $('#sv-list').hidden = true; $('#sv-error').hidden = true; $('#sv-loading').hidden = false;
  try {
    const list = await decodeFragment(location.hash);
    if (!list.items.length) throw new Error('empty');
    $('#sv-kicker').textContent = list.from ? `LA LISTA DE ${list.from.toLocaleUpperCase('es')}` : 'UNA LISTA PARA REGALAR';
    $('#sv-title').textContent = list.listName.toLocaleUpperCase('es');
    $('#sv-message').hidden = !list.message; $('#sv-message').textContent = list.message;
    const count = list.items.length, date = list.date ? dateLabel(list.date) : '';
    $('#sv-meta').textContent = `${count} ${count === 1 ? 'idea' : 'ideas'}${date ? ` · compartida el ${date}` : ''}`;
    $('#sv-grid').replaceChildren(...list.items.map(card));
    document.title = `${list.listName}${list.from ? ` · ${list.from}` : ''} · wannit`;
    $('#sv-list').hidden = false;
  } catch {
    document.title = 'Enlace incompleto · wannit';
    $('#sv-error').hidden = false;
  } finally { $('#sv-loading').hidden = true; }
}
addEventListener('hashchange', show);
show();
