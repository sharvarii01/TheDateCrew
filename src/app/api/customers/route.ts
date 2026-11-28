/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { prisma, parseProfile } from "@/utils/db";
import { mockProfiles } from "@/data/mockProfiles";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    if (process.env.DATABASE_URL) {
      const profiles = await prisma.customerProfile.findMany({
        include: {
          notes: true
        },
        orderBy: {
          createdAt: "desc"
        }
      });

      if (profiles && profiles.length > 0) {
        const parsedProfiles = profiles.map(parseProfile);
        return NextResponse.json(parsedProfiles);
      }
    }
  } catch (error: any) {
    console.warn("GET /api/customers: Database unavailable, serving recovered mock profiles:", error.message || error);
  }

  // Graceful fallback to 200 recovered profiles
  return NextResponse.json(mockProfiles);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      id,
      firstName,
      lastName,
      gender,
      dob,
      age,
      height,
      languages,
      religion,
      caste,
      maritalStatus,
      email,
      phone,
      country,
      city,
      education,
      career,
      preferences,
      familyInfo,
      status,
      assignedMatchmaker,
      lastActivity,
      savedMatches,
      sentMatches,
      imageUrl
    } = body;

    const profileId = id || `profile-${Date.now()}`;

    if (process.env.DATABASE_URL) {
      try {
        const newProfile = await prisma.customerProfile.create({
          data: {
            id: profileId,
            firstName,
            lastName,
            gender,
            dob,
            age: Number(age),
            height: Number(height),
            languages: JSON.stringify(languages || []),
            religion,
            caste,
            maritalStatus,
            email,
            phone,
            country,
            city,
            education: JSON.stringify(education),
            career: JSON.stringify(career),
            preferences: JSON.stringify(preferences),
            familyInfo: JSON.stringify(familyInfo),
            status: status || "New Lead",
            assignedMatchmaker: assignedMatchmaker || "Meera Sharma",
            lastActivity: lastActivity || new Date().toISOString(),
            savedMatches: JSON.stringify(savedMatches || []),
            sentMatches: JSON.stringify(sentMatches || []),
            imageUrl: imageUrl || null
          }
        });

        return NextResponse.json(parseProfile(newProfile));
      } catch (dbErr) {
        console.warn("Database insert failed, returning formatted profile locally:", dbErr);
      }
    }

    // Local fallback return
    return NextResponse.json({
      id: profileId,
      firstName,
      lastName,
      gender,
      dob,
      age: Number(age),
      height: Number(height),
      languages: languages || [],
      religion,
      caste,
      maritalStatus,
      email,
      phone,
      country,
      city,
      education,
      career,
      preferences,
      familyInfo,
      status: status || "New Lead",
      assignedMatchmaker: assignedMatchmaker || "Meera Sharma",
      lastActivity: lastActivity || new Date().toISOString(),
      savedMatches: savedMatches || [],
      sentMatches: sentMatches || [],
      imageUrl: imageUrl || null,
      notes: []
    });
  } catch (error: any) {
    console.error("POST /api/customers error:", error);
    return NextResponse.json({ error: "Failed to create customer profile" }, { status: 500 });
  }
}
