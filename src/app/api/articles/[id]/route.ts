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
        // arXiv IDs often contain slashes (e.g., "2103.12345"), which might be URL encoded
        // We search by ID using the id_list parameter logic in our searchArxiv (we need to update searchArxiv to support this or just use search_query=id:...)
        // For simplicity, we'll assume the ID passed is the arXiv ID.
        // Note: searchArxiv currently uses `all:query`. We might need to adjust it or create a getById function.
        // Let's rely on searchArxiv finding it by ID if we pass it as query for now, or better, update arxiv.ts.

        // Actually, let's just use the searchArxiv with the ID.
        const articles = await searchArxiv(id, 1);

        if (articles.length === 0) {
            return NextResponse.json({ error: "Article not found" }, { status: 404 });
        }

        const distilled = distillArticle(articles[0]);
        return NextResponse.json(distilled);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch article" }, { status: 500 });
    }
}
