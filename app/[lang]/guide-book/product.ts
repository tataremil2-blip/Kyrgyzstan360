import { guideOffer } from "@/lib/payments/guide.mjs";

const amount = (guideOffer.minor / 100).toLocaleString("ru-RU");
export const guideBookProduct = {
  name: "Kyrgyzstan360 Travel Guide 2027",
  price: `${amount} KGS`,
  priceRu: `${amount} сом`,
  usd: "14.99 USD",
  updateYear: "2027",
};
