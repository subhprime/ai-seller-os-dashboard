import { NextRequest, NextResponse } from "next/server";
import { meshChat } from "@/lib/mesh/client";

type SheetPayload = {
  sheetName?: string;
  rowCount?: number;
  columns?: string[];
  rows?: Record<string, unknown>[];
};

type AnalyzeBody = {
  platform?: string;
  analytics?: Record<string, unknown>;
  sheets?: SheetPayload[];
  instructions?: Record<string, unknown>;
};

function extractText(response: any): string {
  const content = response?.choices?.[0]?.message?.content;

  if (typeof content === "string") return content;

  if (Array.isArray(content)) {
    return content
      .map((item) => {
        if (typeof item === "string") return item;
        return item?.text ?? item?.content ?? "";
      })
      .filter(Boolean)
      .join("\n");
  }

  if (typeof response?.result === "string") return response.result;
  if (typeof response?.analysis === "string") return response.analysis;
  if (typeof response?.message === "string") return response.message;

  return "";
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { data?: AnalyzeBody };
    const data = body?.data;

    if (!data) {
      return NextResponse.json(
        { success: false, error: "No seller data was provided." },
        { status: 400 },
      );
    }

    const analytics = data.analytics ?? {};
    const sheets = Array.isArray(data.sheets) ? data.sheets : [];

    // The calculated analytics are the source of truth for totals.
    // Raw sheet rows are only supporting evidence/sample data for AI context.
    const compactSheets = sheets.map((sheet) => ({
      sheetName: sheet.sheetName ?? "Unknown Sheet",
      rowCount: Number(sheet.rowCount ?? sheet.rows?.length ?? 0),
      columns: Array.isArray(sheet.columns) ? sheet.columns : [],
      rows: Array.isArray(sheet.rows) ? sheet.rows.slice(0, 200) : [],
    }));

    const totalRows = compactSheets.reduce(
      (sum, sheet) => sum + sheet.rowCount,
      0,
    );

    if (
      Object.keys(analytics).length === 0 &&
      compactSheets.length === 0
    ) {
      return NextResponse.json(
        { success: false, error: "No valid seller data was provided." },
        { status: 400 },
      );
    }

    const prompt = `You are the AI Business Intelligence engine of AI Seller OS.

Analyze the uploaded e-commerce seller workbook. Use ONLY the supplied calculated analytics and workbook data. Do not invent values. If a field is unavailable, explicitly say "Data unavailable".

Platform: ${data.platform ?? "Unknown"}
Total workbook rows: ${totalRows}

CALCULATED SELLER ANALYTICS:
${JSON.stringify(analytics, null, 2)}

WORKBOOK SHEETS AND REAL SAMPLE VALUES:
${JSON.stringify(compactSheets, null, 2)}

Return a practical seller report with exactly these sections:

1. SALES INSIGHT
2. ORDER INSIGHT
3. RETURN & RTO INSIGHT
4. PRODUCT / INVENTORY INSIGHT
5. FINANCIAL INSIGHT
6. TOP 3 PROBLEMS
7. TOP 3 RECOMMENDED ACTIONS
8. EXECUTIVE SUMMARY

Important rules:
- Use the calculated analytics for totals, rates and top products.
- Mention Ads Cost, Referral Payments, and Compensation and Recovery when their values are available.
- If those sheets exist but their numeric amount cannot be identified reliably, say Data unavailable instead of guessing.
- Do not claim shipping is zero unless the supplied data actually supports zero.
- Do not create competitor, return-reason, profit, or fee figures that are not present.
- Keep the recommendations specific and actionable for an Indian e-commerce seller.
- Use INR (₹) for monetary values.
- Keep the report concise but useful.`;

    const meshResponse = await meshChat({
      model: "openai/gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a precise e-commerce analytics assistant. Never fabricate missing seller data.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.2,
      max_tokens: 3500,
    });

    const result = extractText(meshResponse);

    if (!result.trim()) {
      return NextResponse.json(
        {
          success: false,
          error: "Mesh API returned an empty AI analysis.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      success: true,
      result,
      meta: {
        workbookSheets: compactSheets.map((sheet) => ({
          name: sheet.sheetName,
          rows: sheet.rowCount,
          columns: sheet.columns.length,
        })),
        totalRows,
      },
    });
  } catch (error) {
    console.error("AI ANALYZE API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "AI analysis failed.",
      },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    message: "AI Analyze API is working.",
  });
}
