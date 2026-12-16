import {guideOffer} from '../payments/guide.mjs';

// Milliseconds since epoch, persisted only at the first successful capture.
export function accessUntil(sale) {
  if (sale?.status !== 'captured') return 0;
  // Test orders created before timestamps were introduced share the preview launch date.
  const start = sale.capturedAt ?? (sale.mode === 'demo' ? Date.UTC(2026,11,16) : undefined);
  if (!Number.isSafeInteger(start) || start <= 0 || start > Date.now()) return 0;
  const end = new Date(start);
  const month = end.getUTCMonth();
  end.setUTCFullYear(end.getUTCFullYear() + 1);
  if (end.getUTCMonth() !== month) end.setUTCDate(0); // Feb 29 → Feb 28
  return end.getTime();
}

// account and sale come from trusted server storage, never from request fields.
export function canExplore(account) {
  const sale=account?.sale;
  return !!(account?.id && account.expires>Date.now() && sale && sale.owner===account.id &&
    sale.product===guideOffer.id && sale.currency===guideOffer.currency &&
    sale.minor===guideOffer.minor && accessUntil(sale)>Date.now() && sale.mode===account.mode);
}

// Bridge for the signed Freedom Pay result handler. The store must read a
// previously bound order from a verified account and atomically persist the
// capture. A refund is terminal for that order, even after a delayed retry.
export function paymentStore(store) {
  return {
    lookup: id => store.lookup(id),
    async recordCapturedOnce(order) {
      if (!order.owner || order.product !== guideOffer.id ||
          order.minor !== guideOffer.minor || order.currency !== guideOffer.currency ||
          !['pending','captured','refunded'].includes(order.status)) throw Error("Invalid guide order");
      if (order.status === 'pending') await store.captureIfPending(order.id,order.paymentId,order.owner,Date.now());
    }
  };
}

export async function loadMapAccess(user,store,mode) {
  if (!user?.id || !user.email_confirmed_at || !['test','live'].includes(mode)) return false;
  const sale = await store.latestCapture(user.id,guideOffer.id,mode);
  return canExplore({id:user.id,mode,expires:Infinity,sale});
}
