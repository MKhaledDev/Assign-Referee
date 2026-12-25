// Service Worker: بيستقبل الإشعارات ويعرضها حتى لو الموقع مقفول
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={};
  try{d=e.data?e.data.json():{}}catch{d={title:'Assign Refers',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'Assign Refers',{
    body:d.body||'',icon:'icon-192.png',badge:'badge.png',dir:'rtl',lang:'ar',data:{url:d.url||'./'}
  }));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  let uu=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope);if(uu.origin!==self.location.origin)uu=new URL(self.registration.scope);const u=uu.href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
    for(const c of list){if(c.url.startsWith(self.registration.scope)&&'focus' in c)return c.focus()}
    return self.clients.openWindow(u);
  }));
});

// لو المتصفح جدّد/لغى اشتراك الإشعارات، قول للتطبيق يعمل اشتراك جديد ويسجّله
self.addEventListener('pushsubscriptionchange',e=>{e.waitUntil(self.clients.matchAll({includeUncontrolled:true}).then(l=>l.forEach(c=>c.postMessage({type:'resub'}))))});
