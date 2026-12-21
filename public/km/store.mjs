// Only the downloaded snapshot lives in IndexedDB. Never store an auth response.
const active="km:active",queue="km:edits";
export function current(){return localStorage.getItem(active)}
function access(mode,op){
  const result=new Promise((resolve,reject)=>{
    const open=indexedDB.open("km-pack",1);
    open.onupgradeneeded=()=>open.result.createObjectStore("packs");
    open.onerror=()=>reject(open.error);
    open.onsuccess=()=>{
      const db=open.result;
      const tx=db.transaction("packs",mode);
      const request=op(tx.objectStore("packs"));
      tx.oncomplete=()=>resolve(request.result);
      tx.onabort=()=>reject(tx.error);
      db.close();
    };
  });
  return result;
}
export function removePack(){localStorage.setItem("km:removed",String(Date.now()));return access("readwrite",store=>store.clear())}
export function clearPremium(){
  localStorage.removeItem(active);
  localStorage.removeItem(queue);
  return removePack();
}
export async function activate(owner){
  if(current()!==owner){
    await clearPremium();
    localStorage.setItem(active,owner);
  }
}
export function savePack(data){
  if(data.owner!==current()||data.until<=Date.now())throw Error("Expired");
  return access("readwrite",store=>store.put(data,data.owner));
}

export async function pack(){
  const key=current();
  if(!key)return;
  const data=await access("readonly",store=>store.get(key));
  if(data && data.owner===current() && Date.now()<data.until)return data;
  if(data && current()===key)await removePack();
}
// Read and update within one transaction so a concurrent sync cannot resurrect
// a deleted pack or overwrite a freshly downloaded route.
export function updatePackStars(owner,stars){
  return access("readwrite",store=>{
    const read=store.get(owner);
    read.onsuccess=()=>{
      const data=read.result;
      if(data&&owner===current()&&data.until>Date.now()&&data.stars.join()!==stars.join()){
        store.put({...data,stars},owner);
      }
    };
    return read;
  });
}
export function pending(owner){
  return owner===current()?JSON.parse(localStorage.getItem(queue)||"{}"):{};
}
export function enqueue(owner,id,selected){
  if(current()===owner)localStorage.setItem(queue,JSON.stringify({...pending(owner),[id]:selected}));
}
export function acknowledge(owner,sent){
  if(current()!==owner)return;
  const rest=pending(owner);
  for(const id in sent)if(rest[id]===sent[id])delete rest[id];
  if(Object.keys(sent).length)localStorage.setItem(queue,JSON.stringify(rest));
}
/** @param {AbortSignal} [signal] */
export async function request(owner,lang,body,signal=undefined){
  const res=await fetch("/api/map-premium",{method:"POST",cache:"no-store",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({...body,owner,lang}),signal});
  if([401,403].includes(res.status)&&current()===owner){
    await clearPremium();
    window.dispatchEvent(new Event("km:revoke"));
  }
  if(!res.ok||current()!==owner)throw Error(String(res.status));
  return res;
}
