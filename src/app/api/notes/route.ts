/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { prisma } from "@/utils/db";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { profileId, author, content, isAiGenerated } = body;

    if (!profileId || !content) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const noteData = {
      id: `note-${Date.now()}`,
      profileId,
      date: new Date().toISOString(),
      author: author || "Matchmaker",
      content,
      isAiGenerated: !!isAiGenerated
    };

    if (process.env.DATABASE_URL) {
      try {
        const note = await prisma.matchNote.create({
          data: noteData
        });
        return NextResponse.json(note);
      } catch (dbErr) {
        console.warn("Database create note failed, returning locally:", dbErr);
      }
    }

    return NextResponse.json(noteData);
  } catch (error: any) {
    console.error("POST /api/notes error:", error);
    return NextResponse.json({ error: "Failed to create consulting note" }, { status: 500 });
  }
}
