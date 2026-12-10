export const guideBookProduct = {
  name: "Kyrgyzstan360 2027",
  price: "$14.99",
};

/** The hosted checkout owns payment confirmation and private email fulfilment. */
export function getGuideCheckoutUrl() {
  const configuredUrl = process.env.GUIDEBOOK_CHECKOUT_URL;
  if (!configuredUrl) return null;

  try {
    const url = new URL(configuredUrl);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    return url.href;
  } catch {
    return null;
  }
}
