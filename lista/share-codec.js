// Shared by the extension (who shares) and the public page (who receives).
// Long links: the list travels inside the URL fragment (#…), compressed.
// Short links (#s.<id>.<key>): the list is stored encrypted in Supabase; the key only lives in the fragment,
// which browsers never send, so the server keeps text it cannot read. Long links keep working.
// The link format carries data only (no UI text), so each person sees it in their own language.
import { t, locale } from './i18n.js';
export const SHARE_BASE = 'https://martinzg16.github.io/wannit/lista/';
export const SHARE_VERSION = 1;
export const LIMITS = { items: 60, title: 250, list: 80, from: 40, message: 280, notes: 300, url: 2000 };
// Occasion keys the page knows how to theme (see share-theme.js). Unknown ones are dropped.
export const OCCASION_KEYS = ['navidad', 'cumple', 'boda', 'porque-si'];
const PREFIX = 'v1.', SHORT = 's.';
// Publishable key: it can only call create_share/get_share (see supabase/shared-lists.sql).
export const SHARE_STORE = { url: 'https://dlvdnscxsugdvtewebif.supabase.co', key: 'sb_publishable_bp-K4tR0qgwHXPy-zkKgew_nZs70_WM' };
const TRACKING = /^(utm_[a-z]+|fbclid|gclid|gbraid|wbraid|dclid|msclkid|mc_[a-z]+|_ga|_gl|igshid)$/i;

const text = (value, max) => String(value ?? '').normalize('NFC').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);
export function safeUrl(value) {
  try { const url = new URL(String(value ?? '')); return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : ''; } catch { return ''; }
}
export function cleanShopUrl(value) {
  const href = safeUrl(value); if (!href) return '';
  const url = new URL(href);
  for (const key of [...url.searchParams.keys()]) if (TRACKING.test(key)) url.searchParams.delete(key);
  return url.href.length <= LIMITS.url ? url.href : '';
}
const price = value => typeof value === 'number' && Number.isFinite(value) && value >= 0 && value < 1e9 ? Math.round(value * 100) / 100 : null;
const currency = value => /^[A-Z]{3}$/.test(String(value ?? '')) ? value : 'EUR';

/** Builds the minimal payload: only what a gift-giver needs. No ids, dates of saving, alerts or categories. */
export function buildPayload({ listName, from = '', message = '', items = [], prices = true, notes = true, occasion = '', favorite = null, now = new Date() }) {
  const shared = items.filter(item => item && !item.purchased && cleanShopUrl(item.url)).slice(0, LIMITS.items).map(item => {
    const entry = { n: text(item.title, LIMITS.title) || t('Producto'), u: cleanShopUrl(item.url) };
    if (prices) {
      const p = price(item.price);
      if (p !== null) { entry.p = p; entry.c = currency(item.currency); const o = price(item.originalPrice); if (o !== null && o > p) entry.o = o; }
    }
    const image = safeUrl(item.image); if (image && image.length <= LIMITS.url) entry.g = image;
    const note = notes ? text(item.notes, LIMITS.notes) : ''; if (note) entry.t = note;
    if (favorite && item.id === favorite) entry.h = 1;
    return entry;
  });
  const payload = { v: SHARE_VERSION, l: text(listName, LIMITS.list) || t('Mi lista'), d: now.toISOString().slice(0, 10), i: shared };
  const author = text(from, LIMITS.from); if (author) payload.f = author;
  const note = text(message, LIMITS.message); if (note) payload.m = note;
  if (OCCASION_KEYS.includes(occasion)) payload.k = occasion;
  return payload;
}

/** Validates anything decoded from a URL: it comes from whoever wrote the link. */
export function sanitizePayload(raw) {
  if (!raw || typeof raw !== 'object' || raw.v !== SHARE_VERSION || !Array.isArray(raw.i)) throw new Error('invalid');
  let favorite = false;
  const items = raw.i.slice(0, LIMITS.items).map(item => {
    const u = cleanShopUrl(item?.u); if (!u) return null;
    const entry = { title: text(item.n, LIMITS.title) || t('Producto'), url: u, price: price(item.p), currency: currency(item.c), originalPrice: price(item.o), image: safeUrl(item.g), notes: text(item.t, LIMITS.notes) };
    if (entry.price === null || entry.originalPrice === null || entry.originalPrice <= entry.price) entry.originalPrice = null;
    entry.favorite = item.h === 1 && !favorite; if (entry.favorite) favorite = true; // only the first one counts
    return entry;
  }).filter(Boolean);
  const date = /^\d{4}-\d{2}-\d{2}$/.test(raw.d) ? raw.d : '';
  const occasion = OCCASION_KEYS.includes(raw.k) ? raw.k : '';
  return { listName: text(raw.l, LIMITS.list) || t('Una lista'), from: text(raw.f, LIMITS.from), message: text(raw.m, LIMITS.message), date, occasion, items };
}

const toBase64Url = bytes => { let binary = ''; for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const fromBase64Url = value => { const binary = atob(value.replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(binary, char => char.charCodeAt(0)); };
async function pipe(bytes, stream) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()); }

const deflate = payload => pipe(new TextEncoder().encode(JSON.stringify(payload)), new CompressionStream('deflate-raw'));
async function inflate(bytes) {
  const json = await pipe(bytes, new DecompressionStream('deflate-raw'));
  if (json.length > 1_000_000) throw new Error('invalid');
  return sanitizePayload(JSON.parse(new TextDecoder().decode(json)));
}
export async function encodePayload(payload) { return PREFIX + toBase64Url(await deflate(payload)); }

async function rpc(name, body, store, fetcher) {
  const response = await fetcher(`${store.url}/rest/v1/rpc/${name}`, { method: 'POST', headers: { apikey: store.key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!response.ok) throw new Error(`share store ${response.status}`);
  return response.json();
}
/** Encrypts the list with a fresh AES-GCM key, stores the ciphertext and returns the fragment «s.<id>.<key>». */
export async function encodeShort(payload, { store = SHARE_STORE, fetcher = fetch } = {}) {
  const rawKey = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await crypto.subtle.importKey('raw', rawKey, 'AES-GCM', false, ['encrypt']);
  const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, await deflate(payload)));
  const data = new Uint8Array(iv.length + sealed.length); data.set(iv); data.set(sealed, iv.length);
  const id = await rpc('create_share', { data: toBase64Url(data) }, store, fetcher);
  if (typeof id !== 'string' || !/^[A-Za-z0-9]{6,16}$/.test(id)) throw new Error('share store id');
  return `${SHORT}${id}.${toBase64Url(rawKey)}`;
}
async function decodeShort(value, store, fetcher) {
  const [, id, encodedKey] = value.match(/^s\.([A-Za-z0-9]{6,16})\.([A-Za-z0-9_-]{22})$/) || [];
  if (!id) throw new Error('invalid');
  const data = await rpc('get_share', { id }, store, fetcher);
  if (typeof data !== 'string' || !/^[A-Za-z0-9_-]+$/.test(data)) throw new Error('gone');
  const bytes = fromBase64Url(data), key = await crypto.subtle.importKey('raw', fromBase64Url(encodedKey), 'AES-GCM', false, ['decrypt']);
  return inflate(new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.subarray(0, 12) }, key, bytes.subarray(12))));
}
export async function decodeFragment(fragment, { store = SHARE_STORE, fetcher = fetch } = {}) {
  const value = String(fragment ?? '').replace(/^#/, '');
  if (value.startsWith(SHORT)) return decodeShort(value, store, fetcher);
  if (!value.startsWith(PREFIX) || value.length > 200000 || !/^[A-Za-z0-9_-]+$/.test(value.slice(PREFIX.length))) throw new Error('invalid');
  return inflate(fromBase64Url(value.slice(PREFIX.length)));
}
/** Long, self-contained link (no network). Used for the live preview and as a fallback. */
export async function shareUrl(payload, base = SHARE_BASE) { return base + '#' + await encodePayload(payload); }
/** Short link; falls back to the long one if the store cannot be reached. */
export async function shortShareUrl(payload, { base = SHARE_BASE, ...options } = {}) {
  try { return base + '#' + await encodeShort(payload, options); } catch { return shareUrl(payload, base); }
}

export function money(value, code) {
  if (value === null || value === undefined) return '';
  try { return new Intl.NumberFormat(locale(), { style: 'currency', currency: code }).format(value); }
  catch { return `${Number(value).toFixed(2)} ${code}`; }
}
export function hostOf(url) { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; } }
