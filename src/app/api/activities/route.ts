/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { prisma } from "@/utils/db";

export const dynamic = "force-dynamic";

const defaultActivities = [
  {
    id: "act-1",
    timestamp: new Date().toISOString(),
    profileId: "profile-1001",
    profileName: "Amit Patel",
    type: "lead_created",
    message: "Amit Patel's profile has been created and assigned to Meera Sharma."
  },
  {
    id: "act-2",
    timestamp: new Date().toISOString(),
    profileId: "profile-1002",
    profileName: "Neha Sharma",
    type: "status_change",
    message: "Neha Sharma's status updated to 'Active Search'.",
    details: "Client package active, background check complete."
  }
];

export async function GET() {
  try {
    if (process.env.DATABASE_URL) {
      const activities = await prisma.activityUpdate.findMany({
        orderBy: {
          timestamp: "desc"
        },
        take: 50 // Limit to latest 50 logs for performance
      });

      if (activities && activities.length > 0) {
        return NextResponse.json(activities);
      }
    }
  } catch (error: any) {
    console.warn("GET /api/activities: Database unavailable, serving default activities:", error.message || error);
  }

  return NextResponse.json(defaultActivities);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { profileId, profileName, type, message, details } = body;

    if (!profileId || !profileName || !type || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const activityData = {
      id: `act-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      profileId,
      profileName,
      type,
      message,
      details: details || null
    };

    if (process.env.DATABASE_URL) {
      try {
        const activity = await prisma.activityUpdate.create({
          data: activityData
        });
        return NextResponse.json(activity);
      } catch (dbErr) {
        console.warn("Database activity insert failed, returning locally:", dbErr);
      }
    }

    return NextResponse.json(activityData);
  } catch (error: any) {
    console.error("POST /api/activities error:", error);
    return NextResponse.json({ error: "Failed to create activity log" }, { status: 500 });
  }
}

