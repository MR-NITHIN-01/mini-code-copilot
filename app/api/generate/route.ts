import { NextRequest, NextResponse } from "next/server";
import { generateMockCode } from "@/lib/mockSnippets";
import { GenerateRequest } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as GenerateRequest;

    if (!body.prompt?.trim()) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const code = generateMockCode(body);

    // Tiny artificial delay
    await new Promise((r) => setTimeout(r, 400));

    return NextResponse.json({
      code,
      engineVersion: process.env.MOCK_AI_VERSION || "dev",
    });
  } catch (e) {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
