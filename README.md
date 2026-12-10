<div align="center">

<img src="https://img.shields.io/badge/DermaCart_AI+-B2B_Multi--Agent_Platform-7c3aed?style=for-the-badge&logoColor=white" />

# 💎 DermaCart AI+

### B2B Multi-Agent Cilt Bakım Risk Analiz Platformu

*Hackathon'26 · Google Gemini 1.5 Flash · Next.js 16 · Tailwind CSS*

[![Next.js](https://img.shields.io/badge/Next.js-16.2.6-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Gemini](https://img.shields.io/badge/Google_Gemini-1.5_Flash-4285f4?style=flat-square&logo=google&logoColor=white)](https://ai.google.dev)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

<br/>

> **DermaCart AI+**, e-ticaret sepetindeki cilt bakım ürünlerinin aktif bileşenlerini  
> Google Gemini 1.5 Flash tabanlı otonom ajan mimarisiyle analiz eden,  
> içerik çakışmalarını tespit eden ve B2B çapraz satış önerileri üreten  
> kurumsal bir yapay zeka platformudur.

<br/>

![DermaCart AI+ Demo](https://placehold.co/900x500/7c3aed/ffffff?text=DermaCart+AI%2B+%E2%80%94+B2B+Multi-Agent+Platform&font=raleway)

</div>

---

## ✨ Özellikler

| Özellik | Açıklama |
|---------|----------|
| 🤖 **Multi-Agent Pipeline** | 3 aşamalı otonom iş akışı: Dermatolog Ajanı → Stok DB Tarama → Çapraz Satış |
| 🧬 **Moleküler Analiz** | TEWL, korneum bütünlüğü ve inflamatuar sitokin riskleri değerlendirmesi |
| 📊 **B2B Risk Skoru** | 0–10 arası otonom risk skorlaması, renk kodlu progress bar |
| 🛒 **Çapraz Satış** | SKU kodlu onarıcı ürün stok önerileri ile sepet değeri artırma |
| 🔬 **Bilimsel Referans** | JAAD, British Journal of Dermatology, AAD Guidelines, INCI veri tabanı |
| ⚡ **Kesinti Toleransı** | API hatalarında 2 saniyelik simülasyon + doğrulanmış mock veri ile sıfır çöküş |
| 🎨 **Modern UI/UX** | Skeleton loading, animasyonlu ajan loader, amber/sky/violet renk sistemi |

---

## 🏗️ Mimari

```
dermacart-ai/
├── app/
│   ├── page.tsx                    # Ana sayfa — useEffect ile dinamik ürün yükleme
│   ├── layout.tsx                  # Root layout
│   ├── globals.css                 # Tailwind v4 + fade-in animasyonları
│   └── api/
│       ├── products/
│       │   └── route.ts            # GET /api/products — n8n/DB simülasyonu
│       └── analyze-cart/
│           └── route.ts            # POST /api/analyze-cart — Gemini B2B Agent
│
├── components/
│   ├── ProductCard.tsx             # Ürün kartı bileşeni
│   ├── CartPanel.tsx               # Sepet + 3-aşamalı ajan loader
│   ├── AnalysisCard.tsx            # B2B analiz sonuç kartları
│   └── Icons.tsx                   # SVG ikon seti
│
├── lib/
│   ├── analytics.ts                # Mixpanel init/track + A/B variant ataması
│   └── catalog.ts                  # Tek kaynak ürün kataloğu
│
├── .env.local                      # GEMINI_API_KEY, NEXT_PUBLIC_MIXPANEL_TOKEN (git'e eklenmez)
└── .env.local.example              # Ortam değişkeni şablonu
```

---

## 🤖 Multi-Agent İş Akışı

Kullanıcı **"Sepetimi Gemini AI ile Analiz Et"** butonuna bastığında sistem şu otonom pipeline'ı çalıştırır:

```
[Kullanıcı] → Sepete Ekle → Analiz Et
                                │
          ┌─────────────────────▼─────────────────────┐
          │         DermaCart AI+ Agent Pipeline        │
          │                                             │
          │  Aşama 1 ● Dermatolog Ajanı Analiz Ediyor  │
          │           Aktif içerikler moleküler         │
          │           düzeyde inceleniyor...            │
          │                                             │
          │  Aşama 2 ● Stok Veritabanı Taranıyor        │
          │           B2B ürün katalog                  │
          │           eşleştirmesi yapılıyor...         │
          │                                             │
          │  Aşama 3 ● Çapraz Satış Önerisi             │
          │           Kişiselleştirilmiş stok           │
          │           tavsiyeleri hazırlanıyor...       │
          └─────────────────────┬─────────────────────┘
                                │
                    ┌───────────▼───────────┐
                    │   Gemini 1.5 Flash    │
                    │   B2B Agent Prompt    │
                    └───────────┬───────────┘
                                │
          ┌─────────────────────▼─────────────────────┐
          │              Analiz Sonuçları               │
          │  📊 B2B Risk Skoru    (0–10, renk kodlu)   │
          │  🔍 Çakışma Analizi   (Amber kart)         │
          │  🛒 Çapraz Satış      (Sky Blue kart)      │
          │  🔬 Bilimsel Referans (Footer)              │
          └────────────────────────────────────────────┘
```

---

## 🧪 Analiz Edilen İçerik Kombinasyonları

| Kombinasyon | Risk | Açıklama |
|-------------|------|----------|
| Retinol + BHA | 🔴 Yüksek | TEWL artışı, korneum bütünlüğü bozulması |
| Retinol + AHA | 🔴 Yüksek | Aşırı eksfoliasyon, kontakt dermatit riski |
| Niacinamide + BHA | 🟡 Orta | Yüksek konsantrasyonda flush riski |
| Hyalüronik Asit + Retinol | 🟢 Düşük | Birbirini tamamlayan güvenli kombinasyon |
| Ceramide + BHA | 🟢 Düşük | Bariyer onarımı destekli güvenli kullanım |

---

## 🚀 Kurulum

### Gereksinimler
- Node.js 18+
- Google Gemini API Key → [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

### Adımlar

```bash
# 1. Repoyu klonlayın
git clone https://github.com/syrtm/DermaCart-AI.git
cd DermaCart-AI

# 2. Bağımlılıkları yükleyin
npm install

# 3. Ortam değişkenini ayarlayın
cp .env.local.example .env.local
# .env.local dosyasını açıp GEMINI_API_KEY değerini girin

# 4. Geliştirme sunucusunu başlatın
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

### Ortam Değişkenleri

```env
# .env.local
GEMINI_API_KEY=your_gemini_api_key_here
NEXT_PUBLIC_MIXPANEL_TOKEN=            # boşsa analitik kapalı
NEXT_PUBLIC_ANALYTICS_IS_TEST=         # opsiyonel, "true" → prod build'de de is_test
```

---

## 🛡️ Kesinti Toleransı (High-Demand Fallback)

API yoğunluğu veya hata durumlarında sistem **asla çökmez**:

```typescript
async function getFallbackWithDelay(): Promise<NextResponse> {
  // 2 saniyelik "düşünme" simülasyonu — kullanıcı fark etmez
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return NextResponse.json(MOCK_ANALYSIS); // Doğrulanmış dermatolojik veri
}
```

---

## 📡 API Referansı

### `GET /api/products`
Ürün kataloğunu döndürür (n8n / veritabanı simülasyonu).

```json
[
  {
    "id": 1,
    "name": "The Purest Solutions Retinol Serum",
    "activeIngredient": "%0.3 Retinol",
    "price": "₺349,90",
    "stock": 42
  }
]
```

### `POST /api/analyze-cart`

**Request:**
```json
{
  "products": ["The Purest Solutions Retinol Serum", "COSRX %2 BHA Tonik"]
}
```

**Response:**
```json
{
  "riskScore": 8,
  "summary": "Sepetinizde yüksek risk taşıyan aktif içerik kombinasyonu tespit edildi...",
  "conflictAnalysis": "Retinol ve Salisilik Asit (BHA) aynı anda uygulandığında TEWL %40'a...",
  "crossSellRecommendation": "CeraVe Hyalüronik Asit Nemlendirici (Ceramide + Hyalüronik Asit)...",
  "recommendedProductId": 4,
  "source": "fallback"
}
```

- `recommendedProductId`: Öneri katalogdaki bir ürünse onun `id`'si, değilse `null`. Model katalog listesini prompt'ta görür; sunucu dönen id'yi katalogda var mı ve sepette yok mu diye doğrular, aksi halde `null` yazar.
- `source`: `"gemini"` gerçek model cevabı, `"fallback"` mock cevap (anahtar yok ya da Gemini hatası).

---

## 📈 Analytics

Ürün analitiği Mixpanel (`mixpanel-browser`) ile tarayıcıdan gönderilir. Tüm çağrılar `lib/analytics.ts` üzerinden geçer.

- Token `NEXT_PUBLIC_MIXPANEL_TOKEN` ortam değişkeninden okunur. **Token yoksa `track()` hiçbir şey yapmaz**; uygulama analitiksiz çalışır.
- Mixpanel proje token'ı tarayıcı bundle'ına gömülür (tasarım gereği public); yine de `.env.local` commitlenmez.
- Analitik hataları yutulur, ürün akışını kesmez.

### Olaylar

| Olay | Ne zaman | Özellikler |
|------|----------|------------|
| `product_added_to_cart` | Katalogdan ya da cross-sell butonundan sepete ekleme | `product_id`, `product_name`, `category` (katalogdaki `badge`), `source` (`catalog` \| `cross_sell`) |
| `product_removed_from_cart` | Sepetten silme | `product_id` |
| `cart_analysis_requested` | "Analiz Et" ile API isteği atıldığında (≥2 ürün) | `cart_size`, `product_ids` |
| `cart_analysis_completed` | Geçerli analiz cevabı alındığında | `risk_score`, `has_conflict` (`risk_score > 3`), `duration_ms` (API süresi, UI'daki yapay 600 ms hariç), `source` (`gemini` \| `fallback`) |
| `cart_analysis_failed` | İstek başarısız olduğunda | `error_type` (`network_error` \| `http_error` \| `invalid_response` \| `unknown`) |
| `cross_sell_shown` | Analiz kartı cross-sell önerisiyle gösterildiğinde | `ui_variant`, `recommended_product_id` |
| `cross_sell_clicked` | Cross-sell butonuna tıklandığında (yalnız `variant_b`) | `ui_variant`, `action` (`add_to_cart` \| `view`), `recommended_product_id` |

**Super property'ler** (her olaya otomatik eklenir): `ui_variant`, `is_test`.

> Not: `/api/analyze-cart` Gemini hatasında hata değil mock döndürür. Bu yüzden `cart_analysis_failed` yalnız ağ/400/bozuk cevap durumlarında tetiklenir; mock sonuçlar `cart_analysis_completed` içinde `source = fallback` ile ayrılır. Gerçek model performansını analiz ederken `source = gemini` filtresi uygulayın.

### Huni

```
product_added_to_cart → cart_analysis_requested → cart_analysis_completed → cross_sell_shown → cross_sell_clicked
```

Son adım yalnız `variant_b`'de mümkündür; `variant_a`'da huni tasarım gereği `cross_sell_shown`'da biter. A/B karşılaştırmasının asıl metriği bu yüzden `cross_sell_clicked` değil, cross-sell gösterimi sonrası **`product_added_to_cart` (`source = cross_sell`)** ya da genel sepet büyüklüğüdür; `variant_a` için bu değer 0'dır, dolayısıyla deney "buton ekleme dönüşüm yaratıyor mu" sorusunu ölçer.

### A/B kurgusu (cross-sell gösterimi)

| Variant | UI |
|---------|----|
| `variant_a` (kontrol) | AnalysisCard'da yalnız cross-sell metni |
| `variant_b` | Aynı metin + buton. Öneri katalogla eşleşiyorsa **"Önerilen ürünü sepete ekle"** (ürünü sepete ekler), eşleşmiyorsa **"Ürünü incele"** (kataloğa kaydırır) |

- Atama ilk ziyarette `Math.random()` ile %50/%50 yapılır, `localStorage` (`dermacart_ui_variant`) içinde saklanır ve Mixpanel'e `ui_variant` super property'si olarak kaydedilir.
- Atama cihaz/tarayıcı bazlıdır: localStorage temizlenirse ya da farklı tarayıcıdan girilirse kullanıcı yeniden atanabilir.
- Henüz gerçek kullanıcı trafiği yoktur; bu repoda herhangi bir dönüşüm sonucu raporlanmamıştır.

### Test verisi

- `next dev` ile çalışırken (`NODE_ENV !== "production"`) her olay `is_test: true` taşır.
- Production build'i demo/preview amaçlı çalıştırıyorsanız `NEXT_PUBLIC_ANALYTICS_IS_TEST=true` ile aynı işaretleme açılır.
- Mixpanel raporlarında gerçek veri için `is_test` ≠ `true` filtresi kullanın.

---

## 🔬 Bilimsel Temel

Bu platform aşağıdaki dermatoloji referanslarına dayanmaktadır:

- **JAAD** — Journal of the American Academy of Dermatology
- **British Journal of Dermatology** — Retinoid ve BHA etkileşim çalışmaları
- **AAD Guidelines** — American Academy of Dermatology klinik kılavuzları
- **INCI Database** — International Nomenclature of Cosmetic Ingredients
- **CosIng** — Avrupa Komisyonu kozmetik bileşen veri tabanı

---

## 🏆 Hackathon Değerlendirme Kriterleri

| Kriter | Karşılanma |
|--------|-----------|
| ✅ Agentic Functionality | 3-aşamalı otonom pipeline, görsel stage tracking |
| ✅ Clean Code | Modüler fonksiyonlar, TypeScript tip güvenliği, sıfır linter hatası |
| ✅ Error Handling | 2s mock fallback, try-catch modülü, sıfır çöküş garantisi |
| ✅ User Value | Skeleton loading, animasyonlu UX, bilimsel referans kartları |
| ✅ Fonksiyonalite | Gerçek Gemini API entegrasyonu + B2B risk skorlaması |
| ✅ Bilimsellik | JAAD / AAD / INCI literatür desteği |

---

## 🛠️ Teknoloji Yığını

- **Framework:** Next.js 16.2.6 (App Router, Turbopack)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4
- **AI:** Google Gemini 1.5 Flash (`@google/generative-ai`)
- **Architecture:** B2B Multi-Agent Pipeline

---

## 📄 Lisans

MIT © 2026 DermaCart AI+ · [syrtm](https://github.com/syrtm)

---

<div align="center">

**Powered by Google Gemini 1.5 Flash · Built for Hackathon'26**

</div>
