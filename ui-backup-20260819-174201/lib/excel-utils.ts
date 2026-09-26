import * as XLSX from "xlsx";

export interface ExcelRow {
  [key: string]: any;
}

export function readExcelFile(file: File): Promise<ExcelRow[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const data = event.target?.result;

        const workbook = XLSX.read(data, {
          type: "binary",
        });

        const sheetName = workbook.SheetNames[0];

        const worksheet = workbook.Sheets[sheetName];

        const json = XLSX.utils.sheet_to_json<ExcelRow>(worksheet, {
          defval: "",
        });

        resolve(json);
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => {
      reject(new Error("Failed to read Excel file."));
    };

    reader.readAsBinaryString(file);
  });
}
