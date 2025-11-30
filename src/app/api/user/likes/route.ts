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
        return NextResponse.json({ likes: [] });
    }

    const likes = await prisma.like.findMany({
        where: { userId },
        select: { articleId: true }
    });

    return NextResponse.json({ likes: likes.map(l => l.articleId) });
}

export async function POST(request: Request) {
    const userId = await getUser(request);
    if (!userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { articleId } = await request.json();

    const exists = await prisma.like.findFirst({
        where: { userId, articleId }
    });

    if (exists) {
        await prisma.like.deleteMany({
            where: { userId, articleId }
        });
        return NextResponse.json({ liked: false });
    } else {
        await prisma.like.create({
            data: { userId, articleId }
        });
        return NextResponse.json({ liked: true });
    }
}
