import { NextRequest, NextResponse } from "next/server";
import { generateHackathonPlan } from "@/lib/generator";
import type { HackathonInput } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const input = (await req.json()) as HackathonInput;
    const plan = generateHackathonPlan(input);
    return NextResponse.json({ plan });
  } catch (error) {
    return NextResponse.json(
      { error: `Failed to generate hackathon: ${String(error)}` },
      { status: 500 }
    );
  }
}
