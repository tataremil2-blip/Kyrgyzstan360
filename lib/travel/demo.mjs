import {createHmac, randomUUID, timingSafeEqual} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {canExplore} from './access.mjs';
import {guideOffer} from '../payments/guide.mjs';

export const demoCookie = 'k360_travel_demo';
export function previewEnabled() {
  return process.env.VERCEL_ENV === 'preview' ||
    (!process.env.VERCEL && !process.env.VERCEL_ENV && process.env.K360_LOCAL_DEMO === '1');
}
function sign(body) {
  return createHmac('sha256',readFileSync('.travel-preview.key')).update(body).digest('base64url');
}
export function encodeDemo(account) {
  if (!previewEnabled()) throw Error('Preview only');
  const body = Buffer.from(JSON.stringify(account)).toString('base64url');
  return body+'.'+sign(body);
}
export function readDemo(value) {
  if (!previewEnabled() || !value || value.length > 2000) return null;
  try {
    const [body,mac,extra]=value.split('.');
    if (extra!==undefined || !timingSafeEqual(Buffer.from(mac),Buffer.from(sign(body)))) return null;
    const account=JSON.parse(Buffer.from(body,'base64url').toString());
    return account.expires > Date.now() && account.mode==='demo' ? account : null;
  } catch {return null}
}
export {canExplore} from './access.mjs';
// No customer, live order, credentials or payment provider is used by this fixture.
export function simulate(account, action) {
  if(!previewEnabled()) throw Error('Preview only');
  if(action==='login' && !account) return {mode:'demo',id:randomUUID(),expires:Date.now()+7200000};
  if(!account || account.mode!=='demo' || account.expires<=Date.now()) throw Error('Sign in');
  if(action==='logout') return null;
  if(action==='refund' && canExplore(account))
    return {...account,sale:{...account.sale,status:'refunded'}};
  if(action==='pay' || action==='fail'){
    if(canExplore(account)) return account;
    return {...account,sale:{owner:account.id,mode:'demo',id:randomUUID(),product:guideOffer.id,
      minor:guideOffer.minor,currency:guideOffer.currency,status:action==='pay'?'captured':'failed'}};
  }
  throw Error('Unknown action');
}
