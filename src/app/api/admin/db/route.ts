import { NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET() {
    try {
        const users = await prisma.user.findMany();
        const sessions = await prisma.session.findMany();
        const likes = await prisma.like.findMany();
        const saves = await prisma.save.findMany();

        return NextResponse.json({
            users,
            sessions,
            likes,
            saves
        });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
