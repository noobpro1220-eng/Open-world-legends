const CACHE='owl-v06-1';
const THREE='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const ROOT=new URL('./',self.location.href);
const files=['./','index.html','style.css','game.js','mobile-controls.js'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(files);const r=await fetch(THREE,{mode:'cors'});if(!r.ok)throw Error('Three.js download failed');await c.put(THREE,r);await self.skipWaiting();})());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('owl-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})());});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=e.request.url;if(!u.startsWith(ROOT.href)&&u!==THREE)return;e.respondWith((async()=>{const c=await caches.open(CACHE);const hit=await c.match(e.request);if(hit)return hit;return fetch(e.request);})());});