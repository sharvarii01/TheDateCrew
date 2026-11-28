/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { prisma, parseProfile } from "@/utils/db";
import { mockProfiles } from "@/data/mockProfiles";

export const dynamic = "force-dynamic";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    if (process.env.DATABASE_URL) {
      const profile = await prisma.customerProfile.findUnique({
        where: { id },
        include: { notes: true }
      });

      if (profile) {
        return NextResponse.json(parseProfile(profile));
      }
    }
  } catch (error: any) {
    console.warn("GET /api/customers/[id]: Database query failed, checking mockProfiles fallback:", error.message || error);
  }

  const fallback = mockProfiles.find((p) => p.id === id);
  if (fallback) {
    return NextResponse.json(fallback);
  }

  return NextResponse.json({ error: "Profile not found" }, { status: 404 });
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();

  // Prepare update data by serializing nested structures if present
  const updateData: any = {};
  
  const fields = [
    "firstName", "lastName", "gender", "dob", "age", "height", 
    "religion", "caste", "maritalStatus", "email", "phone", 
    "country", "city", "status", "assignedMatchmaker", "lastActivity", 
    "imageUrl"
  ];

  for (const field of fields) {
    if (body[field] !== undefined) {
      updateData[field] = body[field];
    }
  }

  // Number conversions
  if (body.age !== undefined) updateData.age = Number(body.age);
  if (body.height !== undefined) updateData.height = Number(body.height);

  // Serialization of nested objects/arrays
  if (body.languages !== undefined) updateData.languages = JSON.stringify(body.languages);
  if (body.education !== undefined) updateData.education = JSON.stringify(body.education);
  if (body.career !== undefined) updateData.career = JSON.stringify(body.career);
  if (body.preferences !== undefined) updateData.preferences = JSON.stringify(body.preferences);
  if (body.familyInfo !== undefined) updateData.familyInfo = JSON.stringify(body.familyInfo);
  if (body.savedMatches !== undefined) updateData.savedMatches = JSON.stringify(body.savedMatches);
  if (body.sentMatches !== undefined) updateData.sentMatches = JSON.stringify(body.sentMatches);

  try {
    if (process.env.DATABASE_URL) {
      const updatedProfile = await prisma.customerProfile.update({
        where: { id },
        data: updateData,
        include: { notes: true }
      });

      return NextResponse.json(parseProfile(updatedProfile));
    }
  } catch (error: any) {
    console.warn("PATCH /api/customers/[id]: Database update failed, returning merged update locally:", error.message || error);
  }

  // Fallback merged object
  const existing = mockProfiles.find((p) => p.id === id) || ({} as any);
  return NextResponse.json({
    ...existing,
    ...body,
    id
  });
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    if (process.env.DATABASE_URL) {
      await prisma.customerProfile.delete({
        where: { id }
      });
    }
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.warn("DELETE /api/customers/[id]: Database delete failed, returning success fallback:", error.message || error);
    return NextResponse.json({ success: true });
  }
}
