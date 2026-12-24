const files=["./", "192.png", "512.png", "app.webmanifest", "style.css", "app.js", "index.html", "catalog.html", "item.html", "cart.html", "order.html", "soon.html", "contacts.html", "team.html"];
const key='impulse-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET' && new URL(e.request.url).origin===location.origin)
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(v=>v||fetch(e.request)))
});
