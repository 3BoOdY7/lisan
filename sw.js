// Keeps the whole app on the phone so it opens with no connection. The version changes with every build.
const V="lisan-16b19727ca0a",FILES=["app.css", "app.js", "data.js", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask.png", "index.html", "manifest.webmanifest", "rx-ar.woff2", "rx-la.woff2", "rx-lx.woff2", "sign.woff2", "voice-0.bin", "voice-1.bin", "voice-2.bin", "voice-3.bin", "voice-4.bin", "voice-5.bin", "voice-6.bin"];
addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(V);const T=["./",...FILES];await Promise.all([0,1,2,3].map(async()=>{while(T.length){const f=T.shift();if(await c.match(f))continue;let r;for(let n=0;n<3&&!(r&&r.ok);n++)r=await fetch(new Request(f,{cache:"reload"})).catch(()=>null);if(!r||!r.ok)throw Error(f);await c.put(f,r)}}));await skipWaiting()})()));
addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("lisan-")&&k!==V)await caches.delete(k);await clients.claim()})()));
addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||!u.href.startsWith(registration.scope))return;e.respondWith(answer(e.request))});
async function answer(req){const c=await caches.open(V);const hit=await c.match(req,{ignoreSearch:true,ignoreVary:true})||(req.mode==="navigate"?await c.match("./"):null);if(!hit)return fetch(req);
 const r=/bytes=(\d*)-(\d*)/.exec(req.headers.get("range")||"");if(!r)return hit;
 // Safari only plays video that answers in ranges
 const b=await hit.blob(),n=b.size,s=r[1]?+r[1]:Math.max(0,n-+r[2]),t=r[1]&&r[2]?Math.min(+r[2],n-1):n-1;if(s>=n)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+n}});
 return new Response(b.slice(s,t+1),{status:206,headers:{"Content-Type":hit.headers.get("Content-Type")||"video/mp4","Content-Range":`bytes ${s}-${t}/${n}`,"Content-Length":String(t-s+1),"Accept-Ranges":"bytes"}})}
