import { decodeFragment, money, hostOf } from './share-codec.js';
import { occasion, initial, titleOf, sealSvg, TINTS, ILLUSTRATIONS } from './share-theme.js';
const $ = selector => document.querySelector(selector);
// Data from the link only ever reaches the page through textContent / attributes, never innerHTML.
const el = (tag, text, className) => { const n = document.createElement(tag); if (text) n.textContent = text; if (className) n.className = className; return n; };
const hidden = node => { node.setAttribute('aria-hidden', 'true'); return node; };
const BUDGETS = [['all', 'Todo', 0, Infinity], ['lt50', 'Hasta 50 €', 0, 50], ['50', '50–100 €', 50, 100], ['gt100', 'Más de 100 €', 100, Infinity]];
const inBudget = (item, range) => range[0] === 'all' || (item.price !== null && item.price >= range[2] && item.price < range[3]);

function photo(item, index, className) {
  const box = el('div', null, `sv-tile ${className || ''}`); box.style.background = TINTS[index % TINTS.length];
  const fallback = () => { const img = el('img', null, 'sv-illustration'); img.src = `illustrations/${ILLUSTRATIONS[index % 4]}.svg`; img.alt = ''; box.prepend(img); };
  if (item.image) {
    const img = el('img', null, 'sv-product'); img.src = item.image; img.alt = item.title; img.loading = 'lazy'; img.decoding = 'async'; img.referrerPolicy = 'no-referrer';
    img.onerror = () => { img.remove(); fallback(); }; box.append(img);
  } else fallback();
  if (item.originalPrice) box.append(el('span', `−${Math.round((1 - item.price / item.originalPrice) * 100)}%`, 'sv-badge'));
  return box;
}
function priceLine(item, className) {
  const line = el('p', null, className); line.append(el('strong', money(item.price, item.currency)));
  if (item.originalPrice) { const was = el('del', money(item.originalPrice, item.currency)); was.setAttribute('aria-label', `antes ${money(item.originalPrice, item.currency)}`); line.append(was); }
  return line;
}
function shopLink(item, className) {
  const store = hostOf(item.url), shop = el('a', null, className); shop.href = item.url; shop.target = '_blank'; shop.rel = 'noopener noreferrer';
  shop.setAttribute('aria-label', `Ver ${item.title} en la tienda${store ? ` (${store})` : ''}`);
  shop.append('Ver en la tienda ', hidden(el('span', '↗'))); return shop;
}
function card(item, index) {
  const card = el('article', null, 'sv-card');
  card.append(photo(item, index), el('p', hostOf(item.url), 'sv-kick sv-store'), el('h3', item.title, 'sv-name'));
  if (item.notes) card.append(el('p', item.notes, 'sv-tag'));
  const foot = el('div', null, 'sv-card-foot'); if (item.price !== null) foot.append(priceLine(item, 'sv-price')); foot.append(shopLink(item, 'sv-card-link'));
  card.append(foot); return card;
}
function featured(item, index, t) {
  const node = $('#sv-fav'); node.replaceChildren();
  const pic = photo(item, index, 'sv-fav-photo'); const badge = el('span', null, 'sv-fav-badge'); badge.append(hidden(el('span', '★')), ' Su favorito'); pic.append(badge);
  const body = el('div', null, 'sv-fav-body');
  body.append(el('p', hostOf(item.url), 'sv-kick'), el('h2', item.title, 'sv-display sv-fav-name'));
  if (item.notes) { const note = el('p', `«${item.notes}»`, 'sv-serif sv-fav-note'); note.style.color = t.accent; body.append(note); }
  const foot = el('div', null, 'sv-fav-foot'); if (item.price !== null) foot.append(priceLine(item, 'sv-price sv-price-lg')); foot.append(shopLink(item, 'sv-shop'));
  body.append(foot); node.append(pic, body);
}
/** "27 nov" (or "27 nov 2025" when it is not this year). */
function shortDate(value, today = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return '';
  const date = new Date(value + 'T12:00:00'); if (Number.isNaN(date.getTime())) return '';
  const options = { day: 'numeric', month: 'short' }; if (date.getFullYear() !== today.getFullYear()) options.year = 'numeric';
  return date.toLocaleDateString('es-ES', options).replace(/\./g, '').replace(/ de /g, ' ');
}

let state = null;
function renderItems() {
  const { list, t, budget } = state, range = BUDGETS.find(b => b[0] === budget);
  const fav = list.items.find(item => item.favorite) || null, rest = list.items.filter(item => item !== fav);
  const favShown = fav && inBudget(fav, range);
  $('#sv-fav').hidden = !favShown; if (favShown) featured(fav, list.items.indexOf(fav), t);
  const visible = rest.filter(item => inBudget(item, range));
  $('#sv-grid').replaceChildren(...visible.map(item => card(item, list.items.indexOf(item))));
  $('#sv-none').hidden = Boolean(favShown || visible.length);
  for (const button of document.querySelectorAll('#sv-budget-pills button')) button.setAttribute('aria-pressed', String(button.dataset.budget === budget));
}
function renderBudget() {
  const { list } = state, priced = list.items.some(item => item.price !== null);
  $('#sv-budget').hidden = !priced; if (!priced) return;
  $('#sv-budget-pills').replaceChildren(...BUDGETS.map(range => {
    const count = list.items.filter(item => inBudget(item, range)).length, b = el('button', null, 'sv-pill'); b.type = 'button'; b.dataset.budget = range[0];
    b.append(range[1], ' ', el('span', String(count), 'sv-count')); b.disabled = !count && range[0] !== 'all';
    b.onclick = () => { state.budget = range[0]; renderItems(); }; return b;
  }));
}
async function show() {
  $('#sv-list').hidden = true; $('#sv-error').hidden = true; $('#sv-loading').hidden = false;
  try {
    const list = await decodeFragment(location.hash);
    if (!list.items.length) throw new Error('empty');
    const t = occasion(list.occasion, list.date), root = document.documentElement.style;
    for (const [key, value] of Object.entries({ paper: t.paper, accent: t.accent, seal: t.seal, band: t.band })) root.setProperty(`--${key}`, value);
    document.querySelector('meta[name=theme-color]').content = t.paper;
    $('#sv-seal').replaceChildren(sealSvg({ letter: initial(list.from, list.listName), ring: t.ring, color: t.seal }));
    const kicker = $('#sv-kicker'); kicker.replaceChildren(list.occasion ? t.kicker : 'Ideas para regalar'); kicker.style.color = t.accent;
    if (list.from) kicker.append(el('br'), el('span', list.listName, 'sv-kick-sub'));
    const title = $('#sv-title'); title.replaceChildren();
    titleOf(list.from, list.listName).forEach((line, i, all) => { title.append(line); if (i < all.length - 1) title.append(el('br')); });
    if (!/[.!?…]$/.test(title.textContent)) title.append(hidden(el('span', '.', 'sv-dot')));
    const count = list.items.length;
    $('#sv-intro').textContent = `${count} ${count === 1 ? 'idea' : 'ideas'} que ${list.from ? 'ha ido guardando' : 'se han ido guardando'}. Toca cualquiera para verla en su tienda.`;
    $('#sv-note').hidden = !list.message; $('#sv-message').textContent = list.message ? `«${list.message}»` : '';
    $('#sv-signature').textContent = list.from ? `— ${list.from}` : ''; $('#sv-signature').hidden = !list.from;
    const date = shortDate(list.date), priced = list.items.some(item => item.price !== null);
    $('#sv-meta').textContent = date ? (priced ? `Precios del ${date} · pueden haber cambiado` : `Compartida el ${date}`) : '';
    $('#sv-secret').textContent = list.from ? `Shhh. ${list.from} no ve quién ha abierto la lista.` : 'Shhh. Nadie ve quién ha abierto la lista.';
    state = { list, t, budget: 'all' };
    renderBudget(); renderItems();
    document.title = `${list.listName}${list.from ? ` · ${list.from}` : ''} · wannit`;
    $('#sv-list').hidden = false;
  } catch {
    document.title = 'Enlace incompleto · wannit';
    $('#sv-error').hidden = false;
  } finally { $('#sv-loading').hidden = true; }
}
addEventListener('hashchange', show);
show();
