const prefix='kickdraw:'+self.registration.scope
const version=prefix+'e6a51ca7b5a9b262'
const home=new URL('index.html',self.registration.scope).href
self.addEventListener('install', e=>e.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.add(new Request(home,{cache:'reload'}))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.mode!=='navigate'||![home,self.registration.scope].includes(url.origin+url.pathname))return
 e.respondWith((async()=>{
  const cache=await caches.open(version)
  try{
   const res=await fetch(e.request,{cache:'no-store'})
   if(res.ok && (await res.clone().text()).includes('kickdrawGacha')){
    await cache.put(home,res.clone()).catch(()=>{})
    return res
   }
   return await cache.match(home)||res
  }catch{return await cache.match(home)||Response.error()}
 })())
})
