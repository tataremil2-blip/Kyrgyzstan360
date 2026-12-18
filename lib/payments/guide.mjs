// The storefront and the server-side test adapter use the same KGS price.
export const guideOffer = Object.freeze({
  id: "guide-2027",
  minor: 130000,
  currency: "KGS",
});

// Fixed display reference only. Checkout and analytics always use guideOffer in KGS.
export const guideUsd = "(14.99 USD)";
export function guideKgs(ru = false) {
  const amount = (guideOffer.minor / 100).toLocaleString("ru-RU");
  return amount + (ru ? " сом" : " KGS");
}
export function guidePrice(ru = false) {
  return guideKgs(ru) + " " + guideUsd;
}
