"use client";

import { useEffect } from "react";
import { Product } from "./ProductCard";
import { BUNDLE_DISCOUNT_PCT, UiVariant, track, trackOnce } from "@/lib/analytics";
import { formatPrice, parsePrice } from "@/lib/catalog";

interface CrossSellOfferProps {
  /** Her analiz sonucu için benzersiz: aynı teklif gösterimi iki kez sayılmasın */
  impressionId: string;
  product: Product;
  variant: UiVariant;
  inCart: boolean;
  onAdd: (product: Product, offer: { discountPct: number; offerPrice: string }) => void;
}

/**
 * A/B testi (fiyatlama): aynı önerilen ürün, iki farklı teklifle.
 * variant_a: liste fiyatıyla "Sepete ekle" (kontrol grubu).
 * variant_b: "%10 paket indirimiyle ekle".
 * Ölçülen: cross_sell_shown → cross_sell_added dönüşümü, varyanta göre.
 */
export default function CrossSellOffer({ impressionId, product, variant, inCart, onAdd }: CrossSellOfferProps) {
  const listPrice = parsePrice(product.price);
  const discountPct = variant === "variant_b" ? BUNDLE_DISCOUNT_PCT : 0;
  const offerValue = Math.round(listPrice * (1 - discountPct / 100) * 100) / 100;
  const offerPrice = formatPrice(offerValue);

  useEffect(() => {
    trackOnce(`cross_sell_shown:${impressionId}`, "cross_sell_shown", {
      recommended_product_id: product.id,
      list_price: listPrice,
      offer_price: offerValue,
      discount_pct: discountPct,
    });
    // Teklif her analiz sonucunda bir kez
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [impressionId]);

  const handleAdd = () => {
    track("cross_sell_added", {
      recommended_product_id: product.id,
      list_price: listPrice,
      offer_price: offerValue,
      discount_pct: discountPct,
    });
    onAdd(product, { discountPct, offerPrice });
  };

  return (
    <div className="bg-white border border-sky-200 rounded-2xl p-4 flex items-center gap-3">
      <span className="text-3xl">{product.emoji}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-900 truncate">{product.name}</p>
        {discountPct > 0 ? (
          <p className="text-xs text-gray-500">
            <span className="line-through mr-1">{product.price}</span>
            <span className="font-bold text-emerald-600">{offerPrice}</span>
            <span className="ml-1 text-emerald-600">(birlikte %{discountPct} indirim)</span>
          </p>
        ) : (
          <p className="text-xs font-semibold text-gray-700">{product.price}</p>
        )}
      </div>
      <button
        onClick={handleAdd}
        disabled={inCart}
        className="text-xs font-semibold px-3 py-2 rounded-xl bg-sky-600 text-white hover:bg-sky-700 disabled:bg-gray-200 disabled:text-gray-500"
      >
        {inCart ? "Sepette" : discountPct > 0 ? "İndirimle ekle" : "Sepete ekle"}
      </button>
    </div>
  );
}
