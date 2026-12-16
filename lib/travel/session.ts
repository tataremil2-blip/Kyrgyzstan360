import { cookies } from 'next/headers';
import { demoCookie, readDemo, previewEnabled, canExplore } from './demo.mjs';

export async function travelSession(){
  if(!previewEnabled()) return {enabled:false,account:null,active:false};
  const account=readDemo((await cookies()).get(demoCookie)?.value);
  return {enabled:true,account,active:canExplore(account)};
}
