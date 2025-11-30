import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { cookies } from "next/headers";

export async function GET() {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get("session_id")?.value;

    if (!sessionId) {
        return NextResponse.json({ user: null });
    }

    const session = await prisma.session.findUnique({
        where: { id: sessionId },
        include: { user: true }
    });

    if (!session || !session.user) {
        return NextResponse.json({ user: null });
    }

    return NextResponse.json({
        user: {
            id: session.user.id,
            name: session.user.name,
            email: session.user.email
        }
    });
}
