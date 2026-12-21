const own='nobet-'+self.registration.scope+'-',version=own+'5.0'
const files=['index.html','manifest.webmanifest','icon-192.png','icon-512.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(names=>Promise.all(names.filter(n=>n.startsWith(own)&&n!==version).map(n=>caches.delete(n)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 let url=e.request.url
 if(url===self.registration.scope)url+='index.html'
 if(!files.some(f=>self.registration.scope+f===url))return
 e.respondWith(caches.open(version).then(async c=>{try{const r=await fetch(url);if(r.ok)await c.put(url,r.clone());else return await c.match(url)||r;return r}catch{return c.match(url)}}))
})

