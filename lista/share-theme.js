// Occasions for a shared list (lienzo «Compartir · rediseño» y «Redes»).
// Shared by the extension (who shares), the social images and the public page (who receives).
// Texts are Spanish source keys: links carry only the occasion id, and occasion() translates at render time.
import { t } from './i18n.js';
export const OCCASIONS = {
  navidad: { label: 'Navidad', paper: '#f3ede3', accent: '#075056', seal: '#d94a00', band: '#0b3b37', ring: 'NAVIDAD {year} · CON CARIÑO', kicker: 'Navidad {year}', story: 'Lo que me pido esta Navidad', note: 'Por si os sirve de pista. Con cualquiera de estas acertáis seguro.' },
  cumple: { label: 'Cumpleaños', paper: '#fbeee4', accent: '#a83a00', seal: '#075056', band: '#16232a', ring: 'FELIZ CUMPLE · CON CARIÑO', kicker: 'Cumpleaños', story: 'Lo que me pido por mi cumple', note: 'Este año me pongo fácil. Elegid lo que queráis.' },
  boda: { label: 'Boda', paper: '#f1efe9', accent: '#16232a', seal: '#8a6a2e', band: '#16232a', ring: 'PARA LA BODA · CON CARIÑO', kicker: 'Para la boda', story: 'Lo que nos haría ilusión', note: 'Lo que más ilusión nos haría para la casa nueva.' },
  'porque-si': { label: 'Porque sí', paper: '#eaf1f1', accent: '#075056', seal: '#16232a', band: '#075056', ring: 'PORQUE SÍ · IDEAS', kicker: 'Porque sí', story: 'Cosas que me encantan', note: 'Cosas que me han gustado últimamente.' }
};
export const DEFAULT_OCCASION = 'porque-si';
export const INK = '#16232a', MUTED = '#5b6866', CARD = '#fffdf8', LINE = '#ddd3c4', NIGHT = '#0b3b37', PEACH = '#ffb489';
export const TINTS = ['#dfe7e6', '#e3e9de', '#e4e6ee', '#efdfcf', '#ece6d8', '#dde4e6'];
export const ILLUSTRATIONS = ['headphones', 'shoe', 'lamp', 'chair'];

/** Theme with the year filled in and its texts in the current language. `date` is the share date (YYYY-MM-DD); unknown keys fall back to «Porque sí». */
export function occasion(key, date = '') {
  const id = Object.hasOwn(OCCASIONS, key) ? key : DEFAULT_OCCASION, base = OCCASIONS[id];
  const year = /^\d{4}/.test(date) ? date.slice(0, 4) : String(new Date().getFullYear());
  const fill = value => t(value, { year });
  return { ...base, id, label: t(base.label), kicker: fill(base.kicker), ring: fill(base.ring), story: t(base.story), note: t(base.note) };
}
/** The seal's letter: first letter of the name, else of the list. */
export const initial = (from, listName = '') => (String(from || listName || 'W').trim().match(/\p{L}|\p{N}/u)?.[0] || 'W').toLocaleUpperCase('es');
/** Two lines for the big title: «La lista / de Martín» («Martín’s / list») when there is a name, the list name otherwise. */
export const titleOf = (from, listName) => from ? t('La lista\nde {name}').split('\n').map(line => line.replace('{name}', () => from)) : [listName || t('Mi lista')];

const SVG = 'http://www.w3.org/2000/svg';
let seals = 0;
/** Round seal with a ring of text and the initial, as an inline SVG (decorative). */
export function sealSvg({ letter, ring, color, size = 112, rotate = -8 }) {
  const id = `wn-seal-${++seals}`, svg = document.createElementNS(SVG, 'svg'), node = (tag, attrs) => { const n = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v); return n; };
  for (const [k, v] of Object.entries({ width: size, height: size, viewBox: '0 0 120 120', 'aria-hidden': 'true', class: 'wn-seal' })) svg.setAttribute(k, v);
  svg.style.transform = `rotate(${rotate}deg)`;
  const defs = node('defs', {}), path = node('path', { id, d: 'M60,60 m-49,0 a49,49 0 1,1 98,0 a49,49 0 1,1 -98,0' }); defs.append(path);
  const text = node('text', { 'font-family': 'Instrument Sans, sans-serif', 'font-size': '9.5', 'font-weight': '700', 'letter-spacing': '3.2', fill: '#ffffff' }), on = node('textPath', { href: `#${id}` });
  on.textContent = `${ring} · ${ring} ·`; text.append(on);
  const letterNode = node('text', { x: '60', y: '74', 'text-anchor': 'middle', 'font-family': 'Instrument Serif, Georgia, serif', 'font-weight': '400', 'font-size': '46', fill: '#ffffff' }); letterNode.textContent = letter;
  svg.append(node('circle', { cx: 60, cy: 60, r: 58, fill: color }), node('circle', { cx: 60, cy: 60, r: 41, fill: 'none', stroke: '#ffffff', 'stroke-opacity': '.55', 'stroke-dasharray': '2 4' }), defs, text, letterNode);
  return svg;
}
