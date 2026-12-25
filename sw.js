// Quiz des capitales : fonctionne hors connexion.
// À chaque publication, changer la version ici ET dans app.js.
const PREFIXE='capitales-',CACHE=PREFIXE+'v1.0.1';
const FICHIERS=['./','style.css','app.js','textes.js','pays.js','pays-en.js','flags.js','carte.js',
  'lib/d3-array.min.js','lib/d3-geo.min.js','lib/topojson-client.min.js',
  'fonts/lilita-one-latin.woff2','fonts/lilita-one-latin-ext.woff2','fonts/figtree-latin.woff2','fonts/figtree-latin-ext.woff2',
  'manifest.webmanifest','manifest-en.webmanifest','icons/icon.svg','icons/favicon-32.png','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'];

self.addEventListener('install',e=>e.waitUntil(
  caches.open(CACHE).then(c=>c.addAll(FICHIERS.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));

// Les autres applis de flepr.github.io partagent le même espace : on n'efface que nos anciennes versions.
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIXE)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));

// Cache d'abord : page et scripts viennent ainsi toujours de la même version.
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  const cle=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const deja=await c.match(cle);if(deja)return deja;
    const r=await fetch(e.request);if(r.ok)c.put(cle,r.clone());return r;
  }));
});
