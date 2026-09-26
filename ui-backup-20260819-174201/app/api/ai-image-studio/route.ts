import { NextRequest, NextResponse } from "next/server";
import { meshImageStudio } from "@/lib/mesh/image";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const image = formData.get("image") as File | null;
const product = formData.get("product") as string;
const style = formData.get("style") as string;
const model = formData.get("model") as string;

if (!image) {
  return NextResponse.json(
    { error: "Product image is required." },
    { status: 400 }
  );
}

const result = await meshImageStudio({
  image,
  product,
  style,
  model,
});

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("AI Image Studio Error:", error);

    return NextResponse.json(
      {
        error: error.message || "Failed to generate AI image prompts.",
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
    module: "AI Image Studio",
    status: "Running",
  });
}