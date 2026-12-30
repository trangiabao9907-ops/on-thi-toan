/* Nhận thông báo bài mới của trang Ôn thi Toán. Không lưu trang, không can thiệp tải dữ liệu. */
const G=new URL('./',self.location).href;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
e.waitUntil(Promise.all([self.registration.showNotification(String(d.t||'Có bài mới').slice(0,150),{body:String(d.b||'Em mở trang để xem bài thầy cô vừa giao.').slice(0,300),icon:G+'logo-192.png',badge:G+'huy-hieu.png',tag:String(d.g||'bai'),renotify:true,lang:'vi'}),d.g!=='thu'&&self.navigator.setAppBadge?self.navigator.setAppBadge(1).catch(()=>{}):0]))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async l=>{const c=l.find(c=>c.url.startsWith(G)&&!/giaovien/.test(c.url));if(c){c.postMessage({gb:2,viec:'tai'});try{return await c.focus()}catch{}}return self.clients.openWindow(G+'?vao=1')}))});
