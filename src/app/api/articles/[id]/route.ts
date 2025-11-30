import { NextResponse } from "next/server";
import { searchArxiv } from "@/lib/arxiv";
import { distillArticle } from "@/lib/ai_service";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const resolvedParams = await params;
    const id = resolvedParams.id;

    try {
        // Fetch from arXiv using the ID
        const articles = await searchArxiv("", 1, [id]);

        if (articles.length === 0) {
            return NextResponse.json({ error: "Article not found" }, { status: 404 });
        }

        const distilled = distillArticle(articles[0]);
        return NextResponse.json(distilled);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch article" }, { status: 500 });
    }
}
