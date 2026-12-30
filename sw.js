// CHATOVA: shows a notification for an incoming call while the app is closed
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>e.waitUntil((async()=>{let d={};try{d=e.data.json()}catch(x){}
 const open=await self.clients.matchAll({type:'window',includeUncontrolled:true});if(open.some(c=>c.visibilityState=='visible'))return;
 await self.registration.showNotification(d.title||'CHATOVA',{body:d.body||'Incoming call',tag:'call',renotify:true,requireInteraction:true,vibrate:[500,250,500,250,500,250,500]})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const open=await self.clients.matchAll({type:'window',includeUncontrolled:true});const c=open.find(c=>c.url.startsWith(self.registration.scope));return c?c.focus():self.clients.openWindow(self.registration.scope)})())});
