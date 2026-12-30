// CHATOVA: shows a notification for an incoming call while the app is closed
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>e.waitUntil((async()=>{let d={};try{d=e.data.json()}catch(x){}
 const open=await self.clients.matchAll({type:'window',includeUncontrolled:true});if(open.some(c=>c.visibilityState=='visible'))return;
 await self.registration.showNotification(d.title||'CHATOVA',{body:d.body||'Incoming call',tag:'call',renotify:true,requireInteraction:true,vibrate:[500,250,500,250,500,250,500]})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const open=await self.clients.matchAll({type:'window',includeUncontrolled:true});const c=open.find(c=>c.url.startsWith(self.registration.scope));return c?c.focus():self.clients.openWindow(self.registration.scope)})())});

// Open instantly: show the saved copy first, refresh it in the background
const SHELL='chatova-shell-1';
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!='GET'||u.origin!=location.origin||r.headers.has('range'))return;
 const page=r.mode=='navigate';if(!page&&!u.pathname.endsWith('.js'))return;
 const box=caches.open(SHELL),hit=box.then(c=>c.match(r.url));
 const net=box.then(async c=>{const res=await fetch(r.url,{cache:'no-cache'});
  if(res.ok){const copy=res.clone();if(page)for(const k of await c.keys())if(new URL(k.url).pathname==u.pathname)await c.delete(k);await c.put(r.url,copy)}return res});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(hit.then(h=>h||net.catch(async()=>(await (await box).match(r.url,{ignoreSearch:true}))||Response.error())))});
