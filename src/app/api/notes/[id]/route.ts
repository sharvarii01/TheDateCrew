/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { prisma } from "@/utils/db";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();
  const { content } = body;

  try {
    if (process.env.DATABASE_URL) {
      const note = await prisma.matchNote.update({
        where: { id },
        data: { content }
      });
      return NextResponse.json(note);
    }
  } catch (error: any) {
    console.warn("PATCH /api/notes/[id]: Database update failed, returning local update:", error.message || error);
  }

  return NextResponse.json({ id, content, date: new Date().toISOString() });
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    if (process.env.DATABASE_URL) {
      await prisma.matchNote.delete({
        where: { id }
      });
    }
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.warn("DELETE /api/notes/[id]: Database delete failed, returning success:", error.message || error);
    return NextResponse.json({ success: true });
  }
}
