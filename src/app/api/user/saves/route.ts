import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { cookies } from "next/headers";

async function getUser(request: Request) {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get("session_id")?.value;

    if (!sessionId) return null;

    const session = await prisma.session.findUnique({
        where: { id: sessionId }
    });

    return session ? session.userId : null;
}

export async function GET(request: Request) {
    const userId = await getUser(request);
    if (!userId) {
        return NextResponse.json({ saves: [] });
    }

    const saves = await prisma.save.findMany({
        where: { userId },
        select: { articleId: true, listName: true }
    });

    // Map to snake_case to match frontend expectation
    return NextResponse.json({
        saves: saves.map(s => ({ article_id: s.articleId, list_name: s.listName }))
    });
}

export async function POST(request: Request) {
    const userId = await getUser(request);
    if (!userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { articleId, listName } = await request.json();

    // Check if already saved to this list
    const exists = await prisma.save.findFirst({
        where: { userId, articleId, listName }
    });

    if (!exists) {
        await prisma.save.create({
            data: { userId, articleId, listName }
        });
    }

    return NextResponse.json({ success: true });
}
