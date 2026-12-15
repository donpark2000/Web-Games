// The Topple Lab is retired (site 11.9, 2026-12-15: its new look is now
// Let's Play!'s Topple!; DESIGN.md "Topple Lab"). This takes the place of
// its offline app: an installed lab, opened, picks it up as an update; it
// deletes the lab's offline copies (only its own: 'topple-lab-...'; the
// site's are 'lets-play-...'), unregisters itself, and opens the page again
// from the site, which now says where Topple! is.
const PREFIX = 'topple-lab-';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PREFIX)) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));
