import { NextResponse } from "next/server";
import { searchArxiv } from "@/lib/arxiv";
import { distillArticle } from "@/lib/ai_service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const topic = searchParams.get("topic") || "artificial intelligence"; // Default topic

  try {
    const arxivArticles = await searchArxiv(topic);
    const distilledArticles = arxivArticles.map(distillArticle);

    return NextResponse.json(distilledArticles);
  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Failed to fetch articles", details: error.message, stack: error.stack }, { status: 500 });
  }
}
