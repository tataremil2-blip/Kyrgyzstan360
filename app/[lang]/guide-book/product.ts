import { guidePrice } from "@/lib/payments/guide.mjs";

export const guideBookProduct = {
  name: "Kyrgyzstan360 Travel Guide 2027",
  price: guidePrice(),
  priceRu: guidePrice(true),
  updateYear: "2027",
};
