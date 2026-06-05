/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { prisma } from "@/utils/db";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { profileId, author, content, isAiGenerated } = body;

    if (!profileId || !content) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const note = await prisma.matchNote.create({
      data: {
        id: `note-${Date.now()}`,
        profileId,
        date: new Date().toISOString(),
        author: author || "Matchmaker",
        content,
        isAiGenerated: !!isAiGenerated
      }
    });

    return NextResponse.json(note);
  } catch (error: any) {
    console.error("POST /api/notes error:", error);
    return NextResponse.json({ error: "Failed to create consulting note" }, { status: 500 });
  }
}
