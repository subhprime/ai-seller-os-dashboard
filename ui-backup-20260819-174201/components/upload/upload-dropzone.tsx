"use client";

import React, { useRef, useState } from "react";
import * as XLSX from "xlsx";

type UploadState = "uploading" | "success" | "error";

export type UploadFileItem = {
  id: string;
  file: File;
  progress: number;
  state: UploadState;
  error?: string;
};

type AnalysisResult = {
  success?: boolean;
  result?: string;
  error?: string;
};

type SheetData = {
  sheetName: string;
  rowCount: number;
  columns: string[];
  rows: Record<string, unknown>[];
};

type SellerAnalytics = {
  totalOrders: number;

  grossSales: number;
  finalSettlement: number;
  averageOrderValue: number;
  averageSettlement: number;

  deliveredOrders: number;
  returnOrders: number;
  rtoOrders: number;
  cancelledOrders: number;
  pendingOrders: number;

  returnRate: number;
  rtoRate: number;
  returnRtoRate: number;

  totalQuantity: number;

  shippingCharges: number;
  adsCost: number;
  referralPayments: number;
  compensationRecovery: number;

  topProducts: {
    product: string;
    orders: number;
    quantity: number;
    sales: number;
  }[];

  statusBreakdown: Record<string, number>;

  returnReasons: Record<string, number>;

  sheets: {
    name: string;
    rows: number;
    columns: string[];
  }[];

  sampleRows: Record<string, unknown>[];
};

const MAX_FILE_SIZE_MB = 50;

const SUPPORTED_EXTENSIONS = [
  ".xlsx",
  ".xls",
  ".csv",
];

function getFileExtension(fileName: string) {
  const index = fileName.lastIndexOf(".");

  if (index === -1) {
    return "";
  }

  return fileName.substring(index).toLowerCase();
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function normalizeKey(value: unknown) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[_-]+/g, " ");
}

function findColumn(
  row: Record<string, unknown>,
  possibleNames: string[],
) {
  const keys = Object.keys(row);

  for (const possibleName of possibleNames) {
    const normalizedTarget = normalizeKey(possibleName);

    const exact = keys.find(
      (key) => normalizeKey(key) === normalizedTarget,
    );

    if (exact) {
      return exact;
    }
  }

  for (const possibleName of possibleNames) {
    const normalizedTarget = normalizeKey(possibleName);

    const partial = keys.find((key) =>
      normalizeKey(key).includes(normalizedTarget),
    );

    if (partial) {
      return partial;
    }
  }

  return undefined;
}

function getValue(
  row: Record<string, unknown>,
  possibleNames: string[],
) {
  const key = findColumn(row, possibleNames);

  if (!key) {
    return undefined;
  }

  return row[key];
}

function numberValue(value: unknown) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : 0;
  }

  if (value === null || value === undefined) {
    return 0;
  }

  const cleaned = String(value)
    .replace(/â‚¹/g, "")
    .replace(/,/g, "")
    .replace(/%/g, "")
    .trim();

  if (!cleaned) {
    return 0;
  }

  const parsed = Number(cleaned);

  return Number.isFinite(parsed) ? parsed : 0;
}

function textValue(value: unknown) {
  if (value === null || value === undefined) {
    return "";
  }

  return String(value).trim();
}

function cleanProductName(value: unknown) {
  const product = textValue(value);

  if (!product) {
    return "Unknown Product";
  }

  return product;
}

function normalizeStatus(value: unknown) {
  const status = textValue(value).toLowerCase();

  if (!status) {
    return "pending";
  }

  if (status.includes("delivered")) {
    return "delivered";
  }

  if (
    status.includes("return") &&
    !status.includes("rto")
  ) {
    return "return";
  }

  if (
    status.includes("rto") ||
    status.includes("return to origin")
  ) {
    return "rto";
  }

  if (status.includes("cancel")) {
    return "cancelled";
  }

  if (
    status.includes("dispatch") ||
    status.includes("transit") ||
    status.includes("ship") ||
    status.includes("pending")
  ) {
    return "pending";
  }

  return status;
}

function isFinancialSheet(sheetName: string) {
  const name = normalizeKey(sheetName);

  return (
    name.includes("order payment") ||
    name.includes("payment") ||
    name.includes("settlement") ||
    name.includes("sales")
  );
}

function isReturnSheet(sheetName: string) {
  const name = normalizeKey(sheetName);

  return (
    name.includes("return") ||
    name.includes("compensation") ||
    name.includes("recovery")
  );
}

function buildAnalytics(
  sheets: SheetData[],
): SellerAnalytics {
  const allRows = sheets.flatMap((sheet) => sheet.rows);

  /*
   * -------------------------------------------------------
   * MAIN ORDER DATA
   * -------------------------------------------------------
   */

  const orderSheet =
    sheets.find((sheet) => {
      const name = normalizeKey(sheet.sheetName);

      return (
        name.includes("order payment") ||
        name.includes("order") ||
        name.includes("sales")
      );
    }) ?? sheets[0];

  const orderRows = orderSheet?.rows ?? allRows;

  let grossSales = 0;
  let finalSettlement = 0;
  let shippingCharges = 0;
  let totalQuantity = 0;

  let deliveredOrders = 0;
  let returnOrders = 0;
  let rtoOrders = 0;
  let cancelledOrders = 0;
  let pendingOrders = 0;

  const statusBreakdown: Record<string, number> = {};

  const productMap = new Map<
    string,
    {
      orders: number;
      quantity: number;
      sales: number;
    }
  >();

  /*
   * -------------------------------------------------------
   * READ ORDER ROWS
   * -------------------------------------------------------
   */

  for (const row of orderRows) {
    const status = normalizeStatus(
      getValue(row, [
        "Live Order Status",
        "Order Status",
        "Status",
        "Live Status",
      ]),
    );

    statusBreakdown[status] =
      (statusBreakdown[status] ?? 0) + 1;

    if (status === "delivered") {
      deliveredOrders++;
    } else if (status === "return") {
      returnOrders++;
    } else if (status === "rto") {
      rtoOrders++;
    } else if (status === "cancelled") {
      cancelledOrders++;
    } else {
      pendingOrders++;
    }

    const quantity = Math.max(
      1,
      numberValue(
        getValue(row, [
          "Quantity",
          "Qty",
          "Order Quantity",
        ]),
      ),
    );

    totalQuantity += quantity;

    const listingPrice = numberValue(
      getValue(row, [
        "Listing Price (Incl. taxes)",
        "Listing Price",
        "Sale Amount",
        "Selling Price",
        "Order Amount",
        "Total Sale",
      ]),
    );

    const finalAmount = numberValue(
      getValue(row, [
        "Final Settlement Amount",
        "Final Settlement",
        "Settlement Amount",
        "Net Settlement",
      ]),
    );

    const shipping = numberValue(
      getValue(row, [
        "Shipping Charges",
        "Shipping Charge",
        "Shipping",
        "Logistics Fee",
        "Shipping Fee",
      ]),
    );

    grossSales +=
      listingPrice * quantity;

    finalSettlement += finalAmount;

    shippingCharges += shipping;

    const product = cleanProductName(
      getValue(row, [
        "Product Name",
        "Product",
        "Product Title",
        "Product Name/Title",
        "Item Name",
        "SKU",
        "Supplier SKU",
      ]),
    );

    const existing =
      productMap.get(product) ?? {
        orders: 0,
        quantity: 0,
        sales: 0,
      };

    existing.orders += 1;
    existing.quantity += quantity;
    existing.sales +=
      listingPrice * quantity;

    productMap.set(product, existing);
  }

  /*
   * -------------------------------------------------------
   * FINANCIAL DATA
   * -------------------------------------------------------
   */

  let adsCost = 0;
  let referralPayments = 0;
  let compensationRecovery = 0;

  for (const sheet of sheets) {
    const sheetName = normalizeKey(
      sheet.sheetName,
    );

    for (const row of sheet.rows) {
      if (
        sheetName.includes("ads") ||
        sheetName.includes("advert")
      ) {
        adsCost += numberValue(
          getValue(row, [
            "Amount",
            "Ads Cost",
            "Ad Cost",
            "Total",
            "Cost",
          ]),
        );
      }

      if (
        sheetName.includes("referral")
      ) {
        referralPayments += numberValue(
          getValue(row, [
            "Amount",
            "Referral Fee",
            "Referral Payments",
            "Total",
          ]),
        );
      }

      if (
        sheetName.includes("compensation") ||
        sheetName.includes("recovery")
      ) {
        compensationRecovery += numberValue(
          getValue(row, [
            "Amount",
            "Compensation",
            "Recovery",
            "Final Amount",
            "Total",
          ]),
        );
      }
    }
  }

  /*
   * -------------------------------------------------------
   * RETURN REASONS
   * -------------------------------------------------------
   */

  const returnReasons: Record<
    string,
    number
  > = {};

  for (const sheet of sheets) {
    if (!isReturnSheet(sheet.sheetName)) {
      continue;
    }

    for (const row of sheet.rows) {
      const reason = textValue(
        getValue(row, [
          "Return Reason",
          "Return reason",
          "Reason",
          "Return Sub Reason",
          "Customer Reason",
          "Issue",
          "Remarks",
        ]),
      );

      if (reason) {
        returnReasons[reason] =
          (returnReasons[reason] ?? 0) + 1;
      }
    }
  }

  /*
   * -------------------------------------------------------
   * PRODUCT SORTING
   * -------------------------------------------------------
   */

  const topProducts = Array.from(
    productMap.entries(),
  )
    .map(([product, values]) => ({
      product,
      ...values,
    }))
    .sort(
      (a, b) => b.orders - a.orders,
    )
    .slice(0, 10);

  /*
   * -------------------------------------------------------
   * CALCULATIONS
   * -------------------------------------------------------
   */

  const totalOrders = orderRows.length;

  const averageOrderValue =
    totalOrders > 0
      ? grossSales / totalOrders
      : 0;

  const averageSettlement =
    totalOrders > 0
      ? finalSettlement / totalOrders
      : 0;

  const returnRate =
    deliveredOrders > 0
      ? (returnOrders / deliveredOrders) *
        100
      : totalOrders > 0
        ? (returnOrders / totalOrders) *
          100
        : 0;

  const rtoRate =
    totalOrders > 0
      ? (rtoOrders / totalOrders) * 100
      : 0;

  const returnRtoRate =
    totalOrders > 0
      ? ((returnOrders + rtoOrders) /
          totalOrders) *
        100
      : 0;

  /*
   * -------------------------------------------------------
   * SAMPLE DATA
   * -------------------------------------------------------
   */

  const sampleRows = orderRows
    .slice(0, 30)
    .map((row) => {
      const cleaned: Record<
        string,
        unknown
      > = {};

      Object.entries(row)
        .slice(0, 25)
        .forEach(([key, value]) => {
          cleaned[key] = value;
        });

      return cleaned;
    });

  return {
    totalOrders,

    grossSales,
    finalSettlement,
    averageOrderValue,
    averageSettlement,

    deliveredOrders,
    returnOrders,
    rtoOrders,
    cancelledOrders,
    pendingOrders,

    returnRate,
    rtoRate,
    returnRtoRate,

    totalQuantity,

    shippingCharges,
    adsCost,
    referralPayments,
    compensationRecovery,

    topProducts,

    statusBreakdown,

    returnReasons,

    sheets: sheets.map(
      (sheet) => ({
        name: sheet.sheetName,
        rows: sheet.rowCount,
        columns: sheet.columns,
      }),
    ),

    sampleRows,
  };
}

async function parseExcelFile(
  file: File,
): Promise<SheetData[]> {
  const arrayBuffer =
    await file.arrayBuffer();

  const workbook = XLSX.read(
    arrayBuffer,
    {
      type: "array",
      cellDates: true,
    },
  );

  if (
    !workbook.SheetNames.length
  ) {
    throw new Error(
      "No worksheet found in this file.",
    );
  }

  const sheets: SheetData[] = [];

  for (const sheetName of workbook.SheetNames) {
    const worksheet =
      workbook.Sheets[sheetName];

    if (!worksheet) {
      continue;
    }

    const rows =
      XLSX.utils.sheet_to_json<
        Record<string, unknown>
      >(worksheet, {
        defval: "",
        raw: false,
      });

    const columns =
      rows.length > 0
        ? Object.keys(rows[0])
        : [];

    sheets.push({
      sheetName,
      rowCount: rows.length,
      columns,
      rows,
    });
  }

  return sheets;
}

export function UploadDropzone() {
  const inputRef =
    useRef<HTMLInputElement | null>(
      null,
    );

  const [files, setFiles] = useState<
    UploadFileItem[]
  >([]);

  const [isDragging, setIsDragging] =
    useState(false);

  const [
    isAnalyzing,
    setIsAnalyzing,
  ] = useState(false);

  const [
    analysisResult,
    setAnalysisResult,
  ] = useState("");

  const [
    analytics,
    setAnalytics,
  ] = useState<SellerAnalytics | null>(
    null,
  );

  /*
   * -------------------------------------------------------
   * VALIDATE FILE
   * -------------------------------------------------------
   */

  function validateFile(
    file: File,
  ): string | null {
    const extension =
      getFileExtension(file.name);

    if (
      !SUPPORTED_EXTENSIONS.includes(
        extension,
      )
    ) {
      return `Unsupported file type: ${extension || "unknown"}. Please upload XLSX, XLS or CSV.`;
    }

    if (
      file.size >
      MAX_FILE_SIZE_MB * 1024 * 1024
    ) {
      return `File is too large. Maximum size is ${MAX_FILE_SIZE_MB} MB.`;
    }

    return null;
  }

  /*
   * -------------------------------------------------------
   * AI ANALYSIS
   * -------------------------------------------------------
   */

  async function analyzeWithAI(
    sellerAnalytics: SellerAnalytics,
    sheets: SheetData[],
  ) {
    setIsAnalyzing(true);
    setAnalysisResult("");

    try {
      console.log(
        "=================================",
      );

      console.log(
        "AI SELLER OS - AI ANALYSIS",
      );

      console.log(
        "Analytics:",
        sellerAnalytics,
      );

      console.log(
        "=================================",
      );

      const response = await fetch(
        "/api/ai/analyze",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            data: {
              platform:
                "Meesho / Amazon / Flipkart",

              analytics: sellerAnalytics,

              // Send the parsed workbook data as well as the calculated
              // analytics. The API must not rely on the original File object.
              sheets: sheets.map((sheet) => ({
                sheetName: sheet.sheetName,
                rowCount: sheet.rowCount,
                columns: sheet.columns,
                // Keep the AI request bounded while preserving real values.
                rows: sheet.rows.slice(0, 500),
              })),

              instructions: {
                doNotInventMissingData:
                  true,

                mentionMissingData:
                  true,

                focusOnActionableInsights:
                  true,

                useUploadedWorkbookData:
                  true,
              },
            },
          }),
        },
      );

      if (!response.ok) {
        const errorText =
          await response.text();

        throw new Error(
          errorText ||
            "AI analysis request failed.",
        );
      }

      const result: AnalysisResult =
        await response.json();

      console.log(
        "AI RESPONSE:",
        result,
      );

      if (!result.success) {
        throw new Error(
          result.error ||
            "AI analysis failed.",
        );
      }

      setAnalysisResult(
        result.result ||
          "No AI response received.",
      );
    } catch (error) {
      console.error(
        "AI ANALYSIS ERROR:",
        error,
      );

      setAnalysisResult(
        `AI analysis failed.\n\n${
          error instanceof Error
            ? error.message
            : "Unknown error"
        }`,
      );
    } finally {
      setIsAnalyzing(false);
    }
  }

  /*
   * -------------------------------------------------------
   * PROCESS FILE
   * -------------------------------------------------------
   */

  async function processUploadedFile(
    fileItem: UploadFileItem,
  ) {
    const extension =
      getFileExtension(
        fileItem.file.name,
      );

    try {
      console.log(
        "=================================",
      );

      console.log(
        "AI SELLER OS FILE PROCESSING",
      );

      console.log(
        "File:",
        fileItem.file.name,
      );

      console.log(
        "Type:",
        extension,
      );

      console.log(
        "Size:",
        formatFileSize(
          fileItem.file.size,
        ),
      );

      /*
       * -----------------------------------------------
       * ONLY EXCEL / CSV FOR NOW
       * -----------------------------------------------
       */

      if (
        !SUPPORTED_EXTENSIONS.includes(
          extension,
        )
      ) {
        throw new Error(
          "Only XLSX, XLS and CSV files are currently supported.",
        );
      }

      /*
       * -----------------------------------------------
       * UPDATE UPLOADING
       * -----------------------------------------------
       */

      setFiles((previous) =>
        previous.map((item) =>
          item.id === fileItem.id
            ? {
                ...item,
                state: "uploading",
                progress: 20,
              }
            : item,
        ),
      );

      /*
       * -----------------------------------------------
       * READ WORKBOOK
       * -----------------------------------------------
       */

      console.log(
        "Reading Excel / CSV...",
      );

      const sheets =
        await parseExcelFile(
          fileItem.file,
        );

      console.log(
        "Sheets:",
        sheets.map(
          (sheet) =>
            `${sheet.sheetName}: ${sheet.rowCount} rows`,
        ),
      );

      if (!sheets.length) {
        throw new Error(
          "No usable worksheet found.",
        );
      }

      setFiles((previous) =>
        previous.map((item) =>
          item.id === fileItem.id
            ? {
                ...item,
                progress: 50,
              }
            : item,
        ),
      );

      /*
       * -----------------------------------------------
       * BUILD ANALYTICS
       * -----------------------------------------------
       */

      console.log(
        "Building seller analytics...",
      );

      const sellerAnalytics =
        buildAnalytics(sheets);

      console.log(
        "SELLER ANALYTICS:",
        sellerAnalytics,
      );

      setAnalytics(
        sellerAnalytics,
      );

      setFiles((previous) =>
        previous.map((item) =>
          item.id === fileItem.id
            ? {
                ...item,
                progress: 75,
              }
            : item,
        ),
      );

      /*
       * -----------------------------------------------
       * SEND TO MESH API
       * -----------------------------------------------
       */

      await analyzeWithAI(
        sellerAnalytics,
        sheets,
      );

      /*
       * -----------------------------------------------
       * SUCCESS
       * -----------------------------------------------
       */

      setFiles((previous) =>
        previous.map((item) =>
          item.id === fileItem.id
            ? {
                ...item,
                progress: 100,
                state: "success",
                error: undefined,
              }
            : item,
        ),
      );

      console.log(
        "AI SELLER OS PROCESSING SUCCESS",
      );
    } catch (error) {
      console.error(
        "FILE PROCESSING ERROR:",
        error,
      );

      const message =
        error instanceof Error
          ? error.message
          : "File processing failed.";

      setFiles((previous) =>
        previous.map((item) =>
          item.id === fileItem.id
            ? {
                ...item,
                progress: 100,
                state: "error",
                error: message,
              }
            : item,
        ),
      );

      setAnalysisResult(
        `File processing failed.\n\n${message}`,
      );
    }
  }

  /*
   * -------------------------------------------------------
   * HANDLE FILES
   * -------------------------------------------------------
   */

  function handleFiles(
    fileList: FileList | null,
  ) {
    if (!fileList?.length) {
      return;
    }

    const incoming: UploadFileItem[] =
      Array.from(fileList).map(
        (file, index) => ({
          id: `${file.name}-${file.size}-${Date.now()}-${index}`,
          file,
          progress: 0,
          state: "uploading",
        }),
      );

    /*
     * Add files to queue
     */

    setFiles((previous) => [
      ...incoming,
      ...previous,
    ]);

    /*
     * Process each file
     */

    incoming.forEach((fileItem) => {
      const validationError =
        validateFile(fileItem.file);

      if (validationError) {
        setFiles((previous) =>
          previous.map((item) =>
            item.id === fileItem.id
              ? {
                  ...item,
                  progress: 100,
                  state: "error",
                  error:
                    validationError,
                }
              : item,
          ),
        );

        return;
      }

      void processUploadedFile(
        fileItem,
      );
    });
  }

  /*
   * -------------------------------------------------------
   * CLEAR QUEUE
   * -------------------------------------------------------
   */

  function clearQueue() {
    setFiles([]);
    setAnalysisResult("");
    setAnalytics(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  /*
   * -------------------------------------------------------
   * OPEN FILE PICKER
   * -------------------------------------------------------
   */

  function chooseFiles() {
    inputRef.current?.click();
  }

  /*
   * -------------------------------------------------------
   * COUNTERS
   * -------------------------------------------------------
   */

  const queuedCount =
    files.filter(
      (item) =>
        item.state === "uploading" &&
        item.progress === 0,
    ).length;

  const uploadingCount =
    files.filter(
      (item) =>
        item.state === "uploading" &&
        item.progress > 0 &&
        item.progress < 100,
    ).length;

  const successfulCount =
    files.filter(
      (item) =>
        item.state === "success",
    ).length;

  const errorCount =
    files.filter(
      (item) => item.state === "error",
    ).length;

  /*
   * -------------------------------------------------------
   * FORMAT MONEY
   * -------------------------------------------------------
   */

  function money(
    value: number,
  ) {
    return `â‚¹${value.toLocaleString(
      "en-IN",
      {
        maximumFractionDigits: 2,
      },
    )}`;
  }

  return (
    <div className="space-y-6">
      {/* =====================================================
          UPLOAD CARD
      ====================================================== */}

      <div className="rounded-2xl border border-border bg-background shadow-sm">
        <div className="border-b border-border p-5">
          <h2 className="text-base font-semibold">
            Drag and Drop Upload Area
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Upload Excel or CSV business
            reports. Maximum size:{" "}
            {MAX_FILE_SIZE_MB} MB per file.
          </p>
        </div>

        <div className="p-5">
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".xlsx,.xls,.csv"
            className="hidden"
            onChange={(event) => {
              handleFiles(
                event.target.files,
              );
            }}
          />

          <div
            onDragOver={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => {
              setIsDragging(false);
            }}
            onDrop={(event) => {
              event.preventDefault();
              setIsDragging(false);

              handleFiles(
                event.dataTransfer.files,
              );
            }}
            className={[
              "rounded-2xl border-2 border-dashed p-10 text-center transition",
              isDragging
                ? "border-primary bg-primary/5"
                : "border-border",
            ].join(" ")}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-2xl">
              â˜ï¸
            </div>

            <h3 className="mt-4 text-base font-semibold">
              Drop files here or browse
              your device
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Supported formats: .xlsx,
              .xls, .csv
            </p>

            <div className="mt-5 flex justify-center gap-3">
              <button
                type="button"
                onClick={chooseFiles}
                className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90"
              >
                Choose Files
              </button>

              <button
                type="button"
                onClick={clearQueue}
                className="rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-medium transition hover:bg-muted"
              >
                Clear Queue
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          COUNTERS
      ====================================================== */}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-background p-5">
          <p className="text-xs font-medium uppercase text-muted-foreground">
            Queued
          </p>

          <p className="mt-2 text-2xl font-bold">
            {queuedCount}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-background p-5">
          <p className="text-xs font-medium uppercase text-muted-foreground">
            Uploading
          </p>

          <p className="mt-2 text-2xl font-bold text-blue-600">
            {uploadingCount}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-background p-5">
          <p className="text-xs font-medium uppercase text-muted-foreground">
            Successful
          </p>

          <p className="mt-2 text-2xl font-bold text-green-600">
            {successfulCount}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-background p-5">
          <p className="text-xs font-medium uppercase text-muted-foreground">
            Errors
          </p>

          <p className="mt-2 text-2xl font-bold text-red-600">
            {errorCount}
          </p>
        </div>
      </div>

      {/* =====================================================
          FILE QUEUE
      ====================================================== */}

      {files.length > 0 && (
        <div className="space-y-3">
          {files.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-border bg-background p-5"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  ðŸ“„
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="truncate font-medium">
                      {item.file.name}
                    </h3>

                    {item.state ===
                      "success" && (
                      <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                        âœ“ Success
                      </span>
                    )}

                    {item.state ===
                      "error" && (
                      <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-700">
                        âœ• Error
                      </span>
                    )}

                    {item.state ===
                      "uploading" && (
                      <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">
                        Processing
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatFileSize(
                      item.file.size,
                    )}{" "}
                    |{" "}
                    {getFileExtension(
                      item.file.name,
                    ).toUpperCase()}
                  </p>

                  <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-300"
                      style={{
                        width: `${item.progress}%`,
                      }}
                    />
                  </div>

                  <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                    <span>
                      {item.progress}%
                      complete
                    </span>

                    <span>
                      {item.state ===
                      "success"
                        ? "Processing completed"
                        : item.state ===
                            "error"
                          ? "Processing failed"
                          : "Processing..."}
                    </span>
                  </div>

                  {item.error && (
                    <div className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                      {item.error}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* =====================================================
          ANALYTICS KPI
      ====================================================== */}

      {analytics && (
        <div className="rounded-2xl border border-border bg-background shadow-sm">
          <div className="border-b border-border p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">
                  Seller Analytics
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  Calculated from uploaded
                  seller data.
                </p>
              </div>

              <div className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-medium text-green-700">
                Data Processed
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 p-5 lg:grid-cols-4">
            <div className="rounded-xl bg-muted/40 p-4">
              <p className="text-xs text-muted-foreground">
                Total Orders
              </p>

              <p className="mt-2 text-2xl font-bold">
                {analytics.totalOrders.toLocaleString(
                  "en-IN",
                )}
              </p>
            </div>

            <div className="rounded-xl bg-muted/40 p-4">
              <p className="text-xs text-muted-foreground">
                Gross Sales
              </p>

              <p className="mt-2 text-2xl font-bold">
                {money(
                  analytics.grossSales,
                )}
              </p>
            </div>

            <div className="rounded-xl bg-muted/40 p-4">
              <p className="text-xs text-muted-foreground">
                Final Settlement
              </p>

              <p className="mt-2 text-2xl font-bold">
                {money(
                  analytics.finalSettlement,
                )}
              </p>
            </div>

            <div className="rounded-xl bg-muted/40 p-4">
              <p className="text-xs text-muted-foreground">
                Average Order Value
              </p>

              <p className="mt-2 text-2xl font-bold">
                {money(
                  analytics.averageOrderValue,
                )}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 px-5 pb-5 lg:grid-cols-4">
            <div className="rounded-xl border border-border p-4">
              <p className="text-xs text-muted-foreground">
                Delivered
              </p>

              <p className="mt-2 text-xl font-bold text-green-600">
                {analytics.deliveredOrders}
              </p>
            </div>

            <div className="rounded-xl border border-border p-4">
              <p className="text-xs text-muted-foreground">
                Returns
              </p>

              <p className="mt-2 text-xl font-bold text-orange-600">
                {analytics.returnOrders}
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                {analytics.returnRate.toFixed(
                  2,
                )}
                %
              </p>
            </div>

            <div className="rounded-xl border border-border p-4">
              <p className="text-xs text-muted-foreground">
                RTO
              </p>

              <p className="mt-2 text-xl font-bold text-red-600">
                {analytics.rtoOrders}
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                {analytics.rtoRate.toFixed(
                  2,
                )}
                %
              </p>
            </div>

            <div className="rounded-xl border border-border p-4">
              <p className="text-xs text-muted-foreground">
                Return + RTO
              </p>

              <p className="mt-2 text-xl font-bold">
                {analytics.returnRtoRate.toFixed(
                  2,
                )}
                %
              </p>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
          TOP PRODUCTS
      ====================================================== */}

      {analytics &&
        analytics.topProducts.length >
          0 && (
          <div className="rounded-2xl border border-border bg-background shadow-sm">
            <div className="border-b border-border p-5">
              <h2 className="text-lg font-semibold">
                Top Products
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Products ranked by order
                volume.
              </p>
            </div>

            <div className="divide-y divide-border">
              {analytics.topProducts
                .slice(0, 5)
                .map(
                  (
                    product,
                    index,
                  ) => (
                    <div
                      key={`${product.product}-${index}`}
                      className="flex items-center gap-4 p-5"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 font-semibold">
                        {index + 1}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">
                          {
                            product.product
                          }
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {
                            product.orders
                          }{" "}
                          orders â€¢{" "}
                          {
                            product.quantity
                          }{" "}
                          units
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="font-semibold">
                          {money(
                            product.sales,
                          )}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          Sales
                        </p>
                      </div>
                    </div>
                  ),
                )}
            </div>
          </div>
        )}

      {/* =====================================================
          SHEETS
      ====================================================== */}

      {analytics &&
        analytics.sheets.length > 0 && (
          <div className="rounded-2xl border border-border bg-background shadow-sm">
            <div className="border-b border-border p-5">
              <h2 className="text-lg font-semibold">
                Workbook Sheets
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                All sheets detected from the
                uploaded file.
              </p>
            </div>

            <div className="grid gap-3 p-5 md:grid-cols-2">
              {analytics.sheets.map(
                (sheet) => (
                  <div
                    key={sheet.name}
                    className="rounded-xl border border-border p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium">
                        {sheet.name}
                      </p>

                      <span className="rounded-full bg-muted px-2 py-1 text-xs">
                        {sheet.rows} rows
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-muted-foreground">
                      {sheet.columns.length}{" "}
                      columns
                    </p>
                  </div>
                ),
              )}
            </div>
          </div>
        )}

      {/* =====================================================
          AI SELLER ANALYSIS
      ====================================================== */}

      <div className="rounded-2xl border border-border bg-background shadow-sm">
        <div className="border-b border-border bg-primary/5 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-xl">
              ðŸ¤–
            </div>

            <div>
              <h2 className="text-lg font-semibold">
                AI Seller Analysis
              </h2>

              <p className="text-sm text-muted-foreground">
                Analysis generated through
                Mesh API.
              </p>
            </div>
          </div>
        </div>

        <div className="p-5">
          {isAnalyzing ? (
            <div className="flex min-h-[250px] items-center justify-center">
              <div className="text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />

                <p className="mt-4 font-medium">
                  AI is analyzing seller
                  data...
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  Processing sales, orders,
                  returns, RTO and products.
                </p>
              </div>
            </div>
          ) : analysisResult ? (
            <div className="max-h-[650px] overflow-auto whitespace-pre-wrap rounded-xl border border-border bg-muted/20 p-5 font-mono text-sm leading-6">
              {analysisResult}
            </div>
          ) : (
            <div className="flex min-h-[200px] items-center justify-center rounded-xl border border-dashed border-border">
              <div className="text-center">
                <p className="font-medium">
                  No analysis yet
                </p>

                <p className="mt-1 text-sm text-muted-foreground">
                  Upload an Excel or CSV file
                  to generate AI insights.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* =====================================================
          PROCESSING INFO
      ====================================================== */}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-background p-5">
          <div className="text-2xl">
            ðŸ“Š
          </div>

          <h3 className="mt-3 font-semibold">
            Excel Processing
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            AI Seller OS automatically reads
            Excel and CSV reports and
            calculates seller metrics.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-background p-5">
          <div className="text-2xl">
            ðŸ§ 
          </div>

          <h3 className="mt-3 font-semibold">
            Mesh AI Processing
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Calculated seller analytics are
            sent to the AI analysis endpoint,
            which routes the AI request
            through Mesh API.
          </p>
        </div>
      </div>
    </div>
  );
}
