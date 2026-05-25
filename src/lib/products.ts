export interface Product {
  id: string;
  name: string;
  price: string;
  tag: string;
  image: string;
  addedAt: number;
}

export const PHONE_FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 400'><defs><linearGradient id='g' x1='0' x2='1' y1='0' y2='1'><stop offset='0' stop-color='%2300b140'/><stop offset='1' stop-color='%23006a26'/></linearGradient></defs><rect width='300' height='400' fill='url(%23g)'/><rect x='95' y='60' width='110' height='200' rx='14' fill='white' opacity='0.95'/><rect x='105' y='75' width='90' height='160' rx='4' fill='%2300b140' opacity='0.2'/><circle cx='150' cy='250' r='4' fill='%2300b140'/><text x='50%' y='320' text-anchor='middle' fill='white' font-family='sans-serif' font-size='18' font-weight='bold'>Safaricom</text></svg>`,
  );

export const DEFAULT_PRODUCTS: Product[] = [
  { id: "p1", name: "Samsung Galaxy A35 5G", price: "KSh 38,500", tag: "New", image: PHONE_FALLBACK, addedAt: Date.now() - 1000 },
  { id: "p2", name: "iPhone 15 128GB", price: "KSh 145,999", tag: "Hot", image: PHONE_FALLBACK, addedAt: Date.now() - 2000 },
  { id: "p3", name: "Safaricom Home Fibre Router", price: "KSh 3,500", tag: "Offer", image: PHONE_FALLBACK, addedAt: Date.now() - 3000 },
  { id: "p4", name: "Tecno Spark 20", price: "KSh 17,990", tag: "Trending", image: PHONE_FALLBACK, addedAt: Date.now() - 4000 },
  { id: "p5", name: "Neon Smarta 4G", price: "KSh 4,499", tag: "Budget", image: PHONE_FALLBACK, addedAt: Date.now() - 5000 },
];
