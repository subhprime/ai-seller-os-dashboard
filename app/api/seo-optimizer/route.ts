import { NextResponse } from "next/server";
import { generateSEO } from "@/lib/mesh/seo";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const result = await generateSEO({
      platform: body.platform,
      productTitle: body.productTitle,
      description: body.description,
      keywords: body.keywords,
      model: body.model,
    });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    console.error("SEO Optimizer Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message || "SEO generation failed.",
      },
      {
        status: 500,
      }
    );
  }
}