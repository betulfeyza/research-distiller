import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { cookies } from "next/headers";

export async function POST() {
    const cookieStore = await cookies();
    const sessionId = cookieStore.get("session_id")?.value;

    if (sessionId) {
        try {
            await prisma.session.delete({
                where: { id: sessionId }
            });
        } catch (e) {
            // Session might not exist, ignore
        }
    }

    const response = NextResponse.json({ success: true });
    response.cookies.delete("session_id");

    return response;
}
