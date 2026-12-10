"use client";

// Ürün analitiği: olaylar Mixpanel ve Google Analytics 4'e (varsa) birlikte gider.
// Token/ID yoksa hiçbir şey göndermez; uygulama analitiksiz de çalışır.
import mixpanel from "mixpanel-browser";

export type UiVariant = "variant_a" | "variant_b";

const MIXPANEL_TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const VARIANT_KEY = "dc_ui_variant";

/** Çapraz satış teklifi A/B testi: A = liste fiyatı, B = %10 paket indirimi. */
export const BUNDLE_DISCOUNT_PCT = 10;

let initialized = false;
// Geliştirme modunda React Strict Mode efektleri iki kez çalıştırır; aynı anahtarlı olay bir kez gönderilir.
const sentOnce = new Set<string>();

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Kullanıcıya ilk ziyarette rastgele varyant atar ve tarayıcıda saklar (aynı kişi hep aynı varyantı görür). */
export function getVariant(): UiVariant {
  if (typeof window === "undefined") return "variant_a";
  const saved = window.localStorage.getItem(VARIANT_KEY);
  if (saved === "variant_a" || saved === "variant_b") return saved;
  const assigned: UiVariant = Math.random() < 0.5 ? "variant_a" : "variant_b";
  window.localStorage.setItem(VARIANT_KEY, assigned);
  return assigned;
}

export function initAnalytics(): void {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  const superProps = {
    ui_variant: getVariant(),
    is_test: process.env.NODE_ENV !== "production",
  };
  if (MIXPANEL_TOKEN) {
    mixpanel.init(MIXPANEL_TOKEN, { persistence: "localStorage", track_pageview: false });
    mixpanel.register(superProps);
  }
  if (GA_ID && window.gtag) {
    window.gtag("set", "user_properties", superProps);
  }
}

/** Aynı `key` için olayı yalnız bir kez gönderir (ör. bir teklifin gösterimi, sayfa açılışı). */
export function trackOnce(key: string, event: string, props: Record<string, unknown> = {}): void {
  if (sentOnce.has(key)) return;
  sentOnce.add(key);
  track(event, props);
}

export function track(event: string, props: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  if (MIXPANEL_TOKEN) mixpanel.track(event, props);
  if (GA_ID && window.gtag) {
    window.gtag("event", event, { ...props, ui_variant: getVariant() });
  }
}
