import "server-only";
import {cookies} from "next/headers";
import {identify,sessionName} from "./cloud";
import {accountsEnabled,freeAccess} from "./production";
import {canExplore} from "./access.mjs";

export async function travelSession(){
  const enabled=accountsEnabled();
  // A storage outage must not take down the public map. Keep cookie access
  // outside the catch so Next.js can still track dynamic requests.
  const key=enabled?(await cookies()).get(sessionName)?.value:undefined;
  let unavailable=false;
  const user=key?await identify(key).catch(()=>{unavailable=true;return null}):null;
  const account=user?.account??null;
  const operator=account?.operator===true;
  return {enabled:enabled&&!unavailable,unavailable,account,active:canExplore(account),freeAccess:!unavailable&&freeAccess(),
    rateOperator:operator};
}
