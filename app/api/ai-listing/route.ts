import { NextRequest, NextResponse } from "next/server";
import { generateAIListing } from "@/lib/mesh/listing";

export async function POST(req: NextRequest) {
  try {
    const {
      marketplace,
      productName,
      productDescription,
      model,
    } = await req.json();

    if (!marketplace || !productName || !productDescription) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields.",
        },
        {
          status: 400,
        }
      );
    }

    const result = await generateAIListing({
      marketplace,
      productName,
      productDescription,
      model,
    });

    return NextResponse.json({
      success: true,
      result,
    });

  } catch (error: any) {
    console.error("AI Listing Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to generate AI Listing.",
      },
      {
        status: 500,
      }
    );
  }
}