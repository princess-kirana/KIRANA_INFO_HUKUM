const C='kirana-v4';
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request.url.split('?')[0],x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
