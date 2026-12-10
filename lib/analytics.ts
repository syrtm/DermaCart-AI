import mixpanel from "mixpanel-browser";

// ─── Config ───────────────────────────────────────────────────────────────────
// NEXT_PUBLIC_* değişkenleri build zamanında gömülür; literal erişim şart.
const TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;
const IS_TEST =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_ANALYTICS_IS_TEST === "true";

/** riskScore bu değerin üzerindeyse sepette içerik çakışması var sayılır (UI: 0–3 = Düşük Risk). */
export const CONFLICT_RISK_THRESHOLD = 3;

// ─── A/B Variant ──────────────────────────────────────────────────────────────

export type UiVariant = "variant_a" | "variant_b";
const VARIANT_KEY = "dermacart_ui_variant";

/** İlk çağrıda rastgele variant atar ve localStorage'da saklar. Sunucuda variant_a döner. */
export function getVariant(): UiVariant {
  if (typeof window === "undefined") return "variant_a";
  try {
    const stored = window.localStorage.getItem(VARIANT_KEY);
    if (stored === "variant_a" || stored === "variant_b") return stored;
    const assigned: UiVariant = Math.random() < 0.5 ? "variant_a" : "variant_b";
    window.localStorage.setItem(VARIANT_KEY, assigned);
    return assigned;
  } catch {
    // localStorage erişilemiyorsa (ör. gizli mod kısıtı) kontrol grubunda kal.
    return "variant_a";
  }
}

// ─── Init / Track ─────────────────────────────────────────────────────────────

let initialized = false;

/** Idempotent. Token yoksa ya da sunucudaysa hiçbir şey yapmaz. */
export function initAnalytics(): void {
  if (initialized || !TOKEN || typeof window === "undefined") return;
  mixpanel.init(TOKEN, {
    debug: process.env.NODE_ENV !== "production",
    persistence: "localStorage",
    track_pageview: false,
  });
  mixpanel.register({ ui_variant: getVariant(), is_test: IS_TEST });
  initialized = true;
}

type EventProps = Record<string, string | number | boolean | null | (string | number)[]>;

/** Token yoksa sessizce no-op. Analitik hatası uygulamayı asla bozmaz. */
export function track(event: string, props: EventProps = {}): void {
  if (!TOKEN || typeof window === "undefined") return;
  try {
    initAnalytics();
    mixpanel.track(event, props);
  } catch {
    // yut: analitik ürün akışını kırmamalı
  }
}
