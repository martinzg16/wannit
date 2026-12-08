// Language for every wannit surface: extension pages, the service worker and the public list page.
//
// The source language is Spanish: t('Guardar') returns 'Guardar' in Spanish and the English entry
// from i18n-en.js otherwise. Spanish text doubles as the key, so stored data that is Spanish today
// (default category names, for instance) keeps working and is only translated when shown.
//
// Choice: what the person picked with the switcher (remembered), else the system language if it is
// Spanish, else English. Pages read it synchronously from localStorage; the service worker, which
// has no localStorage, must `await languageReady` before calling t().
import { EN } from './i18n-en.js';

export const LANGUAGES = ['en', 'es'];
const KEY = 'wannit-lang';
const isBrowserPage = typeof document !== 'undefined';
const hasChrome = typeof chrome !== 'undefined' && !!chrome?.storage?.local;

const readLocal = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const writeLocal = value => { try { localStorage.setItem(KEY, value); } catch {} };
const system = () => {
  const first = (globalThis.navigator?.languages?.[0] || globalThis.navigator?.language || '').slice(0, 2).toLowerCase();
  return LANGUAGES.includes(first) ? first : 'en';
};

// Under Node (tests, even with a chrome.* stub) there is no visitor: keep the source language.
const isNode = typeof process !== 'undefined' && !!process.versions?.node;
let current = isNode ? 'es' : (LANGUAGES.includes(readLocal()) ? readLocal() : system());

export const languageReady = hasChrome && !isNode
  ? chrome.storage.local.get(KEY).then(stored => {
      const saved = stored?.[KEY];
      if (LANGUAGES.includes(saved)) { current = saved; if (isBrowserPage) writeLocal(saved); }
      return current;
    }).catch(() => current)
  : Promise.resolve(current);

export const language = () => current;
/** BCP 47 tag for Intl and toLocale* calls. */
export const locale = () => (current === 'es' ? 'es-ES' : 'en-GB');

/** Remember a choice everywhere (pages and service worker). Callers usually reload afterwards. */
export async function setLanguage(code) {
  if (!LANGUAGES.includes(code)) return;
  current = code;
  writeLocal(code);
  if (hasChrome) { try { await chrome.storage.local.set({ [KEY]: code }); } catch {} }
  if (isBrowserPage) document.documentElement.lang = code;
}

const fill = (text, vars) => vars ? text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? String(vars[name]) : match)) : text;

/** Translate Spanish source text. Placeholders like {count} are filled from vars in both languages. */
export function t(spanish, vars) {
  const text = current === 'es' ? spanish : (EN[spanish] ?? spanish);
  return fill(text, vars);
}

/** Plural: tn(n, '{n} producto', '{n} productos'). Both forms are Spanish source keys. */
export const tn = (n, one, other, vars = {}) => t(n === 1 ? one : other, { n, ...vars });

/** Translate the static markup of a page once, before any user data is rendered into it.
 *  Text nodes and aria-label/title/placeholder/alt whose whole value is a known key. */
export function translateStatic(root = isBrowserPage ? document : null) {
  if (!root) return;
  if (isBrowserPage) document.documentElement.lang = current;
  if (current === 'es') return;
  const attrs = ['aria-label', 'title', 'placeholder', 'alt'];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let node = walker.currentNode; node; node = walker.nextNode()) {
    if (node.nodeType === Node.TEXT_NODE) {
      const key = node.nodeValue.trim();
      if (key && EN[key] !== undefined && node.parentElement?.closest('script,style') == null) node.nodeValue = node.nodeValue.replace(key, EN[key]);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      for (const name of attrs) {
        const value = node.getAttribute(name);
        if (value && EN[value.trim()] !== undefined) node.setAttribute(name, EN[value.trim()]);
      }
    }
  }
  if (isBrowserPage && EN[document.title] !== undefined) document.title = EN[document.title];
}

/** EN | ES segmented control. Choosing a language stores it and reloads the page. */
export function languageSwitcher({ className = 'lang-switch', onChange } = {}) {
  const group = document.createElement('div');
  group.className = className;
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', t('Idioma'));
  for (const [code, name] of [['en', 'English'], ['es', 'Español']]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.lang = code;
    button.textContent = code.toUpperCase();
    button.title = name;
    button.setAttribute('aria-label', name);
    button.setAttribute('aria-pressed', String(code === current));
    button.addEventListener('click', async () => {
      if (code === current) return;
      await setLanguage(code);
      onChange ? onChange(code) : location.reload();
    });
    group.append(button);
  }
  return group;
}
