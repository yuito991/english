const scope = new URL(self.registration.scope);
const cachePrefix = `1s-speaking:${scope.pathname}:`;
const cacheName = `${cachePrefix}v10`;
const indexUrl = new URL('index.html', scope);
// Only cache the published app files. Audio, user uploads, and sync requests stay on the network.
const assetUrls = new Set([
  'pwa.js',
  'manifest.webmanifest',
  'assets/app-icon-192.png',
  'assets/app-icon-512.png',
  'assets/apple-touch-icon.png',
  'assets/a2-good-language-learner.js',
  'assets/b1-cafe-weekend.js',
  'assets/idiom-dialogues.js?v=source-expanded',
  'assets/idiom-practice.js',
  'assets/situational-dialogues.js',
  'assets/job-australia-listening.js',
  'assets/imagery-recall-cards.js?v=reactions',
  'assets/listening-recall-cards.js',
  'assets/listening-recall-scenes.jpg',
  'assets/weekly-review-2026-12-07.js?v=elevenlabs',
  'assets/weekly-review-2026-12-07-scenes.jpg',
  'assets/video-study.css?v=selection',
  'assets/video-study.js?v=captions',
  'assets/imagery-recall-a.jpg',
  'assets/imagery-recall-b.jpg',
  'assets/imagery-recall-reactions.jpg',
  'assets/vocab-study-scenes.jpg',
].map(path => new URL(path, scope).href));

self.addEventListener('install', event => {
  const requests = [indexUrl.href, ...assetUrls].map(url => new Request(url, {cache: 'reload'}));
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(requests)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(cachePrefix) && name !== cacheName)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function networkFirst(request, cacheKey) {
  const cache = await caches.open(cacheName);
  let response;
  try {
    response = await fetch(request);
    if (response.ok && !response.redirected) {
      await cache.put(cacheKey, response.clone()).catch(() => {});
      return response;
    }
    if (response.status < 500) return response;
  } catch {
    // Offline and temporary connection failures use the last successful response.
  }
  return (await cache.match(cacheKey)) || response || Response.error();
}

self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  if (url.origin !== scope.origin) return;
  const appNavigation = request.mode === 'navigate'
    && (url.pathname === scope.pathname || url.pathname === indexUrl.pathname);
  if (appNavigation) event.respondWith(networkFirst(request, indexUrl.href));
  else if (assetUrls.has(url.href)) event.respondWith(networkFirst(request, url.href));
});
