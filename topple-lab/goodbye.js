// The Topple Lab's pages since it was retired (site 11.9; DESIGN.md "Topple
// Lab"): what the lab kept on this device goes. Its saves are under names
// starting 'web-games-topple-lab-' (its lab/start.js put that in front of
// every name), its offline copies under 'topple-lab-'; Let's Play!'s are
// never touched (they share the site's storage). Its offline app, if still
// there, is unregistered (its new sw.js does that too, as it's picked up).
export const SAVES = 'web-games-topple-lab-';
export const CACHES = 'topple-lab-';

// What's removed from a store (localStorage, sessionStorage): the lab's names.
export function clearStore(store) {
  const gone = [];
  for (let i = store.length - 1; i >= 0; i--) {
    const k = store.key(i);
    if (k?.startsWith(SAVES)) { store.removeItem(k); gone.push(k); }
  }
  return gone;
}

if (typeof document !== 'undefined') {
  for (const s of ['localStorage', 'sessionStorage']) { try { clearStore(window[s]); } catch { /* blocked: nothing kept */ } }
  try {
    for (const r of await navigator.serviceWorker?.getRegistrations?.() ?? []) if (new URL(r.scope).pathname.endsWith('/topple-lab/')) await r.unregister();
    for (const k of await caches?.keys?.() ?? []) if (k.startsWith(CACHES)) await caches.delete(k);
  } catch { /* nothing more to do */ }
}
