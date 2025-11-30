import { NextResponse } from "next/server";
import prisma from "@/lib/db";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: Request) {
    try {
        const { name, email, password } = await request.json();

        // Check if user exists
        const existing = await prisma.user.findFirst({
            where: { email }
        });

        if (existing) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password // In a real app, hash this!
            }
        });

        // Auto login
        const sessionId = uuidv4();
        await prisma.session.create({
            data: {
                id: sessionId,
                userId: user.id
            }
        });

        const response = NextResponse.json({
            user: { id: user.id, name, email }
        });

        response.cookies.set("session_id", sessionId, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
        });

        return response;
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
