import { decodeFragment, money, hostOf } from './share-codec.js';
const $ = selector => document.querySelector(selector);
// Data from the link only ever reaches the page through textContent / attributes, never innerHTML.
const el = (tag, text, className) => { const n = document.createElement(tag); if (text) n.textContent = text; if (className) n.className = className; return n; };
const hidden = node => { node.setAttribute('aria-hidden', 'true'); return node; };
const ILLUSTRATIONS = ['shoe', 'headphones', 'lamp', 'chair'];
const TINTS = ['tint-a', 'tint-b', 'tint-c', 'tint-d'];

function placeholder(photo, index) {
  const img = el('img', null, 'sv-illustration'); img.src = `illustrations/${ILLUSTRATIONS[index % 4]}.svg`; img.alt = ''; photo.append(img);
}
function card(item, index) {
  const card = el('article', null, 'sv-card');
  const photo = el('div', null, `sv-photo ${TINTS[index % 4]}`);
  if (item.image) {
    const img = el('img', null, 'sv-product'); img.src = item.image; img.alt = item.title; img.loading = 'lazy'; img.decoding = 'async'; img.referrerPolicy = 'no-referrer';
    img.onerror = () => { img.remove(); placeholder(photo, index); }; photo.append(img);
  } else placeholder(photo, index);
  if (item.originalPrice) photo.append(el('span', `−${Math.round((1 - item.price / item.originalPrice) * 100)}%`, 'sv-badge'));
  const store = hostOf(item.url);
  card.append(photo, el('p', store, 'sv-mono sv-store'), el('h2', item.title, 'sv-name'));
  if (item.price !== null) {
    const line = el('p', null, 'sv-price'); line.append(el('strong', money(item.price, item.currency)));
    if (item.originalPrice) { const was = el('del', money(item.originalPrice, item.currency)); was.setAttribute('aria-label', `antes ${money(item.originalPrice, item.currency)}`); line.append(was); }
    card.append(line);
  }
  if (item.notes) { const note = el('p', null, 'sv-note'); note.append(el('span', 'Nota', 'sv-mono'), document.createTextNode(item.notes)); card.append(note); }
  // One link per card; its ::after covers the whole card so the photo is clickable too.
  const shop = el('a', null, 'sv-shop'); shop.href = item.url; shop.target = '_blank'; shop.rel = 'noopener noreferrer';
  shop.setAttribute('aria-label', `Ver ${item.title} en la tienda${store ? ` (${store})` : ''}`);
  shop.append('Ver en la tienda ', hidden(el('span', '↗')));
  card.append(shop); return card;
}
/** "27 nov" (or "27 nov 2025" when it is not this year). */
function shortDate(value, today = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return '';
  const date = new Date(value + 'T12:00:00'); if (Number.isNaN(date.getTime())) return '';
  const options = { day: 'numeric', month: 'short' }; if (date.getFullYear() !== today.getFullYear()) options.year = 'numeric';
  return date.toLocaleDateString('es-ES', options).replace(/\./g, '').replace(/ de /g, ' ');
}
function metaLine(list) {
  const count = list.items.length, date = shortDate(list.date), priced = list.items.some(item => item.price !== null);
  return [`${count} ${count === 1 ? 'idea' : 'ideas'}`, date && `${priced ? 'precios del' : 'compartida el'} ${date}`].filter(Boolean).join(' · ');
}
async function show() {
  $('#sv-list').hidden = true; $('#sv-error').hidden = true; $('#sv-loading').hidden = false;
  try {
    const list = await decodeFragment(location.hash);
    if (!list.items.length) throw new Error('empty');
    $('#sv-kicker').textContent = list.from ? `La lista de ${list.from}` : 'Una lista para regalar';
    const title = $('#sv-title'); title.replaceChildren(list.listName);
    if (!/[.!?…]$/.test(list.listName)) title.append(hidden(el('span', '.', 'sv-dot')));
    $('#sv-message').hidden = !list.message; $('#sv-message').textContent = list.message;
    $('#sv-meta').textContent = metaLine(list);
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
