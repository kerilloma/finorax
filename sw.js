// Guarda la app entera al instalarse. Los datos no pasan por aquí: están en el almacén del dispositivo.
const CACHE = 'finorax-3ec456ec1a50'
const FILES = ["./","./assets/bricolage-grotesque-extra-wght-normal-C_duwAv3.woff2","./assets/bricolage-grotesque-latin-ext-wght-normal-C9D8_D4y.woff2","./assets/bricolage-grotesque-latin-wght-normal-icZdXV1O.woff2","./assets/bricolage-grotesque-vietnamese-wght-normal-Cu4hhym5.woff2","./assets/drag-measure-CKcJ-qXw.js","./assets/index-CRAqx2dq.css","./assets/index-DvXdtm4N.js","./assets/jsQR-D6vSvQUS.js","./assets/layout-fetched-D2KhOr91.js","./assets/measure-Dp1s-Loo.js","./assets/onest-cyrillic-ext-wght-normal-CkEkC8KF.woff2","./assets/onest-cyrillic-wght-normal-B1unPqxC.woff2","./assets/onest-latin-ext-wght-normal-DWBnN958.woff2","./assets/onest-latin-wght-normal-PE9TtXDF.woff2","./assets/onest-math-wght-normal-DO0yjht7.woff2","./assets/onest-symbols-wght-normal-Da8XXiU7.woff2","./assets/onest-vietnamese-wght-normal-BHgUdNt_.woff2","./icon.svg","./manifest.webmanifest"]
self.addEventListener('install', (e) => {
  // cache: 'reload' evita guardar una copia vieja del navegador.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && /^(finorax|fichas)-/.test(k)).map((k) => caches.delete(k)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin) return
  if (e.request.mode !== 'navigate') {
    // ignoreVary: los nombres ya llevan la huella del contenido; sin esto, «Vary: Origin» impide usar lo guardado.
    e.respondWith(caches.match(e.request, { ignoreVary: true }).then((hit) => hit ?? fetch(e.request)))
    return
  }
  // Página: la última versión si la red responde pronto; con mala cobertura, la guardada.
  const net = fetch(e.request).then((res) => { if (!res.ok) throw new Error(String(res.status)); return res })
  const late = new Promise((_, no) => setTimeout(no, 2500))
  e.respondWith(Promise.race([net, late]).catch(async () => (await caches.match('./', { ignoreVary: true })) ?? net))
})
self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((c) => (c[0] ? c[0].focus() : self.clients.openWindow('./'))))
})
