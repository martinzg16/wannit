// Web analytics for the landing and the shared-list page (PostHog EU, same project as the extension).
// No cookies, no person profiles, no GeoIP, no session replay. The visitor ID lives in sessionStorage,
// so "unique visitors" are browser sessions. The URL is sent without its hash: a shared list's
// products travel in the hash and must never leave the browser.
// Team browsers: open any page once with ?internal=1 (undo with ?internal=0) and they are tagged internal.
(() => {
  const TOKEN = 'phc_qw6yp7QYxg4fFohrYu3gVRFp9ucXdMSeqTCe5bGTEovp', ENDPOINT = 'https://eu.i.posthog.com/i/v0/e/';
  const safe = fn => { try { return fn(); } catch { return null; } };
  const params = new URLSearchParams(location.search);
  if (params.get('internal') === '1') safe(() => localStorage.setItem('wannit:internal', '1'));
  if (params.get('internal') === '0') safe(() => localStorage.removeItem('wannit:internal'));
  const local = location.protocol === 'file:' || /^(localhost|127\.0\.0\.1|\[::1\]|.*\.local)$/.test(location.hostname);
  const internal = local || safe(() => localStorage.getItem('wannit:internal')) === '1';
  const random = () => (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now());
  const visitor = safe(() => sessionStorage.getItem('wannit:visitor')) || random();
  safe(() => sessionStorage.setItem('wannit:visitor', visitor));
  const page = location.pathname.includes('/lista') ? 'shared_list' : 'landing';
  const utm = {};
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign']) if (params.get(key)) utm[key] = params.get(key).slice(0, 80);
  const referrer = safe(() => document.referrer && new URL(document.referrer).hostname !== location.hostname ? new URL(document.referrer).hostname : '') || '';
  function send(event, properties = {}) {
    const body = JSON.stringify({
      api_key: TOKEN, event, distinct_id: visitor, uuid: random(), timestamp: new Date().toISOString(),
      properties: {
        ...properties, ...utm, page, environment: internal ? 'internal' : 'production', surface: 'web',
        $current_url: location.origin + location.pathname, $pathname: location.pathname, $host: location.host,
        $referring_domain: referrer || '$direct',
        $process_person_profile: false, $geoip_disable: true
      }
    });
    safe(() => fetch(ENDPOINT, {method: 'POST', body, keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer', headers: {'Content-Type': 'application/json'}}).catch(() => {}));
  }
  send('$pageview');
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]'); if (!link) return;
    const href = link.getAttribute('href') || '';
    if (href.includes('wannit-chrome.zip')) send('download_clicked', {placement: link.closest('header') ? 'header' : link.closest('.acquisition-bar') ? 'sticky_bar' : link.closest('.hero') ? 'hero' : link.closest('#precio') ? 'pricing' : link.closest('#listas') ? 'lists' : 'other'});
    // On the shared list, a click to a store is a gift-giver going to buy. The store URL is not sent.
    else if (page === 'shared_list' && /^https?:/.test(href) && !href.startsWith(location.origin)) send('shared_list_store_opened');
  }, {capture: true});
})();
