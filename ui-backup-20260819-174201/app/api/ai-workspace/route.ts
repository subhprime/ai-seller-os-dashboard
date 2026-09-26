import { NextRequest, NextResponse } from "next/server";
import { meshChat } from "@/lib/mesh/client";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const data = await meshChat(body);

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json(
      {
        error: error.message || "Mesh API Error",
      },
      {
        status: 500,
      }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "AI Workspace API is working.",
  });
}