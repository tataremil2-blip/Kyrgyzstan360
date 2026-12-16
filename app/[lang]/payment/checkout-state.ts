import type {travelSession} from "@/lib/travel/session";
import {sandboxEnabled} from "@/lib/travel/cloud";

// Server-only decision. The provider's return path and query never grant access.
export function checkoutState(session:Awaited<ReturnType<typeof travelSession>>){
  if(!session.enabled||!sandboxEnabled())return "off";
  const {account,testBuyer,active}=session;
  if(!account)return "guest";
  if(!testBuyer||account.mode!=="test")return "unavailable";
  if(!account.sale)return "ready";
  if(account.sale.owner!==account.id)return "unavailable";
  switch(account.sale.status){
    case "captured":return active?"confirmed":"expired";
    case "pending":return "pending";
    case "failed":return "failed";
    case "refunded":return "refunded";
    default:return "unavailable";
  }
}
