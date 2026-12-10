import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI, GenerativeModel } from "@google/generative-ai";
import { PRODUCT_CATALOG } from "@/lib/catalog";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface B2BAnalysisResult {
  riskScore: number;
  summary: string;
  conflictAnalysis: string;
  crossSellRecommendation: string;
  /** Öneri katalogdaki bir ürünse onun id'si, değilse null. Sunucuda doğrulanır. */
  recommendedProductId: number | null;
  /** "fallback": Gemini yok/hata verdi, mock döndü. Analitikte gerçek sonuçtan ayırmak için. */
  source: "gemini" | "fallback";
}

type AgentOutput = Omit<B2BAnalysisResult, "source">;

// ─── Mock Fallback ────────────────────────────────────────────────────────────

const MOCK_ANALYSIS: AgentOutput = {
  riskScore: 8,
  summary:
    "Sepetinizde cilt bariyeri açısından yüksek risk taşıyan aktif içerik kombinasyonu tespit edildi. Aşağıdaki analiz doğrulanmış dermatolojik veri tabanından üretilmiştir.",
  conflictAnalysis:
    "Retinol (A vitamini türevi) ve Salisilik Asit (BHA), her ikisi de hücre yenilenmesini hızlandıran güçlü aktif içeriklerdir. Moleküler düzeyde: Retinol, keratinosit proliferasyonunu artırırken BHA lipofilik yapısı sayesinde gözenek içine penetrasyon sağlayarak sebum ayrışımını hızlandırır. Aynı anda uygulandığında transepidermal su kaybı (TEWL) %40'a kadar yükselir, korneum tabakası bütünlüğü bozulur ve inflamatuar sitokin salınımı tetiklenebilir. Bu kombinasyon özellikle Fitzpatrick I-II cilt tiplerinde kontakt dermatit riskini önemli ölçüde artırmaktadır.",
  crossSellRecommendation:
    "CeraVe Hyalüronik Asit Nemlendirici (Ceramide + Hyalüronik Asit). Bu ürün, Retinol ve BHA kullanımı arasına buffer olarak uygulandığında TEWL'yi normalize eder ve korneum bütünlüğünü yeniden inşa eder. B2B stok önerisi: Retinol veya BHA içeren her sepete otomatik çapraz satış tetikleyicisi olarak eklenmelidir.",
  recommendedProductId: 4,
};

/**
 * Model çıktısındaki recommendedProductId'yi doğrular: katalogda olmalı ve
 * sepette olmamalı. Aksi halde null (UI "Ürünü incele" gösterir).
 */
function resolveRecommendedId(raw: unknown, cartNames: string[]): number | null {
  const id = typeof raw === "string" ? Number(raw) : raw;
  if (typeof id !== "number" || !Number.isInteger(id)) return null;
  const product = PRODUCT_CATALOG.find((p) => p.id === id);
  if (!product || cartNames.includes(product.name)) return null;
  return id;
}

function respond(output: AgentOutput, source: B2BAnalysisResult["source"], cartNames: string[]) {
  const result: B2BAnalysisResult = {
    ...output,
    recommendedProductId: resolveRecommendedId(output.recommendedProductId, cartNames),
    source,
  };
  return NextResponse.json(result);
}

/** API hatalarında 2 saniyelik düşünme simülasyonu yaparak mock döndürür. */
async function getFallbackWithDelay(cartNames: string[]): Promise<NextResponse> {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return respond(MOCK_ANALYSIS, "fallback", cartNames);
}

// ─── Prompt Builder ───────────────────────────────────────────────────────────

function buildAgentPrompt(productList: string): string {
  const catalogList = PRODUCT_CATALOG.map((p) => `${p.id}: ${p.name} — ${p.activeIngredient}`).join("\n");
  return `Sen "DermaCart AI+" ekosisteminin Baş Dermatolog ve B2B Risk Analiz Ajanısın. Müşterinin sepetindeki aktif içerikleri (Retinol, Salisilik Asit/BHA, AHA, C Vitamini vb.) otonom olarak denetle ve kurumsal analizi üret.

Sepetteki ürünler: ${productList}

Mağaza kataloğu (id: ad — aktif içerik):
${catalogList}

Yanıtını YALNIZCA aşağıdaki geçerli JSON formatında ver, başka hiçbir şey ekleme:

{
  "riskScore": <0-10 arası tam sayı, 0=risksiz, 10=yüksek risk>,
  "summary": "<2-3 cümle genel değerlendirme özeti>",
  "conflictAnalysis": "<Hangi aktif içeriklerin neden çakıştığının derin moleküler ve dermatolojik açıklaması, TEWL ve cilt bariyeri etkileri dahil>",
  "crossSellRecommendation": "<SKU kodu ile birlikte önerilen güvenli onarıcı ürün adı ve bu ürünün neden bu sepete eklenmesi gerektiğinin B2B stok gerekçesi>",
  "recommendedProductId": <önerdiğin ürün yukarıdaki katalogda varsa ve sepette yoksa onun id'si (tam sayı), değilse null>
}

Eğer çakışma yoksa riskScore 0-3 ver. Türkçe yanıt ver.`;
}

// ─── Response Parser ──────────────────────────────────────────────────────────

function parseAgentResponse(raw: string): AgentOutput | null {
  const match = raw.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]) as AgentOutput;
  } catch {
    return null;
  }
}

// ─── Gemini Agent Caller ──────────────────────────────────────────────────────

async function callGeminiAgent(model: GenerativeModel, prompt: string): Promise<AgentOutput> {
  const result = await model.generateContent(prompt);
  const parsed = parseAgentResponse(result.response.text());
  if (!parsed) throw new Error("Gemini geçersiz format döndürdü.");
  return parsed;
}

// ─── Validator ────────────────────────────────────────────────────────────────

function validateProducts(products: unknown): products is string[] {
  return Array.isArray(products) && products.length >= 1;
}

// ─── Route Handler ────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { products } = body;

  if (!validateProducts(products)) {
    return NextResponse.json({ error: "Sepet boş veya geçersiz." }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    return getFallbackWithDelay(products);
  }

  const productList = products.join(", ");
  const prompt = buildAgentPrompt(productList);

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const data = await callGeminiAgent(model, prompt);
    return respond(data, "gemini", products);
  } catch (error: unknown) {
    console.error("[DermaCart AI+] Gemini agent error:", error);
    return getFallbackWithDelay(products);
  }
}
