import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

let databaseUrl = process.env.DATABASE_URL || "mongodb://localhost:27017/unused-fallback";

if (databaseUrl.startsWith("mongodb") && !databaseUrl.includes("serverSelectionTimeoutMS")) {
  const separator = databaseUrl.includes("?") ? "&" : "?";
  databaseUrl = `${databaseUrl}${separator}serverSelectionTimeoutMS=3000&connectTimeoutMS=3000`;
}

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    datasources: {
      db: {
        url: databaseUrl,
      },
    },
    log: ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

/* eslint-disable @typescript-eslint/no-explicit-any */
export function parseProfile(p: any) {
  const safeJsonParse = (val: any, fallback: any) => {
    if (typeof val !== "string") return val ?? fallback;
    try {
      return JSON.parse(val);
    } catch {
      return fallback;
    }
  };

  return {
    ...p,
    languages: safeJsonParse(p.languages, []),
    education: safeJsonParse(p.education, {}),
    career: safeJsonParse(p.career, {}),
    preferences: safeJsonParse(p.preferences, {}),
    familyInfo: safeJsonParse(p.familyInfo, {}),
    savedMatches: safeJsonParse(p.savedMatches, []),
    sentMatches: safeJsonParse(p.sentMatches, []),
    notes: p.notes ? p.notes.map((n: any) => ({
      ...n,
      isAiGenerated: !!n.isAiGenerated
    })) : []
  };
}
