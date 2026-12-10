// Ürün kataloğu: hem /api/products hem /api/analyze-cart (çapraz satış ürünü seçimi) kullanır.

export interface CatalogProduct {
  id: number;
  name: string;
  brand: string;
  price: string;
  badge: string;
  badgeColor: string;
  description: string;
  activeIngredient: string;
  emoji: string;
  stock: number;
}

export const PRODUCT_CATALOG: CatalogProduct[] = [
  {
    id: 1,
    name: "The Purest Solutions Retinol Serum",
    brand: "The Purest Solutions",
    price: "₺349,90",
    badge: "Anti-Aging",
    badgeColor: "bg-purple-100 text-purple-700",
    description: "Kırışıklık karşıtı retinol formülü ile cilt yenileme ve yaşlanma karşıtı etki.",
    activeIngredient: "%0.3 Retinol",
    emoji: "🌙",
    stock: 42,
  },
  {
    id: 2,
    name: "COSRX %2 BHA Tonik",
    brand: "COSRX",
    price: "₺279,90",
    badge: "Gözenek Temizleyici",
    badgeColor: "bg-blue-100 text-blue-700",
    description: "Salisilik asit içeren BHA tonik; siyah noktalar ve gözenek görünümünü azaltır.",
    activeIngredient: "%2 Salisilik Asit",
    emoji: "💧",
    stock: 87,
  },
  {
    id: 3,
    name: "The Ordinary Niacinamide %10 Serum",
    brand: "The Ordinary",
    price: "₺199,90",
    badge: "Leke Karşıtı",
    badgeColor: "bg-yellow-100 text-yellow-700",
    description: "Yüksek konsantrasyonlu niacinamide ile leke azaltma ve gözenek sıkılaştırma.",
    activeIngredient: "%10 Niasinamid",
    emoji: "✨",
    stock: 63,
  },
  {
    id: 4,
    name: "CeraVe Hyalüronik Asit Nemlendirici",
    brand: "CeraVe",
    price: "₺459,90",
    badge: "Nemlendirici",
    badgeColor: "bg-teal-100 text-teal-700",
    description: "3 temel ceramide ve hyalüronik asit ile 24 saat derin nemlendirme sağlar.",
    activeIngredient: "Hyalüronik Asit + Ceramide",
    emoji: "💦",
    stock: 29,
  },
];

/** Bariyer onarıcı ürünler önce: çakışan aktiflerin yanına önerilecek güvenli ürün sırası. */
const SAFE_ALTERNATIVE_ORDER = [4, 3];

/** Sepette olmayan ilk güvenli ürünü döndürür; hepsi sepetteyse null. */
export function pickSafeAlternative(cartIds: number[]): number | null {
  return SAFE_ALTERNATIVE_ORDER.find((id) => !cartIds.includes(id)) ?? null;
}

/** "₺349,90" → 349.9 */
export function parsePrice(price: string): number {
  return parseFloat(price.replace("₺", "").replace(/\./g, "").replace(",", "."));
}

/** 349.9 → "₺349,90" */
export function formatPrice(value: number): string {
  return "₺" + value.toFixed(2).replace(".", ",");
}
