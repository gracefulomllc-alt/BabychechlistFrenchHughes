// Minimal service worker: caches the shell so the app opens offline; API calls always go to the network.
const C="baby-prep-__BUILD__";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["/","/ball.svg","/party.js","/ram.svg","/weeks.js","/after.js","/prices.js","/namebank.js","/catalog.js","/manifest.json","/icon-192.png"])));self.skipWaiting();});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin||u.pathname.startsWith("/api/")||e.request.method!=="GET") return;
  // Only the app itself ("/") is handled here when you open a page. Every other page (Registry Checklist, invite page)
  // goes straight to the browser, so links from emails and texts open on the first tap, even when the site forwards them.
  if(e.request.mode==="navigate"&&u.pathname!=="/"&&u.pathname!=="/index.html") return;
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok&&!r.redirected&&r.type==="basic"){ const cp=r.clone(); caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{}); } return r; })
    .catch(()=>caches.match(e.request).then(m=>m||caches.match("/"))));
});
