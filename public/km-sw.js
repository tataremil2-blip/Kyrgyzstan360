// No runtime caching. Only allowlisted public shell resources enter Cache Storage.
const version="km-shell-5";
const files=["/km/offline.html","/km/offline.js","/km/store.mjs","/km/leaflet.js","/km/leaflet.css","/km/icon192.png","/km/icon512.png"];
self.addEventListener("install",event=>event.waitUntil((async()=>{
  const cache=await caches.open(version);
  await cache.addAll(files.map(file=>new Request(file,{credentials:"same-origin",redirect:"error",cache:"reload"})));
  await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith("km-shell-")&&name!==version)await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=="GET"||url.origin!==self.location.origin)return;
  const cached=async path=>(await (await caches.open(version)).match(path))||Response.error();
  if(files.includes(url.pathname)&&!url.search)event.respondWith(cached(url.pathname));
  else if(req.mode==="navigate"&&/^\/(ru|en|it|fr)\/map\/?$/.test(url.pathname))
    event.respondWith(fetch(req).catch(()=>cached("/km/offline.html")));
});
