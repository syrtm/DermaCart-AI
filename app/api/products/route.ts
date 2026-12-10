import { NextResponse } from "next/server";
import { PRODUCT_CATALOG } from "@/lib/catalog";

export async function GET() {
  // Simulated n8n / DB latency
  await new Promise((resolve) => setTimeout(resolve, 350));
  return NextResponse.json(PRODUCT_CATALOG);
}
