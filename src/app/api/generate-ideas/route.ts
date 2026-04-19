import { NextRequest, NextResponse } from "next/server";

export async function POST(_request: NextRequest) {
  return NextResponse.json({
    ideas: [
      {
        title: "Fallback Idea Generator",
        tagline: "A temporary API response while the original route is rebuilt.",
        description:
          "This endpoint was empty, so the app now returns a stable placeholder payload instead of failing.",
        techStack: ["Next.js", "TypeScript"],
        track: "General",
        difficulty: "Easy",
        wowFactor: "The route responds cleanly and keeps the UI unblocked during repair work.",
      },
    ],
  });
}
